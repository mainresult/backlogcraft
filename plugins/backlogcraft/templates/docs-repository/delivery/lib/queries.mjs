// Consultas curtas sobre o backlog e as definições. Só leem.

import { existsSync, readFileSync } from 'node:fs'
import { basename, join, relative } from 'node:path'
import { parseItem } from './branches.mjs'
import { epicState, frontMatter, linkedPaths, readReleases, slash, walk } from './reader.mjs'

const MAX = 30
const done = (s) => s.toolStatus.startsWith('Done')
const code = (p, s) => s.components.map((n) => p.config.components.find((c) => c.name === n)?.code ?? n).join(' ') || '—'
const line = (p, s) => [s.id, s.title, code(p, s), s.key || '—', s.sync || '—', s.status === 'validated' ? s.toolStatus || '—' : s.status].join(' | ')
const storiesOf = (p, epic) => p.items.filter((i) => !i.isEpic && i.epic === epic)

export function print(lines, all) {
  const shown = all || lines.length <= MAX ? lines : lines.slice(0, MAX - 1)
  for (const l of shown) console.log(l)
  if (shown.length < lines.length) console.log(`e mais ${lines.length - shown.length}; filtre ou use --tudo`)
}

// resumo visual, sempre no mesmo formato: épicos agrupados por status, com uma barra de 10 blocos
const GROUPS = [['In Progress', '🟡 IN PROGRESS'], ['Not Started', '⚪ NOT STARTED'], ['Planned', '🔵 PLANNED'], ['Done', '🟢 DONE']]
const fit = (text, n) => (text.length > n ? `${text.slice(0, n - 1)}…` : text.padEnd(n))

function bar(stories) {
  const n = stories.length
  if (!n) return ' '.repeat(10)
  // ao menos um bloco para o que existe, mesmo que seja pouco
  const blocks = (k) => (k ? Math.max(1, Math.round((k / n) * 10)) : 0)
  const finished = blocks(stories.filter(done).length)
  const doing = Math.min(10 - finished, blocks(stories.filter((s) => s.toolStatus.startsWith('In Progress')).length))
  const rest = stories.every((s) => s.status === 'planned') ? '◇' : '□'
  return '█'.repeat(finished) + '■'.repeat(doing) + rest.repeat(10 - finished - doing)
}

export function resumo(p, all) {
  const epics = [...new Set(p.items.map((i) => i.epic))].sort().map((id) => {
    const stories = storiesOf(p, id).filter((s) => s.status !== 'removed')
    return { id, title: p.items.find((i) => i.id === id)?.title ?? '', stories, state: epicState(stories) }
  })
  const total = epics.flatMap((e) => e.stories)
  const count = (test, list = total) => list.filter(test).length
  const doing = (s) => s.toolStatus.startsWith('In Progress')
  const planned = (s) => s.status === 'planned'
  const toSend = (s) => !planned(s) && s.sync !== 'ok'
  const row = (e) => {
    const n = e.stories.length
    const notes = [
      e.state === 'In Progress' ? `${count(doing, e.stories)} de ${n} em andamento` : `${n} histórias`,
      e.state === 'In Progress' && count(done, e.stories) ? `${count(done, e.stories)} concluídas` : '',
      count(toSend, e.stories) ? `${count(toSend, e.stories)} a enviar` : '',
    ].filter(Boolean).join(' · ')
    return `${e.id}  ${fit(e.title, 32)}  ${bar(e.stories)}  ${notes}`
  }
  const build = (collapse) => {
    const out = [`${epics.length} ${epics.length === 1 ? 'épico' : 'épicos'}, ${total.length} ${total.length === 1 ? 'história' : 'histórias'}   █ concluída  ■ em andamento  □ não começou  ◇ a escrever`]
    for (const [state, label] of GROUPS) {
      const group = epics.filter((e) => e.state === state)
      if (!group.length) continue
      out.push('', label)
      // concluídos, e os que não começaram num projeto grande, vão numa linha só
      if (!all && (state === 'Done' || (collapse && state !== 'In Progress'))) out.push(`${group.map((e) => e.id).join(' ')} (${group.flatMap((e) => e.stories).length} histórias)`)
      else out.push(...group.map(row))
    }
    out.push('', `Histórias: ${count(doing)} em andamento · ${count((s) => !doing(s) && !done(s) && !planned(s))} a começar · ${count(planned)} a escrever · ${count(done)} concluídas · ${count(toSend)} a enviar`)
    return out
  }
  const full = build(false)
  return all || full.length <= MAX ? full : build(true)
}

function card(p, s) {
  const column = s.toolStatus.match(/\((.*)\)/)?.[1] ?? (s.status === 'planned' ? '' : s.status)
  const pending = s.status !== 'planned' && s.sync !== 'ok' ? '  · a enviar' : ''
  return `${s.id.padEnd(10)} ${fit(s.title, 36)}  ${code(p, s).padEnd(3)} ${(s.key || '—').padEnd(8)} ${column}${pending}`
}

// colunas do quadro: planejadas, as que têm história, na ordem configurada, e o que ainda não foi à ferramenta
function columns(p, stories) {
  const columnOf = (s) => (s.status === 'planned' ? 'Planned' : s.toolStatus.match(/\((.*)\)/)?.[1] ?? 'Em escrita')
  const found = new Set(stories.map(columnOf))
  const order = ['Planned', 'Em escrita', ...(p.config.statuses ?? [])]
  const names = [...order.filter((n) => found.has(n)), ...[...found].filter((n) => !order.includes(n))]
  return names.map((name) => ({ name, stories: stories.filter((s) => columnOf(s) === name) }))
}

// quadro Kanban em texto: uma coluna por status, um identificador por história
export function quadro(p, epic, all) {
  const stories = p.items.filter((i) => !i.isEpic && i.status !== 'removed' && (!epic || i.epic === epic))
  if (!stories.length) return [`não há histórias${epic ? ` no ${epic}` : ''}`]
  const cols = columns(p, stories)
  const width = 17
  const line = (values) => values.map((v) => fit(v, width)).join('│ ').trimEnd()
  const rows = Math.max(...cols.map((c) => c.stories.length))
  const shown = all ? rows : Math.min(rows, 18)
  const out = [`${epic || 'Todas'} · ${stories.length} histórias`, '', line(cols.map((c) => c.name)), line(cols.map((c) => `${c.stories.length} ${c.stories.length === 1 ? 'história' : 'histórias'}`)), cols.map(() => '─'.repeat(width)).join('┼─')]
  for (let r = 0; r < shown; r++) out.push(line(cols.map((c) => c.stories[r]?.id ?? '')))
  if (shown < rows) {
    out.push(line(cols.map((c) => (c.stories.length > shown ? `+${c.stories.length - shown}` : ''))))
    out.push('', 'Para ver tudo: --tudo, ou um épico: quadro E05')
  }
  return out
}

// histórias de um épico, agrupadas pelo status na ferramenta; a coluna da direita é a coluna do quadro
export function epico(p, id, all) {
  const epic = p.items.find((i) => i.id === id)
  const stories = storiesOf(p, id)
  if (!epic && !stories.length) return [`não há épico ${id}`]
  const live = stories.filter((s) => s.status !== 'removed')
  const group = (s) => {
    if (s.status === 'planned') return '🔵 PLANNED (só planejadas)'
    if (done(s)) return '🟢 DONE'
    if (s.toolStatus.startsWith('In Progress')) return '🟡 IN PROGRESS'
    if (s.toolStatus.startsWith('To Do')) return '⚪ TO DO'
    return '✏️ AINDA FORA DA FERRAMENTA'
  }
  const out = [`${id} ${epic?.title ?? ''} (${epic?.key || 'sem chave'}) — ${epicState(stories)} · ${live.length} histórias   ${bar(live)}`]
  for (const label of ['🟡 IN PROGRESS', '⚪ TO DO', '✏️ AINDA FORA DA FERRAMENTA', '🔵 PLANNED (só planejadas)', '🟢 DONE']) {
    const found = live.filter((s) => group(s) === label)
    if (!found.length) continue
    out.push('', `${label} · ${found.length}`)
    if (label === '🟢 DONE' && !all) out.push('ocultas; use --tudo')
    else out.push(...found.map((s) => card(p, s)))
  }
  return out
}

// resumo de todas as histórias: totais por coluna e, em cada uma, as primeiras
export function historias(p, filters, all) {
  const has = (value, wanted) => value.toLowerCase().includes(wanted.toLowerCase())
  const found = p.items.filter((i) => !i.isEpic
    && (all || filters.status === 'removed' || i.status !== 'removed')
    && (!filters.sync || i.sync === filters.sync)
    && (!filters.situacao || has(i.toolStatus, filters.situacao))
    && (!filters.status || i.status === filters.status)
    && (!filters.componente || i.components.some((n) => has(n, filters.componente)) || code(p, i).split(' ').includes(filters.componente)))
  if (!found.length) return ['0 histórias']
  const cols = columns(p, found) // na ordem do quadro da ferramenta
  const max = cols.length > 3 ? 5 : 12
  const out = [`${found.length} histórias · ${cols.map((c) => `${c.name} ${c.stories.length}`).join(' · ')}`]
  for (const c of cols) {
    out.push('', `▌${c.name} · ${c.stories.length}`)
    out.push(...(all ? c.stories : c.stories.slice(0, max)).map((s) => card(p, s)))
    if (!all && c.stories.length > max) out.push(`… e mais ${c.stories.length - max}`)
  }
  return out
}

// o que está em andamento em cada branch e o que resolver antes de juntar
export function branches(b, all) {
  if (!b) return ['esta pasta não é um repositório git com uma branch principal: não há branches a comparar']
  const day = (iso) => iso.slice(0, 10).split('-').reverse().join('/')
  const out = []
  if (b.warnings.length) out.push(`A RESOLVER · ${b.warnings.length}`, ...b.warnings.map((w) => `! ${w.text} → ${w.todo}`), '')
  if (b.warnings.length) out.push('Resolva com o usuário antes de seguir. Antes de abrir, juntar ou descartar uma branch: definitions/process.md, seção 3.1.', '')
  if (!b.branches.length) return [...out, `nenhuma branch com definição, pipeline ou histórias em andamento além do ${b.main}`]
  out.push(`EM ANDAMENTO · ${b.branches.length}`)
  for (const x of b.branches) {
    const notes = [x.current ? 'aberta na pasta' : '', x.uncommitted ? 'alterações sem commit' : '', x.unpushed ? 'não enviada' : ''].filter(Boolean).join(', ')
    out.push(`${x.name} (${day(x.date)}${notes ? `; ${notes}` : ''})`)
    for (const i of x.items) out.push(`  ${(i.gone ? 'retirado' : i.stage || '—').padEnd(10)} ${i.item}`)
    const files = [...x.definitions, ...x.delivery].map((f) => f.path)
    if (files.length) out.push(`  ${files.slice(0, all ? undefined : 3).join(', ')}${!all && files.length > 3 ? ` e mais ${files.length - 3}` : ''}`)
  }
  return out
}

// aviso do início da sessão: curto, e em silêncio quando não há nada em andamento nem a resolver
export function inicio(b) {
  if (!b || (!b.warnings.length && !b.branches.length)) return []
  const out = ['BacklogCraft: o que está em andamento nas branches (a pasta aberta mostra só a branch atual).']
  out.push(...b.warnings.slice(0, 8).map((w) => `! ${w.text} → ${w.todo}`))
  if (b.warnings.length > 8) out.push(`! e mais ${b.warnings.length - 8} avisos`)
  for (const x of b.branches.slice(0, 10)) {
    const live = x.items.filter((i) => !i.gone)
    const what = `${live.slice(0, 3).map((i) => `${fit(i.item, 60).trimEnd()} [${i.stage || '—'}]`).join('; ')}${live.length > 3 ? ` e mais ${live.length - 3}` : ''}` || `${x.definitions.length} definições, ${x.delivery.length} épicos e histórias`
    out.push(`- ${x.name}${x.current ? ' (aberta na pasta)' : ''}: ${what}`)
  }
  if (b.branches.length > 10) out.push(`- e mais ${b.branches.length - 10} branches`)
  out.push('Detalhes: node delivery/backlog.mjs branches. Regras: definitions/process.md, seção 3.1.')
  return out
}

const PRIORITIES = ['High', 'Medium', 'Low']
const STAGES = ['In Backlog', 'Ready', 'Refine', 'Define', 'Closed']
const rank = (list, value) => (list.indexOf(value) + 1 || list.length + 1)
const brief = (text) => fit(text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' '), 110).trimEnd()
const files = (root, ...folder) => walk(join(root, ...folder)).filter((f) => !/^readme\.md$/i.test(basename(f)))

// a fila do que vai virar backlog, com os itens de todas as branches, na ordem de trabalho
export function pipeline(p, b, all) {
  const found = b?.usesItems ? b.items : files(p.root, 'roadmap', 'pipeline').map((f) => ({ ...parseItem(readFileSync(f, 'utf8'), slash(relative(p.root, f))), branch: '' }))
  const open = found.filter((i) => all || i.stage !== 'Closed')
  if (!open.length) return [existsSync(join(p.root, 'roadmap', 'backlog-pipeline.md')) ? 'o pipeline está no formato antigo (roadmap/backlog-pipeline.md): leia o arquivo, ou migre com "migrar-controles"' : 'o pipeline está vazio']
  open.sort((x, y) => rank(PRIORITIES, x.priority) - rank(PRIORITIES, y.priority) || rank(STAGES, x.stage) - rank(STAGES, y.stage) || x.item.localeCompare(y.item))
  // o que vem antes fica em cima, seja qual for a prioridade
  const name = (i) => basename(i.path, '.md')
  const ordered = []
  const place = (i, path = []) => {
    if (ordered.includes(i) || path.includes(i)) return
    for (const before of open.filter((x) => i.after.includes(name(x)))) place(before, [...path, i])
    ordered.push(i)
  }
  open.forEach((i) => place(i))
  const count = STAGES.slice(0, 4).reverse().map((s) => `${open.filter((i) => i.stage === s).length} ${s}`).join(' · ')
  return [count, ...ordered.flatMap((i) => [
    `${(i.stage || '—').padEnd(10)} ${(i.priority || '—').padEnd(6)} ${(i.type || '—').padEnd(7)} ${i.item}${i.branch ? `  [${i.branch}]` : ''}`,
    ...(i.missing && i.stage !== 'Closed' ? [`           falta: ${all ? i.missing : brief(i.missing)}`] : []),
  ])]
}

// pendências que não são trabalho no software: um arquivo cada, agrupadas pela seção
export function roadmap(p, all) {
  const found = files(p.root, 'roadmap', 'pending').map((f) => {
    const fm = frontMatter(readFileSync(f, 'utf8'))
    return { path: slash(relative(p.root, f)), item: fm?.title('item') || basename(f, '.md'), section: fm?.title('section') || 'Sem seção', priority: fm?.field('priority') ?? '', body: (fm?.body ?? '').replace(/^\s*\*\*Missing:\*\*\s*/, '').split(/^\*\*Where defined:\*\*/m)[0].trim() }
  })
  if (!found.length) return [existsSync(join(p.root, 'roadmap', 'roadmap.md')) ? 'as pendências estão no formato antigo (roadmap/roadmap.md): leia o arquivo, ou migre com "migrar-controles"' : 'nenhuma pendência no roadmap']
  const first = ['Próximos', 'Pendências do discovery', 'Protótipo', 'Pontos de atenção futuros', 'Ideias para evolução do produto']
  const sections = [...new Set(found.map((i) => i.section))].sort((a, b) => rank(first, a) - rank(first, b) || a.localeCompare(b))
  return sections.flatMap((s) => {
    const list = found.filter((i) => i.section === s).sort((a, b) => rank(PRIORITIES, a.priority) - rank(PRIORITIES, b.priority) || a.item.localeCompare(b.item))
    return ['', `${s} · ${list.length}`, ...list.flatMap((i) => [`${(i.priority || '—').padEnd(6)} ${i.item}  (${i.path})`, ...(all && i.body ? [`       ${i.body}`] : [])])]
  }).slice(1)
}

// épicos na ordem de desenvolvimento, com o status calculado das histórias
export function mapa(p) {
  const epics = p.items.filter((i) => i.isEpic && i.status !== 'removed').sort((a, b) => (a.order || 1e6) - (b.order || 1e6) || a.id.localeCompare(b.id))
  if (!epics.length) return ['não há épicos']
  return ['Ordem | Épico | Status | Componentes | Fonte principal', ...epics.map((e) => {
    const own = [...new Set(storiesOf(p, e.id).flatMap((s) => s.components))]
    const state = epicState(storiesOf(p, e.id))
    return [e.order || '—', `${e.id} ${e.title}`, state === 'sem histórias' ? '—' : state, code(p, { components: own.length ? own : e.components }), e.sources.join('; ') || '—'].join(' | ')
  }), 'O status é calculado das histórias: não é o do épico na ferramenta de gestão.']
}

// onde está cada assunto: cada fluxo com o que ele liga e os épicos que o citam; no fim, o que nenhum fluxo liga
export function assuntos(p) {
  const docs = p.definitions.filter((d) => ['entity', 'flow', 'screen', 'notification'].includes(d.type))
  const byPath = new Map(docs.map((d) => [d.path, d]))
  const epicsOf = (doc) => [...new Set(p.items.filter((i) => i.status !== 'removed' && i.sources.some((s) => p.resolve(s).doc?.path === doc.path)).map((i) => i.epic))].sort()
  const used = new Set()
  const out = []
  for (const flow of docs.filter((d) => d.type === 'flow')) {
    const linked = [...new Set(linkedPaths(p.root, flow))].map((x) => byPath.get(x)).filter((d) => d && d.type !== 'flow')
    for (const d of linked) used.add(d.path)
    out.push(`${flow.stem}${epicsOf(flow).length ? ` · ${epicsOf(flow).join(' ')}` : ''}`)
    for (const [type, label] of [['entity', 'entidades'], ['screen', 'telas'], ['notification', 'notificações']]) {
      const names = linked.filter((d) => d.type === type).map((d) => d.stem)
      if (names.length) out.push(`  ${label}: ${names.join(', ')}`)
    }
  }
  const loose = docs.filter((d) => d.type !== 'flow' && !used.has(d.path))
  if (loose.length) out.push('Sem fluxo que os ligue', ...loose.map((d) => `  ${d.stem}${epicsOf(d).length ? ` · ${epicsOf(d).join(' ')}` : ''}`))
  return out.length ? out : ['não há definições']
}

// o que saiu do produto (archive/) e os mocks em hipótese, descartados ou guardados
export function registros(p) {
  const removed = files(p.root, 'archive').map((f) => {
    const text = readFileSync(f, 'utf8')
    return `${basename(f, '.md')}: ${text.match(/^# (.+)$/m)?.[1].trim() ?? ''}${text.match(/^\*\*Retirada em:\*\*\s*(.+?)\s*$/m) ? ` (${text.match(/^\*\*Retirada em:\*\*\s*(.+?)\s*$/m)[1]})` : ''}`
  })
  const mocks = files(p.root, 'discovery', 'mocks').map((f) => {
    const fm = frontMatter(readFileSync(f, 'utf8'))
    return fm && `${(fm.field('result') || 'testing').padEnd(10)} ${fm.title('mock') || basename(f, '.md')}${fm.field('date') ? ` (${fm.field('date')})` : ''}: ${brief(fm.body.trim())}`
  }).filter(Boolean).sort()
  return [`Retirado do produto · ${removed.length}`, ...removed, '', `Mocks · ${mocks.length}`, ...mocks]
}

// releases de um projeto sem ferramenta: o avanço de cada uma, por épico, e o que contradiz as regras (processo, seção 9)
const RELEASE_STATUSES = ['Unreleased', 'Released', 'Archived']
export function releases(p, name, all) {
  const list = readReleases(p.root, p.config)
  if (!list.length) return ['não há releases em arquivo: com ferramenta de gestão, elas ficam lá (processo de delivery, seção 9)']
  if (name && !list.some((r) => r.name === name)) return [`não há release ${name}; existem: ${list.map((r) => r.name).join(', ')}`]
  const stories = p.items.filter((i) => !i.isEpic && i.status !== 'removed')
  const day = (d) => d.split('-').reverse().join('/')
  const some = (found) => `${found.slice(0, 5).map((s) => s.id).join(', ')}${found.length > 5 ? ` e mais ${found.length - 5}` : ''}`
  const warnings = []
  for (const r of list) {
    if (!r.name) warnings.push(`${r.path} não tem "name"`)
    if (!RELEASE_STATUSES.includes(r.status)) warnings.push(`a release ${r.name} tem o status "${r.status}": use ${RELEASE_STATUSES.join(', ')}`)
    const open = stories.filter((s) => s.fixVersion === r.name && !done(s))
    if (r.status === 'Released' && open.length) warnings.push(`a release ${r.name} já foi publicada e tem história que não está em Done: ${some(open)}. Passe para outra, com o ok do usuário`)
  }
  for (const v of new Set(stories.map((s) => s.fixVersion).filter((v) => v && !list.some((r) => r.name === v)))) {
    warnings.push(`o fix_version "${v}" não tem release: ${some(stories.filter((s) => s.fixVersion === v))}`)
  }
  const out = warnings.length ? [`A RESOLVER · ${warnings.length}`, ...warnings.map((w) => `! ${w}`), ''] : []
  for (const r of list.filter((x) => x.name && (!name || x.name === name))) {
    const own = stories.filter((s) => s.fixVersion === r.name)
    const date = r.releaseDate ? `${r.status === 'Released' ? 'publicada em' : 'previsão'} ${day(r.releaseDate)}` : 'sem data'
    out.push(`${r.name}${r.description ? ` · ${r.description}` : ''} — ${r.status} · ${date} · ${own.filter(done).length} de ${own.length} em Done   ${bar(own)}`)
    if (!name) continue
    // só as histórias desta release: o épico pode ter outras, em releases diferentes
    for (const id of [...new Set(own.map((s) => s.epic))]) {
      const mine = own.filter((s) => s.epic === id)
      const others = stories.filter((s) => s.epic === id && s.fixVersion !== r.name).length
      out.push('', `${id} ${p.items.find((i) => i.id === id)?.title ?? ''} · ${mine.filter(done).length} de ${mine.length}${others ? ` · +${others} fora desta release` : ''}`)
      out.push(...mine.filter((s) => all || !done(s)).map((s) => card(p, s)))
      if (!all && mine.every(done)) out.push('todas em Done; use --tudo')
    }
  }
  const loose = stories.filter((s) => !s.fixVersion).length
  if (loose && !name) out.push('', `${loose} ${loose === 1 ? 'história' : 'histórias'} sem release`)
  return out
}

// quem cita um documento ou uma regra: definições (link ou "Nome.RE01" no texto) e histórias
export function cita(p, text, all) {
  const { doc, rules, how } = p.resolve(text)
  if (!doc) return [`não achei a definição de "${text}"${how === 'ambiguo' ? ': o nome serve a mais de um documento; use o nome do arquivo' : ''}`]
  const ruleNames = rules.map((r) => `${doc.label}.${r}`)
  const defs = p.definitions.filter((d) => d.path !== doc.path && (rules.length
    ? ruleNames.some((n) => new RegExp(`${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\d)`).test(d.body))
    : linkedPaths(p.root, d).includes(doc.path)))
  const items = p.items.filter((i) => i.sources.some((s) => {
    const r = p.resolve(s)
    return r.doc?.path === doc.path && (!rules.length || r.rules.some((x) => rules.includes(x)))
  }))
  return [
    `${doc.stem}${rules.length ? `.${rules.join(' ')}` : ''}${how === 'exato' ? '' : ` (ligado por ${how === 'nome' ? 'nome' : 'aproximação'})`}: ${defs.length} definições, ${items.length} épicos e histórias`,
    ...defs.map((d) => d.path),
    ...items.filter((i) => all || i.status !== 'removed').map((s) => line(p, s)),
  ]
}

// o próximo número livre, contando também o que já foi usado nas outras branches
export function proximoId(p, epic, used = []) {
  const ids = [...p.items.map((i) => i.id), ...used]
  const next = (re) => String(Math.max(0, ...ids.map((id) => Number(id.match(re)?.[1] ?? 0))) + 1).padStart(2, '0')
  return [epic ? `${epic}-H${next(new RegExp(`^${epic}-H(\\d+)`))}` : `E${next(/^E(\d+)/)}`]
}
