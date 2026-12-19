// Consultas curtas sobre o backlog e as definições. Só leem.

import { epicState, linkedPaths } from './reader.mjs'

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

export function proximoId(p, epic) {
  if (!epic) {
    const n = Math.max(0, ...p.items.map((i) => Number(i.epic.slice(1))))
    return [`E${String(n + 1).padStart(2, '0')}`]
  }
  const n = Math.max(0, ...storiesOf(p, epic).map((i) => Number(i.id.match(/-H(\d\d)/)?.[1] ?? 0)))
  return [`${epic}-H${String(n + 1).padStart(2, '0')}`]
}
