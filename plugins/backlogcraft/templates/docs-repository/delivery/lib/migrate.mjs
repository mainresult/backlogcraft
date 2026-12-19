// Migração de uso único: do mapa com uma linha por história (BacklogCraft até a 0.13) para o mapa só de épicos.
// Nunca muda o texto de definições e histórias.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { frontMatter, slash, walk } from './reader.mjs'
import { parseCitation } from './citations.mjs'

const cells = (l) => l.slice(1, l.lastIndexOf('|')).split(/(?<!\\)\|/).map((c) => c.trim())
const idOf = (c) => c.match(/^\[?(E\d\d(?:-H\d\d(?:-[A-Z])?)?)\b/)?.[1]
const slug = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\([^)]*\)/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function planMap(p) {
  const file = join(p.root, p.config.deliveryFolder, p.config.mapFile)
  const text = readFileSync(file, 'utf8')
  const nl = text.includes('\r\n') ? '\r\n' : '\n'
  const lines = text.split(/\r?\n/)
  const at = (re, from = 0) => lines.findIndex((l, i) => i >= from && re.test(l))
  const start = at(/^## Histórias/)
  if (start < 0) return { already: true }
  // a seção termina no próximo título de nível 2 ou num "### E.." que não tem tabela (lista só de títulos)
  let end = lines.findIndex((l, i) => {
    if (i <= start) return false
    if (/^## /.test(l)) return true
    if (!/^### \[?E\d\d/.test(l)) return false
    const next = lines.slice(i + 1).findIndex((x) => /^#{2,3} /.test(x))
    return !lines.slice(i + 1, next < 0 ? undefined : i + 1 + next).some((x) => x.startsWith('|'))
  })
  if (end < 0) end = lines.length
  const general = at(/^## Visão geral/)

  const epics = new Map()
  for (const l of lines.slice(general, start).filter((l) => /^\| \d+ \|/.test(l))) {
    const [, name, , comps] = cells(l)
    const id = idOf(name)
    if (id) epics.set(id, { id, codes: comps.split(' ').filter((c) => c !== '—') })
  }
  const rows = []
  for (const l of lines.slice(start, end)) {
    const head = l.match(/^### \[?(E\d\d)(?:\]\([^)]*\))? (.+?)(?: — \S+ ([A-Z][A-Z0-9_]*-\d+))?\s*$/)
    if (head) Object.assign(epics.get(head[1]) ?? {}, { title: head[2], key: head[3] ?? '' })
    if (!/^\| \[?E\d\d-H/.test(l)) continue
    const [id, title, comp, key, sync, tool = ''] = cells(l)
    rows.push({ id: idOf(id), title, codes: comp.split(' ').filter((c) => c !== '—'), key, sync, tool })
  }

  // o mapa novo: sem o parágrafo Situação, sem a contagem e a chave na visão geral, sem a seção Histórias
  const situation = lines.filter((l) => /^\*\*Situação:\*\*/.test(l))
  const head = lines.slice(0, start).filter((l) => !/^\*\*Situação:\*\*/.test(l)).map((l) => {
    if (/^\| Ordem \|/.test(l)) return '| Ordem | Épico | Componentes | Fonte principal |'
    if (/^\|---\|---\|---\|---\|---\|/.test(l)) return '|---|---|---|---|'
    if (/^\| (\d+|—) \|/.test(l)) {
      const [order, name, , comps, source] = cells(l)
      return `| ${order} | ${name.replace(/ \([A-Z][A-Z0-9_]*-\d+\)$/, '')} | ${comps} | ${source} |`
    }
    return l
  })
  const how = '> As histórias não ficam no mapa. Para consultar: `node delivery/backlog.mjs resumo` e `node delivery/backlog.mjs epico E07`.'
  const next = [...head, how, '', ...lines.slice(end)].join(nl)
  return { file, nl, next, situation, epics, rows }
}

function planSources(p) {
  const changes = []
  const review = []
  const approx = new Map()
  for (const item of p.items) {
    const swaps = []
    for (const source of item.sources) {
      if (source.startsWith('§')) continue
      const { doc, how } = p.resolve(source)
      if (how === 'ambiguo') review.push(`${item.id}: "${source}" serve a mais de um documento`)
      if (!doc || how === 'exato') continue
      const { name } = parseCitation(source)
      if (how === 'aproximado') approx.set(`"${name}" -> ${doc.stem}`, (approx.get(`"${name}" -> ${doc.stem}`) ?? 0) + 1)
      swaps.push([source, doc.stem + source.slice(name.length)])
    }
    if (swaps.length) changes.push({ item, swaps })
  }
  for (const [pair, n] of approx) review.push(`${pair} (por aproximação, ${n} citações)`)
  return { changes, review }
}

function rewriteSources({ item, swaps }) {
  const text = readFileSync(item.file, 'utf8')
  const next = text.replace(/^sources:[^\r\n]*(?:\r?\n[ \t]*-[ \t]+[^\r\n]*)*/m, (block) =>
    swaps.reduce((b, [from, to]) => b.replace(
      new RegExp(`(\\[|, *|- +)(["']?)${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=["']?[ \\t]*(?:,|\\]|\\r?$))`, 'm'),
      (_, a, q) => `${a}${q}${to}`), block))
  writeFileSync(item.file, next)
}

// seções "Onde aparece" (entidade) e "Usada em" (tela): do título ou rótulo até o próximo título
function planIndexes(p) {
  return p.definitions.filter((d) => /^(#{1,4} |\*\*)(Onde aparece|Usada em)\b/m.test(d.body))
}
function removeIndexes(doc) {
  const nl = doc.body.includes('\r\n') ? '\r\n' : '\n'
  const out = []
  let level = 0
  for (const l of doc.body.split(/\r?\n/)) {
    const open = l.match(/^(#{1,4}) (Onde aparece|Usada em)\b/) ?? l.match(/^()\*\*(Onde aparece|Usada em)\b/)
    if (open) { level = open[1].length || 9; continue }
    const heading = l.match(/^(#{1,4}) /)
    if (level && ((heading && heading[1].length <= level) || (level === 9 && /^\*\*/.test(l)))) level = 0
    if (!level) out.push(l)
  }
  writeFileSync(doc.file, out.join(nl).replace(/(\r?\n){3,}/g, nl + nl).replace(/\s*$/, nl))
}

export function migrar(p, { simulate, sources, indexes }) {
  const map = planMap(p)
  const byId = new Map(p.items.map((i) => [i.id, i]))
  const diverge = []
  const warn = []
  const create = []
  const names = Object.fromEntries(p.config.components.map((c) => [c.code, c.name]))
  if (!map.already) {
    for (const r of map.rows) {
      const item = byId.get(r.id)
      const planned = r.sync === '—'
      if (!item && planned) { create.push(r); continue }
      if (!item) { diverge.push(`${r.id}: está no mapa como enviável (${r.sync}) e não tem arquivo`); continue }
      if (planned) { diverge.push(`${r.id}: o mapa diz não detalhada e o arquivo existe`); continue }
      for (const [field, onMap, onFile] of [['chave', r.key, item.key], ['sync', r.sync, item.sync], ['situação', r.tool, item.toolStatus]])
        if (onMap !== onFile) diverge.push(`${r.id}: ${field} no mapa "${onMap}", no arquivo "${onFile}"`)
      if (r.title !== item.title) warn.push(`${r.id}: título no mapa "${r.title}", no arquivo "${item.title}"`)
    }
    const onMap = new Set(map.rows.map((r) => r.id))
    for (const i of p.items.filter((i) => !i.isEpic && !onMap.has(i.id))) warn.push(`${i.id}: tem arquivo e não está no mapa`)
    for (const e of map.epics.values()) {
      const item = byId.get(e.id)
      if (!item) create.push({ ...e, epic: true })
      else if (e.key && e.key !== item.key) diverge.push(`${e.id}: chave no mapa "${e.key}", no arquivo "${item.key}"`)
    }
  }
  const src = sources ? planSources(p) : { changes: [], review: [] }
  const idx = indexes ? planIndexes(p) : []

  const epics = create.filter((c) => c.epic)
  console.log(map.already ? 'mapa: já está no formato novo'
    : `mapa: ${map.rows.length} linhas de história conferidas; ${create.length - epics.length} histórias e ${epics.length} épicos planejados a criar; parágrafo Situação para map-history.md`)
  if (sources) console.log(`sources: ${src.changes.length} arquivos reescritos pelo nome do arquivo; ${src.review.length} ligações para revisar`)
  if (indexes) console.log(`índices: tirar "Onde aparece"/"Usada em" de ${idx.length} documentos: ${idx.map((d) => d.stem).join(' ')}`)
  for (const d of diverge) console.log(`divergência: ${d}`)
  for (const w of [...warn, ...src.review.map((r) => `revisar: ${r}`)].slice(0, 30)) console.log(`aviso: ${w}`)
  if (diverge.length) return console.log('parado: acerte as divergências antes de migrar')
  if (simulate) return console.log('simulação: nada foi alterado')

  if (!map.already) {
    const delivery = join(p.root, p.config.deliveryFolder)
    const epicsDir = join(delivery, p.config.epicsFolder)
    const folders = new Map(p.items.map((i) => [i.epic, dirname(i.file)]))
    for (const c of [...epics, ...create.filter((c) => !c.epic)]) {
      const epic = c.id.split('-')[0]
      if (!folders.has(epic)) folders.set(epic, join(epicsDir, `${epic}-${slug(c.title)}`))
      const dir = folders.get(epic)
      mkdirSync(dir, { recursive: true })
      const file = join(dir, c.epic ? `${c.id}-.md` : `${c.id}-${slug(c.title)}.md`)
      if (existsSync(file)) throw new Error(`já existe: ${slash(relative(p.root, file))}`)
      const header = ['---', `id: ${c.id}`, `title: ${JSON.stringify(c.title)}`, `components: [${c.codes.map((k) => names[k] ?? k).join(', ')}]`, 'status: planned', '---', '']
      writeFileSync(file, header.join(map.nl))
    }
    const history = join(delivery, 'map-history.md')
    const body = ['# Histórico do mapa', '', 'O que foi validado e enviado, até a migração. Só consulta.', '', ...map.situation.map((l) => l.replace(/^\*\*Situação:\*\*\s*/, '')), '']
    writeFileSync(history, body.join(map.nl))
    writeFileSync(map.file, map.next)
  }
  for (const c of src.changes) rewriteSources(c)
  for (const d of idx) removeIndexes(d)
  console.log('migração feita')
}
