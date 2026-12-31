// Migração de uso único: das listas num arquivo só (BacklogCraft até a 0.14) para um arquivo por registro.
// Tudo é planejado antes de gravar. O que não é linha de tabela nunca some: fica no arquivo de origem ou num
// arquivo de notas, com aviso. Não muda texto de definição nem de história.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, posix, relative } from 'node:path'
import { slash, walk } from './reader.mjs'

const cells = (l) => l.slice(1, l.lastIndexOf('|')).split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'))
const isRule = (l) => /^\|[\s:|-]+\|\s*$/.test(l)
const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*|~~|`/g, '').trim()
const empty = (t) => !t || /^[—-]$/.test(t)
const iso = (t) => t.match(/(\d\d)\/(\d\d)\/(\d{4})/)?.slice(1).reverse().join('-') ?? ''
const quote = (v) => (/^["'[\]{}&*!|>%@`#-]|: | #|:$/.test(v) ? `"${v.replace(/(["\\])/g, '\\$1')}"` : v)
const slug = (t) => {
  const words = plain(t).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return (words.length <= 60 ? words : words.slice(0, 61).replace(/-[^-]*$/, '')) || 'item'
}
const PRIORITY = { alta: 'High', high: 'High', média: 'Medium', media: 'Medium', medium: 'Medium', baixa: 'Low', low: 'Low' }

// "E16-H07, H08, H09 e H11", "E15-H01 a H06": os identificadores por extenso
export function storyIds(text) {
  const out = []
  let epic = ''
  let last = null
  for (const m of plain(text).matchAll(/(?:(E\d+)-)?H(\d+)(-[A-Z]+\b)?|\b(a)\s+(?=(?:E\d+-)?H\d)|(\bE\d+\b)/g)) {
    if (m[5]) { epic = m[5]; last = null; continue }
    if (m[4]) { if (last) last.range = true; continue }
    if (m[1]) epic = m[1]
    if (!epic) continue
    const n = Number(m[2])
    const add = (k) => out.push(`${epic}-H${String(k).padStart(2, '0')}${m[3] ?? ''}`)
    if (last?.range && last.epic === epic) for (let k = last.n + 1; k < n; k++) add(k)
    add(n)
    last = { epic, n }
  }
  return [...new Set(out)]
}

// linhas do arquivo em blocos: título, tabela ou texto
function blocks(text) {
  const out = []
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/)
  for (let i = 0; i < lines.length;) {
    if (/^#{1,6} /.test(lines[i])) { out.push({ kind: 'title', level: lines[i].match(/^#+/)[0].length, text: lines[i].replace(/^#+ /, '').trim(), raw: lines[i++] }); continue }
    if (lines[i].startsWith('|') && lines[i + 1] && isRule(lines[i + 1])) {
      const head = cells(lines[i])
      const rows = []
      for (i += 2; i < lines.length && lines[i].startsWith('|'); i++) rows.push(cells(lines[i]))
      out.push({ kind: 'table', head, rows })
      continue
    }
    const from = i
    while (i < lines.length && !/^#{1,6} /.test(lines[i]) && !(lines[i].startsWith('|') && lines[i + 1] && isRule(lines[i + 1]))) i++
    out.push({ kind: 'text', raw: lines.slice(from, i).join('\n') })
  }
  return out
}

export function migrarControles(p, { simulate, dates, force }) {
  const { root, config } = p
  const at = (...x) => join(root, ...x)
  const read = (f) => (existsSync(at(f)) ? readFileSync(at(f), 'utf8') : null)
  const eol = (t) => (t.includes('\r\n') ? '\r\n' : '\n')
  const plan = new Map() // caminho -> texto (null: apagar)
  const notes = []
  const warn = (t) => notes.push(t)
  const done = []

  const PIPE = 'roadmap/backlog-pipeline.md'
  const HISTORY = 'roadmap/backlog-pipeline-history.md'
  const ROAD = 'roadmap/roadmap.md'
  const MAP = `${config.deliveryFolder}/${config.mapFile}`
  const SUBJECTS = `${config.definitionsFolder}/README.md`
  const ARCHIVE = 'archive/README.md'
  const MOCKS = 'discovery/mocks/README.md'

  const newFile = (folder, name, text, nl) => {
    let path = `${folder}/${name}.md`
    for (let n = 2; plan.has(path) || existsSync(at(path)); n++) path = `${folder}/${name}-${n}.md`
    plan.set(path, text.replace(/\r?\n/g, nl))
  }
  // os links da linha saem de roadmap/ e passam a valer de dentro da pasta nova
  const deeper = (t) => t.replace(/\]\(\s*<?(?!https?:|mailto:|\/)([^)\s>]*)>?\s*\)/g, (all, to) => (to ? `](${to.startsWith('#') ? `../roadmap.md${to}` : posix.normalize(`../${to}`)})` : all))
  const header = (fields) => ['---', ...fields.map(([k, v]) => `${k}:${v ? ` ${v}` : ''}`), '---', ''].join('\n')

  // ---------- pipeline e histórico ----------
  const pipe = read(PIPE)
  if (pipe !== null) {
    const nl = eol(pipe)
    let n = 0
    let keep = false
    for (const b of blocks(pipe)) {
      if (b.kind !== 'table') continue
      const col = (row, name) => { const v = row[b.head.indexOf(name)] ?? ''; return empty(v) ? '' : v }
      if (!b.head.includes('Item') || !b.head.includes('Stage')) { warn(`${PIPE}: uma tabela sem as colunas Item e Stage não foi convertida: o arquivo continua lá`); keep = true; continue }
      for (const row of b.rows) {
        if (!row.some((x) => !empty(x))) continue
        if (row.length !== b.head.length) warn(`${PIPE}: linha com ${row.length} colunas em vez de ${b.head.length}: confira "${plain(row[0]).slice(0, 60)}"`)
        const stage = col(row, 'Stage')
        let missing = col(row, 'Missing')
        const check = missing.match(/\(conferido em (\d\d\/\d\d\/\d{4})(?::\s*([^)]*))?\)/)
        if (check) missing = missing.replace(check[0], '').replace(/\s+([.,;])/g, '$1').trim()
        newFile('roadmap/pipeline', slug(col(row, 'Item')), `${header([
          ['item', quote(plain(col(row, 'Item')))], ['priority', col(row, 'Priority')], ['type', col(row, 'Type')], ['stage', stage],
          ['checked', check ? iso(check[1]) : ''], ['checked_docs', check?.[2] ? `[${check[2].split(/,\s*/).map((x) => plain(x)).join(', ')}]` : ''],
          ['stories', stage === 'In Backlog' && storyIds(missing).length ? `[${storyIds(missing).join(', ')}]` : ''],
        ])}\n**Missing:** ${deeper(missing)}\n\n**Where defined:** ${deeper(col(row, 'Where defined'))}\n`, nl)
        if (stage === 'In Backlog' && !storyIds(missing).length) warn(`"${plain(col(row, 'Item')).slice(0, 60)}" está em In Backlog e não achei as histórias dele: preencha "stories"`)
        n++
      }
    }
    if (!keep) plan.set(PIPE, null)
    done.push(`pipeline: ${n} itens para roadmap/pipeline/`)
  }
  const past = read(HISTORY)
  if (past !== null) {
    let n = 0
    for (const b of blocks(past).filter((b) => b.kind === 'table')) {
      for (const row of b.rows) {
        const [item, type, left, stories = ''] = row
        if (empty(item)) continue
        const ids = storyIds(stories)
        if (!ids.length) warn(`"${plain(item).slice(0, 60)}" (histórico) sem história reconhecida: preencha "stories"`)
        newFile('roadmap/pipeline', slug(item), `${header([
          ['item', quote(plain(item))], ['priority', ''], ['type', empty(type) ? '' : type], ['stage', 'Closed'], ['checked', ''],
          ['stories', ids.length ? `[${ids.join(', ')}]` : ''], ['closed', iso(left ?? '')],
        ])}\n**Stories:** ${deeper(stories)}\n`, eol(past))
        n++
      }
    }
    plan.set(HISTORY, null)
    done.push(`histórico: ${n} itens para roadmap/pipeline/, em Closed`)
  }

  // ---------- roadmap ----------
  const road = read(ROAD)
  if (road !== null && !/^# Roadmap: textos/.test(road)) {
    const nl = eol(road)
    const all = blocks(road)
    const first = all.findIndex((b) => b.kind === 'title' && b.level >= 2)
    const kept = []
    let section = 'Próximos'
    const lead = []
    let n = 0
    for (const b of first < 0 ? all : all.slice(first)) {
      if (b.kind === 'table' && !b.rows.some((r) => r.some((x) => !empty(x))) && kept.at(-1)?.kind === 'text' && kept.at(-2)?.kind === 'title') lead.push(kept.at(-1))
      if (b.kind === 'title') { section = b.text.replace(/^\d+(\.\d+)*\.?\s*/, ''); kept.push({ ...b }); continue }
      if (b.kind === 'text') { if (b.raw.trim()) kept.push(b); continue }
      for (const row of b.rows) {
        if (!row.some((x) => !empty(x))) continue
        const [name, what = '', source = '', ...more] = row
        const mark = plain(name).match(/\s*\((?:prioridade\s+)?(alta|média|media|baixa|high|medium|low)\)\s*$/i)
        const title = plain(name).replace(mark?.[0] ?? '', '')
        newFile('roadmap/pending', slug(title), `${header([
          ['item', quote(title)], ['section', quote(plain(section))], ['priority', mark ? PRIORITY[mark[1].toLowerCase()] : ''],
        ])}\n**Missing:** ${/^~~/.test(name) ? '(riscado na lista) ' : ''}${deeper(empty(what) ? '' : what)}\n\n**Where defined:** ${deeper(empty(source) ? '' : source)}\n${more.map((v, i) => (empty(v) ? '' : `\n**${b.head[i + 3]}:** ${deeper(v)}\n`)).join('')}`, nl)
        n++
      }
    }
    // texto logo acima de uma tabela vazia só apresentava a lista: sai, e o aviso mostra qual era
    for (const b of lead) { kept.splice(kept.indexOf(b), 1); warn(`${ROAD}: saiu a apresentação de uma lista vazia: "${b.raw.trim().replace(/\s+/g, ' ')}"`) }
    // título sem texto embaixo sai; sobrando texto, ele continua no arquivo
    const useful = kept.filter((b, i) => b.kind === 'text' || kept.slice(i + 1).some((x, k, a) => x.kind === 'text' && !a.slice(0, k).some((y) => y.kind === 'title' && y.level <= b.level)))
    if (useful.some((b) => b.kind === 'text')) {
      plan.set(ROAD, `# Roadmap: textos\n\nO que havia no roadmap e não era lista. As pendências estão em \`pending/\` (\`node ${config.deliveryFolder}/backlog.mjs roadmap\`).\n\n${useful.map((b) => (b.kind === 'title' ? b.raw : b.raw.trim())).join('\n\n')}\n`.replace(/\r?\n/g, nl))
      warn(`${ROAD}: o texto que não era tabela continua lá; decida com o usuário o que fica`)
    } else plan.set(ROAD, null)
    done.push(`roadmap: ${n} pendências para roadmap/pending/`)
  }

  // ---------- mapa de épicos ----------
  const map = read(MAP)
  if (map !== null && /^## Histórias/m.test(map)) {
    console.log('parado: o mapa ainda tem uma linha por história. Rode antes: backlog.mjs migrar')
    return
  }
  if (map !== null) {
    const all = blocks(map)
    const table = all.find((b) => b.kind === 'table' && b.head[0] === 'Ordem')
    const folders = new Map(p.items.map((i) => [i.epic, slash(relative(root, dirname(i.file)))]))
    let n = 0
    if (!table) warn(`${MAP}: não achei a tabela de épicos`)
    for (const row of table?.rows ?? []) {
      const get = (name) => row[table.head.indexOf(name)] ?? ''
      const id = plain(get('Épico')).match(/^(E\d+)\b/)?.[1]
      if (!id) { if (row.some((x) => !empty(x))) warn(`${MAP}: linha sem identificador: ${plain(row.join(' ')).slice(0, 80)}`); continue }
      const order = Number(get('Ordem')) || ''
      const sources = empty(get('Fonte principal')) ? [] : plain(get('Fonte principal')).split(/\s*;\s*/).filter(Boolean).map(quote)
      const asList = (nl) => (sources.some((x) => x.includes(',')) ? `sources:${sources.map((x) => `${nl}  - ${x}`).join('')}` : `sources: [${sources.join(', ')}]`)
      const epic = p.items.find((i) => i.id === id)
      if (epic) {
        const text = readFileSync(epic.file, 'utf8')
        const nl = eol(text)
        const add = [...(epic.order || !order ? [] : [`order: ${order}`]), ...(epic.sources.length || !sources.length ? [] : [asList(nl)])]
        const head = add.map((l) => l.split(':')[0]).reduce((t, k) => t.replace(new RegExp(`^(---[\\s\\S]*?\\r?\\n)${k}:[ \\t]*(?:\\[\\])?[ \\t]*\\r?\\n`), '$1'), text)
        if (add.length) plan.set(epic.path, head.replace(/^(\uFEFF?---\r?\n[\s\S]*?\r?\n)---(\r?\n|$)/, (_, a, b) => `${a}${add.join(nl)}${nl}---${b}`))
      } else {
        const title = plain(get('Épico')).replace(/^E\d+\s*/, '')
        const names = Object.fromEntries(config.components.map((c) => [c.code, c.name]))
        const comps = get('Componentes').split(/\s+/).filter((c) => !empty(c)).map((c) => names[c] ?? c)
        plan.set(`${folders.get(id) ?? `${config.deliveryFolder}/${config.epicsFolder}/${id}-${slug(title)}`}/${id}-.md`,
          header([['id', id], ['title', JSON.stringify(title)], ['components', `[${comps.join(', ')}]`], ['status', 'planned'], ...(order ? [['order', String(order)]] : []), ...(sources.length ? [['sources', asList('\n').slice('sources:'.length).trimStart()]] : [])]).replace(/\n/g, eol(map)))
      }
      n++
    }
    // texto escrito à mão no mapa (fora o do modelo) vai para um arquivo de notas
    const own = []
    const general = all.findIndex((b) => b.kind === 'title' && /^Visão geral/.test(b.text))
    // a legenda do modelo sai; tabela em HTML escrita pelo projeto fica
    const noLegend = (t) => t.replace(/<table[\s\S]*?<\/table>/g, (x) => (/<code>Planned<\/code>/.test(x) ? '' : x)).replace(/^\*\*Legenda do Status\*\*\s*$/m, '')
    const intro = noLegend(all.slice(0, Math.max(0, general)).filter((b) => b.kind === 'text').map((b) => b.raw).join('\n')).split('\n')
      .filter((l) => !/^\*\*(Última Atualização|Origem|Situação):\*\*|^Regras[^:]*: \[README\]/.test(l)).join('\n')
      .replace(/A ordem dos épicos é a ordem sugerida de desenvolvimento\.\s*/, '').replace(/As histórias não ficam no mapa: para consultar,[^\n]*?`\.(?=\s|$)/, '').trim()
    if (intro) own.push(intro)
    all.slice(general + 1).forEach((b) => {
      if (b.kind === 'title') return own.push(b.raw)
      if (b.kind === 'table') { if (b !== table) own.push([b.head, b.head.map(() => '---'), ...b.rows].map((r) => `| ${r.join(' | ')} |`).join('\n')); return }
      const text = noLegend(b.raw).replace(/^> As histórias não ficam no mapa.*$/m, '').trim()
      if (text) own.push(text)
    })
    if (own.some((t) => !/^#/.test(t))) {
      const path = `${config.deliveryFolder}/map-notes.md`
      if (existsSync(at(path))) { console.log(`parado: já existe ${path}`); return }
      plan.set(path, `# Notas do mapa\n\nO que estava escrito no mapa, além da tabela.\n\n${own.join('\n\n')}\n`.replace(/\r?\n/g, eol(map)))
      warn(`${path}: guarda o texto que havia no mapa; decida com o usuário o que fica`)
    }
    plan.set(MAP, null)
    done.push(`mapa: ordem e fonte de ${n} épicos para o cabeçalho deles`)
  }

  // ---------- listas dentro de um README ----------
  const cutSection = (path, title, line, before = () => true) => {
    const text = read(path)
    const m = text?.match(new RegExp(`^## ${title}[ \\t]*\\r?\\n[\\s\\S]*?(?=^## |(?![\\s\\S]))`, 'm'))
    if (!m || !m[0].includes('|') || !before(m[0])) return
    plan.set(path, (plan.get(path) ?? text).replace(m[0], () => m[0].replace(/^\|.*\r?\n(?:\|.*(?:\r?\n|$))+/m, () => `${line}${eol(text)}`).replace(/^Onde cada assunto está\. Atualizado a cada documento novo\.\r?\n\r?\n/m, '')).replace(/(\r?\n)+$/, eol(text)))
    done.push(`${path}: a lista "${title}" passa a ser montada pelo script`)
  }
  cutSection(SUBJECTS, 'Mapa por assunto', `Montado pelo script: \`node ${config.deliveryFolder}/backlog.mjs assuntos\`.`)
  cutSection(ARCHIVE, 'Registros', `Montado pelo script: \`node ${config.deliveryFolder}/backlog.mjs registros\`.`, (text) => {
    const rows = blocks(text).filter((b) => b.kind === 'table').flatMap((b) => b.rows).filter((r) => r.some((x) => !empty(x)))
    const lost = rows.filter((r) => { const to = r[0].match(/\]\(([^)#]+\.md)/)?.[1]; return !to || !existsSync(at('archive', decodeURIComponent(to))) })
    if (lost.length) warn(`${ARCHIVE}: a lista ficou, porque há linha sem arquivo próprio: ${lost.map((r) => plain(r[0])).join(', ')}`)
    return !lost.length
  })

  const mocks = read(MOCKS)
  if (mocks !== null) {
    const nl = eol(mocks)
    let section = ''
    let n = 0
    const rest = []
    const record = (cell, result, date, text) => {
      const file = basename(cell.match(/\]\(([^)]+)\)/)?.[1] ?? plain(cell)).replace(/\.\w+$/, '')
      newFile('discovery/mocks', slug(file), `${header([['mock', quote(plain(cell))], ['result', result], ['date', date]])}\n${text}\n`, nl)
      n++
    }
    let stopped = false
    for (const b of blocks(mocks)) {
      if (b.kind === 'title') { section = b.text; if (!/^(Descartados|Arquivados)/.test(section)) rest.push(b.raw); continue }
      if (b.kind === 'table') {
        for (const row of b.rows) {
          if (row.every(empty) || /^</.test(row[0])) continue
          record(row[0], /^Arquivados/.test(section) ? 'archived' : 'testing', '', row.slice(1).map((v, i) => (empty(v) ? '' : `**${b.head[i + 1]}:** ${v}`)).filter(Boolean).join('\n\n'))
        }
        continue
      }
      if (!/^(Descartados|Arquivados)/.test(section)) { if (b.raw.trim()) rest.push(b.raw.trim()); continue }
      for (const l of b.raw.split('\n').filter((l) => l.trim() && !/^Nenhum\.?$/.test(l.trim()))) {
        const m = l.match(/^- \*\*(.+?)\*\*(.*?)\s*(?:\((\d\d\/\d\d\/\d{4})\))?:\s+(.*)$/)
        if (!m) { stopped = true; continue }
        if (!/^</.test(m[1])) record(m[1], /^Arq/.test(section) ? 'archived' : 'discarded', iso(m[3] ?? ''), `${m[2].trim() ? `${m[1]}${m[2]}: ` : ''}${m[4]}`)
      }
    }
    if (stopped) {
      for (const k of [...plan.keys()].filter((k) => k.startsWith('discovery/mocks/'))) plan.delete(k)
      warn(`${MOCKS}: há descarte fora do formato da lista; converta à mão, um arquivo por mock`)
    } else {
      const text = `${rest.join('\n\n').replace(/, e a linha fica em \*\*(Descartados|Arquivados)\*\*/g, ', e o registro do mock diz isso')}\n\n## Registros\n\nCada mock tem um arquivo próprio nesta pasta. Lista: \`node ${config.deliveryFolder}/backlog.mjs registros\`.\n`.replace(/\r?\n/g, nl)
      if (/Montado|Cada mock tem um arquivo próprio/.test(mocks)) for (const k of [...plan.keys()].filter((k) => k.startsWith('discovery/mocks/'))) plan.delete(k)
      else { plan.set(MOCKS, text); done.push(`mocks: ${n} registros para discovery/mocks/`) }
    }
  }

  // ---------- data no topo das definições ----------
  if (dates) {
    let n = 0
    for (const f of walk(at(config.definitionsFolder))) {
      const path = slash(relative(root, f))
      if (basename(f) === 'process.md') continue
      const text = plan.get(path) ?? readFileSync(f, 'utf8')
      const next = text.replace(/^\*\*Última Atualização:\*\*[^\r\n]*(?:\r?\n(?=\r?\n)(?:\r?\n)?|\r?\n|$)/m, '')
      if (next !== text) { plan.set(path, next); n++ }
    }
    done.push(`datas: "Última Atualização" sai de ${n} definições`)
  }

  if (!plan.size) return console.log('controles: já estão no formato novo')

  // ---------- pode migrar? ----------
  const git = (...a) => { try { return execFileSync('git', ['-C', root, '-c', 'core.quotepath=false', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 27 }) } catch { return null } }
  const stop = []
  const touched = [...plan.keys()].filter((f) => existsSync(at(f)))
  if (git('rev-parse', '--is-inside-work-tree') !== null) {
    const dirty = (git('status', '--porcelain', '--', 'roadmap', config.deliveryFolder, config.definitionsFolder, 'archive', 'discovery') ?? '').split('\n').filter(Boolean)
      .filter((l) => touched.some((f) => l.slice(3).replace(/"/g, '').endsWith(f)))
    if (dirty.length) stop.push(`há alteração sem commit no que vai mudar: ${dirty.map((l) => l.slice(3)).join(', ')}`)
    const main = git('symbolic-ref', '--short', 'refs/remotes/origin/HEAD')?.trim() || ['origin/main', 'main', 'origin/master', 'master'].find((r) => git('rev-parse', '--verify', '--quiet', r))
    const shared = touched.filter((f) => !f.startsWith(`${config.deliveryFolder}/${config.epicsFolder}/`))
    const own = git('rev-parse', 'HEAD')?.trim()
    const open = main ? [...new Set((git('for-each-ref', '--format=%(objectname) %(refname) %(symref)', 'refs/heads', 'refs/remotes') ?? '').split('\n').filter(Boolean)
      .map((l) => l.split(' ')).filter(([sha, , symbolic]) => !symbolic && sha !== own)
      .filter(([sha]) => (git('diff', '--name-only', '--relative', `${main}...${sha}`, '--', ...shared) ?? '').trim())
      .map(([, ref]) => ref.replace(/^refs\/(heads|remotes\/[^/]+)\//, '')))] : []
    if (open.length && !force) stop.push(`há branches abertas que alteram estes arquivos, e a migração daria conflito nelas: ${open.join(', ')}. As prontas, junte antes; as que não servem, descarte; as em andamento são convertidas depois do main, com --mesmo-com-branches (guides/adjust.md da skill, Branch aberta na migração)`)
  }

  // links de outros documentos para arquivos que deixam de existir
  const gone = new Set([...plan].filter(([, t]) => t === null).map(([f]) => f))
  const broken = new Map()
  for (const f of walk(root).map((f) => slash(relative(root, f))).concat([...plan.keys()].filter((f) => !existsSync(at(f))))) {
    if (/(^|\/)(node_modules|\.git|\.claude)\//.test(f) || gone.has(f)) continue
    const text = plan.get(f) ?? readFileSync(at(f), 'utf8')
    for (const m of text.matchAll(/\]\(\s*<?(?!https?:)([^)\s>#]+\.md)/g)) if (gone.has(posix.normalize(posix.join(posix.dirname(f), m[1])))) broken.set(f, (broken.get(f) ?? 0) + 1)
  }
  if (broken.size) warn(`links para arquivos que saem, a corrigir: ${[...broken].map(([f, n]) => `${f} (${n})`).join(', ')}`)

  for (const d of done) console.log(d)
  for (const w of notes) console.log(`aviso: ${w}`)
  for (const s of stop) console.log(`parado: ${s}`)
  if (simulate) return console.log('simulação: nada foi alterado')
  if (stop.length) { process.exitCode = 1; return }
  for (const [f, text] of plan) {
    if (text === null) { rmSync(at(f)); continue }
    mkdirSync(dirname(at(f)), { recursive: true })
    writeFileSync(at(f), text)
  }
  console.log(`migração feita: ${[...plan.values()].filter((t) => t !== null).length} arquivos gravados, ${gone.size} apagados. Confira com "git status" e "backlog.mjs pipeline", "roadmap" e "mapa".`)
}
