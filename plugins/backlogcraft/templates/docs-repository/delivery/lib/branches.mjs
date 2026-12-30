// Leitor das branches: o que está em andamento em cada uma, sem trocar de branch. Só lê: não faz commit,
// não altera arquivo e só acessa a rede quando quem chama pede (fetch: true). Sem dependências e sem importar
// outro arquivo, porque o BacklogCraft Board usa uma cópia dele (scripts/sync-board.mjs, na oficina).

import { execFile, execFileSync } from 'node:child_process'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const ZERO = '0'.repeat(40)
const LOOSE = Symbol('sem commit')
const STALE_DAYS = 14
const CLOSED_DAYS = 183 // item encerrado há mais tempo pode ser apagado: o git guarda
const FETCH_MS = 20000
const SETTINGS = {
  definitionsFolder: 'definitions', deliveryFolder: 'delivery', epicsFolder: 'epics', roadmapFolder: 'roadmap', pipelineFolder: 'pipeline',
  prefixes: { entity: 'Entity-', flow: 'Flow-', screen: 'Screen-', notification: 'Notification-' },
}
// nada do repositório lido é executado, e o git não busca objeto que falta na internet
const SAFE = ['-c', 'core.quotepath=false', '-c', 'core.fsmonitor=false']
const ENV = { ...process.env, GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0' }

function header(source) {
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  const m = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)
  const unquote = (v) => v.trim().replace(/^(["'])(.*)\1$/, '$2')
  const field = (k) => unquote(m?.[1].match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm'))?.[1] ?? '')
  // lista na mesma linha ([a, b]) ou uma por linha, com hífen
  const list = (k) => {
    const inline = field(k).replace(/^\[|\]$/g, '')
    const values = inline ? inline.split(',') : (m?.[1].match(new RegExp(`^${k}:[ \\t]*((?:\\n[ \\t]*-[ \\t]+.*)+)`, 'm'))?.[1] ?? '').split('\n').map((l) => l.replace(/^[ \t]*-[ \t]+/, ''))
    return values.map(unquote).filter(Boolean)
  }
  return { field, list, body: m ? text.slice(m[0].length) : text }
}

// um item do pipeline: cabeçalho e os dois textos do corpo
export function parseItem(source, path) {
  const { field, list, body } = header(source)
  const part = (name) => (body.match(new RegExp(`^\\*\\*${name}:\\*\\*([\\s\\S]*?)(?=^\\*\\*(?:Missing|Where defined):\\*\\*|(?![\\s\\S]))`, 'm'))?.[1] ?? '').trim()
  return {
    path, item: field('item') || path.split('/').pop().replace(/\.md$/, ''),
    priority: field('priority'), type: field('type'), stage: field('stage'),
    checked: field('checked'), checkedDocs: list('checked_docs'), stories: list('stories'), closed: field('closed'), after: list('after'),
    missing: part('Missing'), where: part('Where defined'),
  }
}

export const isPipelineItem = (path, config = {}) => {
  const c = { ...SETTINGS, ...config }
  return path.startsWith(`${c.roadmapFolder}/${c.pipelineFolder}/`) && path.endsWith('.md') && !/\/readme\.md$/i.test(path)
}

const rulesOf = (text) => Object.fromEntries([...text.matchAll(/^\*\*([A-Z]{2}\d+)\*\*[ \t]*[—-]?[ \t]*(.*)$/gm)].map((m) => [m[1], m[2].trim()]))

export async function readBranches(rootArg, { config = {}, fetch = false, now = Date.now() } = {}) {
  const root = resolve(rootArg)
  const c = { ...SETTINGS, ...config, prefixes: { ...SETTINGS.prefixes, ...config.prefixes } }
  const options = { encoding: 'utf8', maxBuffer: 1 << 28, env: ENV }
  const git = (...a) => execFileSync('git', ['-C', root, ...SAFE, ...a], { ...options, stdio: ['ignore', 'pipe', 'ignore'] })
  const attempt = (...a) => { try { return git(...a) } catch { return null } }
  const run = (extra, ...a) => new Promise((ok) => { execFile('git', ['-C', root, ...SAFE, ...a], { ...options, ...extra }, (e, out) => ok(e ? null : out)) })
  const later = (...a) => run({}, ...a)
  const pool = async (list, fn, size = 8) => {
    const out = []
    let i = 0
    await Promise.all(Array.from({ length: size }, async () => { while (i < list.length) { const k = i++; out[k] = await fn(list[k]) } }))
    return out
  }

  if (attempt('rev-parse', '--is-inside-work-tree')?.trim() !== 'true') return null
  const warnings = []
  const warn = (code, text, todo, branches = []) => warnings.push({ code, text, todo, branches })

  const remote = Boolean(attempt('config', '--get', 'remote.origin.url'))
  if (fetch && remote && (await run({ timeout: FETCH_MS }, 'fetch', '--prune', '--quiet', 'origin')) === null) warn('offline', 'Não foi possível buscar as novidades no repositório remoto.', 'O quadro mostra a última cópia baixada. Tente de novo com internet.')
  if (attempt('rev-parse', '--is-shallow-repository')?.trim() === 'true') warn('shallow', 'Esta cópia do repositório está incompleta (rasa).', 'Rode git fetch --unshallow para comparar as branches.')
  const spec = attempt('config', '--get-all', 'remote.origin.fetch') ?? ''
  if (remote && spec && !/refs\/heads\/\*/.test(spec)) warn('single-branch', 'Esta cópia só baixa uma branch: as outras não aparecem.', 'Rode git remote set-branches origin "*" e git fetch.')

  const refs = {}
  for (const line of git('for-each-ref', '--format=%(refname)%09%(objectname)%09%(committerdate:unix)%09%(symref)', 'refs/heads', 'refs/remotes/origin').split('\n').filter(Boolean)) {
    const [ref, sha, date, symbolic] = line.split('\t')
    if (symbolic) continue
    const local = ref.startsWith('refs/heads/')
    ;(refs[ref.replace(/^refs\/(heads|remotes\/origin)\//, '')] ??= {})[local ? 'local' : 'remote'] = { sha, date: Number(date) }
  }
  const head = attempt('symbolic-ref', '--short', 'refs/remotes/origin/HEAD')?.trim().replace(/^origin\//, '')
  const main = [head, 'main', 'master'].find((n) => n && refs[n])
  if (!main) return null
  const base = (refs[main].remote ?? refs[main].local).sha
  const current = attempt('symbolic-ref', '--short', 'HEAD')?.trim() ?? ''

  const folders = [c.roadmapFolder, c.deliveryFolder, c.definitionsFolder]
  const mainTree = Object.fromEntries(git('ls-tree', '-r', '-z', base, '--', ...folders).split('\0').filter(Boolean).map((l) => { const [meta, path] = l.split('\t'); return [path, meta.split(' ')[2]] }))
  const blobs = new Map()
  const load = (shas) => { // vários arquivos numa chamada só
    const list = [...new Set(shas)].filter((s) => s && !/^0+$/.test(s) && !blobs.has(s))
    if (!list.length) return
    const b = execFileSync('git', ['-C', root, ...SAFE, 'cat-file', '--batch'], { input: `${list.join('\n')}\n`, maxBuffer: 1 << 29, env: ENV, stdio: ['pipe', 'pipe', 'ignore'] })
    for (let i = 0; i < b.length;) {
      const end = b.indexOf(10, i)
      const [sha, kind, size] = b.toString('utf8', i, end).split(' ')
      if (kind === 'missing') { i = end + 1; continue }
      blobs.set(sha, b.toString('utf8', end + 1, end + 1 + Number(size)))
      i = end + 2 + Number(size)
    }
  }
  const textOf = (sha) => blobs.get(sha) ?? ''
  const isItem = (p) => isPipelineItem(p, c)
  const isDefinition = (p) => p.startsWith(`${c.definitionsFolder}/`) && p.endsWith('.md') && !/\/(readme|process)\.md$/i.test(p)
  const epics = `${c.deliveryFolder}/${c.epicsFolder}/`
  const isDelivery = (p) => p.startsWith(epics) && p.endsWith('.md')

  // ---------- o que cada branch muda desde que saiu do main ----------
  const names = Object.keys(refs).filter((n) => n !== main)
  // main local com commits que ninguém mais vê: mostrado como uma branch
  if (refs[main].local && refs[main].remote && refs[main].local.sha !== base && attempt('merge-base', '--is-ancestor', refs[main].local.sha, base) === null) names.push(main)

  const tips = {}
  const changedBy = await pool(names, async (name) => {
    const r = refs[name]
    let pick = r.local ?? r.remote
    // cópia local atrasada: vale a remota
    if (r.local && r.remote && r.local.sha !== r.remote.sha && await later('merge-base', '--is-ancestor', r.local.sha, r.remote.sha) !== null) pick = r.remote
    tips[name] = pick.sha
    const out = await later('diff', '--raw', '-z', '--no-renames', '--no-ext-diff', '--no-textconv', '--relative', '--abbrev=40', `${base}...${pick.sha}`, '--', ...folders)
    if (out === null) return { name, pick, broken: true, files: [] }
    const raw = out.split('\0')
    const files = []
    for (let i = 0; i + 1 < raw.length; i += 2) { const f = raw[i].split(' '); files.push({ path: raw[i + 1], old: f[2], sha: f[3], gone: f[4] === 'D' }) }
    // o main já tem igual, ou já teve depois de a branch sair (squash): não está em andamento
    const open = (await pool(files, async (f) => {
      if (f.gone) return mainTree[f.path] ? f : null
      if (mainTree[f.path] === f.sha) return null
      if ((mainTree[f.path] ?? ZERO) === f.old) return f
      return (await later('log', '--format=%h', '-1', `--find-object=${f.sha}`, `${pick.sha}..${base}`, '--', f.path) ?? '').trim() ? null : f
    }, 4)).filter(Boolean)
    return { name, pick, unpushed: Boolean(remote && r.local && pick === r.local && r.local.sha !== r.remote?.sha), files: open }
  })

  // alterações ainda sem commit, na pasta aberta
  const loose = []
  const status = (attempt('status', '--porcelain', '-z', '--no-renames', '--untracked-files=all', '--', ...folders) ?? '').split('\0').filter(Boolean)
  const prefix = attempt('rev-parse', '--show-prefix')?.trim() ?? ''
  for (const line of status) {
    const path = line.slice(3).slice(prefix.length)
    const file = join(root, path)
    loose.push({ path, gone: !existsSync(file), text: existsSync(file) && path.endsWith('.md') ? readFileSync(file, 'utf8') : '' })
  }

  load([
    ...Object.entries(mainTree).filter(([p]) => isItem(p) || isDefinition(p)).map(([, s]) => s),
    ...changedBy.flatMap((b) => b.files.filter((f) => isItem(f.path) || isDefinition(f.path) || isDelivery(f.path)).flatMap((f) => [f.sha, f.old])),
  ])

  // o git aponta como alterado o arquivo que só mudou o fim de linha (CRLF): não é alteração
  if (loose.length) {
    const headTree = Object.fromEntries((attempt('ls-tree', '-r', '-z', 'HEAD', '--', ...loose.map((f) => f.path)) ?? '').split('\0').filter(Boolean).map((l) => { const [meta, path] = l.split('\t'); return [path, meta.split(' ')[2]] }))
    load(Object.values(headTree))
    const plain = (t) => t.replace(/\r\n/g, '\n')
    loose.splice(0, loose.length, ...loose.filter((f) => f.gone || !headTree[f.path] || !f.path.endsWith('.md') || plain(f.text) !== plain(textOf(headTree[f.path]))))
  }

  // ---------- quadro: a versão da branch em que o item está em andamento; sem nenhuma, a do main ----------
  const inProgress = []
  const branches = []
  const touched = {}
  const ids = {}
  const newRules = {}
  const mocks = {} // por branch: arquivos das definições que não são texto (mocks), novos ou alterados nela
  const changes = {} // por branch: caminho -> texto (null: retirado)
  const itemId = (path) => { const m = path.slice(epics.length).match(/^(E\d+)[^/]*\/(E\d+-H\d+(?:-[A-Z]+)?)?/); return m && { id: m[2] ?? m[1], key: m[2] ? path : path.split('/')[2] } }
  const addId = (path, where) => { const x = isDelivery(path) && itemId(path); if (x) ((ids[x.id] ??= {})[x.key] ??= new Set()).add(where) }
  for (const path of Object.keys(mainTree)) addId(path, main)
  const usesItems = Object.keys(mainTree).some(isItem) || changedBy.some((b) => b.files.some((f) => isItem(f.path))) || loose.some((f) => isItem(f.path))

  for (const b of changedBy) {
    if (b.broken) { warn('no-base', `Não foi possível comparar a branch ${b.name} com o ${main}.`, 'Confira se a cópia do repositório está completa.', [b.name]); continue }
    const here = b.name === current
    if (here) {
      for (const f of loose) {
        const known = b.files.findIndex((x) => x.path === f.path)
        if (known >= 0) b.files.splice(known, 1)
        b.files.push({ ...f, loose: true, old: mainTree[f.path] ?? ZERO })
      }
      loose.length = 0
    }
    if (b.files.length) addBranch(b, here)
  }
  if (loose.length) addBranch({ name: current || 'sem branch', pick: { date: Math.floor(now / 1000) }, unpushed: false, files: loose.map((f) => ({ ...f, loose: true, old: mainTree[f.path] ?? ZERO })) }, true)

  function addBranch(b, here) {
    const text = (f) => (f.loose ? f.text : textOf(f.sha))
    const items = b.files.filter((f) => isItem(f.path))
    const definitions = b.files.filter((f) => isDefinition(f.path))
    const delivery = b.files.filter((f) => isDelivery(f.path))
    const uncommitted = b.files.some((f) => f.loose)
    changes[b.name] = Object.fromEntries([...items, ...definitions, ...delivery].map((f) => [f.path, f.gone ? null : text(f)]))
    mocks[b.name] = b.files.filter((f) => !f.gone && f.path.startsWith(`${c.definitionsFolder}/`) && !f.path.endsWith('.md')).map((f) => f.path)
    const looseFiles = new Set(b.files.filter((f) => f.loose).map((f) => f.path))
    if (looseFiles.size) changes[b.name][LOOSE] = looseFiles
    if (!items.length && !definitions.length && !delivery.length) return
    const parsed = items.map((f) => ({ ...parseItem(f.gone ? textOf(f.old) : text(f), f.path), branch: b.name, gone: f.gone }))
    inProgress.push(...parsed)
    branches.push({
      name: b.name, current: here, date: new Date(b.pick.date * 1000).toISOString(), unpushed: b.unpushed, uncommitted,
      items: parsed.map((i) => ({ path: i.path, item: i.item, stage: i.gone ? '' : i.stage, gone: i.gone })),
      definitions: definitions.map((f) => ({ path: f.path, gone: f.gone })), delivery: delivery.map((f) => ({ path: f.path, gone: f.gone })),
    })
    const n = b.name
    if (usesItems && definitions.length && !items.length) warn('no-item', `A branch ${n} altera ${definitions.length === 1 ? 'uma definição' : `${definitions.length} definições`} e não tem item no pipeline.`, 'Crie o item na própria branch.', [n])
    if (b.unpushed) warn('unpushed', `A branch ${n} tem alterações que só existem neste computador.`, 'Envie ao repositório remoto, com o sim do usuário, para os outros verem.', [n])
    const days = Math.floor((now / 1000 - b.pick.date) / 86400)
    if (days > STALE_DAYS) warn('stale', `A branch ${n} está parada há ${days} dias.`, 'Pergunte se continua, espera alguém ou é descartada.', [n])
    if (delivery.some((f) => !f.gone) && parsed.length && parsed.every((i) => ['Define', 'Refine'].includes(i.stage))) warn('early-story', `A branch ${n} tem história ou épico, mas o item ainda está em ${parsed.map((i) => i.stage).join(' e ')}.`, 'A definição precisa estar aceita (Ready) antes da história.', [n])
    for (const f of [...items, ...definitions, ...delivery]) (touched[f.path] ??= []).push(n)
    for (const f of delivery) if (!f.gone) addId(f.path, n)
    for (const f of definitions) {
      if (f.gone) continue
      const before = /^0+$/.test(f.old) ? {} : rulesOf(textOf(f.old))
      for (const [k, v] of Object.entries(rulesOf(text(f)))) if (!(k in before)) (((newRules[f.path] ??= {})[k] ??= {})[v] ??= []).push(n)
    }
  }

  const busy = new Set(inProgress.map((i) => i.path))
  const items = [
    ...inProgress.filter((i) => !i.gone),
    ...Object.entries(mainTree).filter(([p]) => isItem(p) && !busy.has(p)).map(([p, s]) => ({ ...parseItem(textOf(s), p), branch: '', gone: false })),
  ].map(({ gone, ...i }) => i).sort((a, b) => a.path.localeCompare(b.path) || a.branch.localeCompare(b.branch))

  // ---------- o que o git não avisa ----------
  const list = (names) => names.join(', ')
  for (const [path, by] of Object.entries(touched)) if (by.length > 1) warn('same-file', `${path} está sendo alterado em mais de uma branch: ${list(by)}.`, 'Combine quem junta primeiro. Antes de juntar a segunda, traga o main e releia o documento inteiro.', by)
  for (const [id, keys] of Object.entries(ids)) if (Object.keys(keys).length > 1) warn('repeated-id', `${id} foi usado mais de uma vez: ${Object.entries(keys).map(([k, by]) => `${k.replace(epics, '')} (${list([...by])})`).join('; ')}.`, 'Quem ainda não juntou troca o número antes de juntar: o git não avisa.', [...new Set(Object.values(keys).flatMap((s) => [...s]))])
  for (const [path, rules] of Object.entries(newRules)) {
    const inMain = mainTree[path] ? rulesOf(textOf(mainTree[path])) : {}
    for (const [rule, texts] of Object.entries(rules)) {
      if (rule in inMain) (texts[inMain[rule]] ??= []).push(main)
      const by = Object.values(texts).flat()
      if (Object.keys(texts).length > 1) warn('repeated-rule', `${rule} de ${path} tem textos diferentes em ${list(by)}.`, 'Quem ainda não juntou troca o número antes de juntar: o git não avisa.', by)
    }
  }
  for (const [path, sha] of Object.entries(mainTree)) {
    if (!isDefinition(path)) continue
    const all = [...textOf(sha).matchAll(/^\*\*([A-Z]{2}\d+)\*\*/gm)].map((m) => m[1])
    for (const rule of new Set(all.filter((x, i) => all.indexOf(x) !== i))) warn('repeated-rule', `${rule} aparece mais de uma vez em ${path}, no ${main}.`, 'Troque o número da regra mais nova.', [main])
  }
  for (const i of items) if (i.stage === 'Ready' && !i.checked) warn('unchecked', `"${i.item}" está em Ready sem o registro da conferência${i.branch ? ` (${i.branch})` : ''}.`, 'Releia os documentos do item antes de seguir.', i.branch ? [i.branch] : [])

  // ---------- item, documentos e histórias ----------
  const inMain = (p) => (mainTree[p] ? textOf(mainTree[p]) : null)
  const view = (branch, p) => (changes[branch] && p in changes[branch] ? changes[branch][p] : inMain(p))
  const pathsIn = (branch) => [...new Set([...Object.keys(mainTree), ...Object.keys(changes[branch] ?? {})])].filter((p) => view(branch, p) !== null)
  const stemOf = (p) => p.split('/').pop().replace(/\.[^.]+$/, '')
  const kinds = Object.values(c.prefixes).filter(Boolean).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  // "Entity-Conta.RE004", "Flow-Entrar §2" e links: o nome do arquivo e as regras citadas
  const cited = (text) => [...text.matchAll(new RegExp(`(?:${kinds})[\\p{L}\\p{N}_-]+(?:\\.([A-Z]{2}\\d+))?`, 'gu'))].map((m) => ({ stem: m[0].replace(/\.[A-Z]{2}\d+$/, ''), rule: m[1] ?? '' }))
  const short = (i) => (i.item.length > 70 ? `${i.item.slice(0, 69)}…` : i.item)
  const where = (i) => (i.branch ? ` (${i.branch})` : '')
  const at = (i) => (i.branch ? [i.branch] : [])
  const READ = 'delivery/process.md, seção 7'

  // Ready com documento alterado depois da conferência: compara com o commit que gravou a data
  await pool(items.filter((i) => i.checked && ['Ready', 'In Backlog'].includes(i.stage)), async (i) => {
    const branch = i.branch // vazio: o main
    const names = new Set([...i.checkedDocs.map(stemOf), ...cited(i.where).map((x) => x.stem)])
    const docs = [...new Set([...pathsIn(branch), ...(mocks[branch] ?? [])])].filter((p) => p.startsWith(`${c.definitionsFolder}/`) && names.has(stemOf(p)))
    const pending = changes[branch]?.[LOOSE] ?? new Set()
    if (!docs.length || pending.has(i.path)) return // conferência ainda sem commit: é a de agora
    const tip = tips[branch] ?? base
    const mark = (await later('log', '--format=%H', '-1', `-Schecked: ${i.checked}`, tip, '--', i.path) ?? '').trim()
    const changed = new Set(docs.filter((p) => pending.has(p)))
    if (mark) for (const p of (await later('diff', '--name-only', '-z', '--relative', '--no-renames', '--no-ext-diff', '--no-textconv', mark, tip, '--', ...docs) ?? '').split('\0').filter(Boolean)) changed.add(p)
    if (changed.size) warn('changed-after-check', `"${short(i)}"${where(i)} foi conferido em ${i.checked}, e depois mudou: ${[...changed].map(stemOf).join(', ')}.`, 'Releia os documentos e grave a conferência de novo (roadmap/README.md, seção 6.5).', at(i))
  })

  // cabeçalhos das histórias do main: só quando algum item precisa deles
  const change = items.filter((i) => !i.branch && i.type === 'Change' && i.stage === 'Ready')
  const written = items.filter((i) => i.stage === 'In Backlog' && i.stories.length)
  if (change.length || written.length) load(Object.entries(mainTree).filter(([p]) => isDelivery(p) && itemId(p)?.id.includes('-')).map(([, s]) => s))
  const storiesIn = (branch) => pathsIn(branch).filter((p) => isDelivery(p) && itemId(p)?.id.includes('-')).map((p) => ({ id: itemId(p).id, ...header(view(branch, p)) }))

  for (const i of change) {
    const target = cited(`${i.checkedDocs.join(' ')} ${i.where}`)
    const whole = new Set(target.map((x) => x.stem))
    const rules = (stem) => target.filter((x) => x.stem === stem && x.rule).map((x) => x.rule)
    const old = storiesIn('').filter((s) => ['validated', 'in review', 'draft'].includes(s.field('status')) && !/^(In Progress|Done)/.test(s.field('tool_status'))
      && cited(s.list('sources').join(' ')).some((x) => whole.has(x.stem) && (!x.rule || !rules(x.stem).length || rules(x.stem).includes(x.rule))))
    if (old.length) warn('story-behind', `"${short(i)}" mudou a definição no ${main}, e ${old.length === 1 ? 'uma história não iniciada cita' : `${old.length} histórias não iniciadas citam`} o que mudou: ${list(old.slice(0, 8).map((s) => s.id))}${old.length > 8 ? '…' : ''}.`, `Proponha alterar já, numa branch (${READ}).`)
  }
  for (const i of written) {
    const found = storiesIn(i.branch).filter((s) => i.stories.some((id) => s.id === id || s.id.startsWith(`${id}-`)))
    const all = i.stories.every((id) => found.some((s) => s.id === id || s.id.startsWith(`${id}-`)))
    if (all && found.every((s) => ['validated', 'removed'].includes(s.field('status')))) warn('to-close', `"${short(i)}"${where(i)} está em In Backlog, e todas as histórias dele estão validadas.`, 'Proponha fechar: etapa Closed, com a data em "closed".', at(i))
  }
  for (const i of items.filter((i) => i.stage === 'Closed' && !i.stories.length)) warn('closed-empty', `"${short(i)}"${where(i)} está em Closed sem dizer que histórias gerou.`, 'Preencha "stories", ou apague o arquivo se o item foi descartado.', at(i))
  const old = items.filter((i) => !i.branch && i.stage === 'Closed' && Date.parse(i.closed) < now - CLOSED_DAYS * 86400000)
  if (old.length) warn('old-closed', `${old.length === 1 ? 'Um item está' : `${old.length} itens estão`} em Closed há mais de 6 meses: ${list(old.map((i) => stemOf(i.path)))}.`, 'Podem ser apagados: o git guarda.')

  // história nova ou alterada que cita definição ou regra que só existe em outra branch
  for (const b of branches) {
    const docs = new Map(pathsIn(b.name).filter(isDefinition).map((p) => [stemOf(p), p]))
    for (const f of b.delivery.filter((f) => !f.gone)) {
      const elsewhere = new Map()
      for (const { stem, rule } of cited(header(view(b.name, f.path)).list('sources').join(' '))) {
        const own = docs.get(stem)
        if (own && (!rule || rule in rulesOf(view(b.name, own)))) continue
        for (const o of branches) {
          if (o.name === b.name) continue
          const there = o.definitions.find((d) => !d.gone && stemOf(d.path) === stem)
          if (there && (!rule || rule in rulesOf(view(o.name, there.path)))) elsewhere.set(rule ? `${stem}.${rule}` : stem, o.name)
        }
      }
      if (elsewhere.size) warn('definition-elsewhere', `${itemId(f.path)?.id ?? f.path} (${b.name}) cita o que só existe em outra branch: ${[...elsewhere].map(([x, o]) => `${x} (${o})`).join(', ')}.`, 'Pare: a história é escrita onde está a definição, ou depois que ela entrar no main.', [b.name, ...new Set(elsewhere.values())])
    }
  }

  // quando a cópia foi atualizada pela última vez; o arquivo é criado pelo próprio git
  let fetchedAt = null
  if (remote) {
    const dir = attempt('rev-parse', '--git-common-dir')?.trim()
    const mark = dir && resolve(root, dir, 'FETCH_HEAD')
    if (mark && existsSync(mark)) fetchedAt = statSync(mark).mtime.toISOString()
  }
  branches.sort((a, b) => b.date.localeCompare(a.date))
  return { main, current, remote, fetchedAt, usesItems, items, branches, warnings, usedIds: Object.keys(ids) }
}
