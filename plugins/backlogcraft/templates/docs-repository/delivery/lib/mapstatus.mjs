// Coluna Status da visão geral do mapa: calculada dos cabeçalhos das histórias e gravada só pelo script.
// Não é o status do épico na ferramenta de gestão.

import { readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { epicState, readProject } from './reader.mjs'

const cells = (l) => l.slice(1, l.lastIndexOf('|')).split(/(?<!\\)\|/).map((c) => c.trim())

export function updateMapStatus(delivery, config) {
  const p = readProject(dirname(delivery), { folder: basename(delivery), config })
  const file = join(p.root, p.config.deliveryFolder, p.config.mapFile)
  const text = readFileSync(file, 'utf8')
  const nl = text.includes('\r\n') ? '\r\n' : '\n'
  let inside = false
  let column = -1
  let table = false // só a tabela de épicos, que começa em "Ordem"; há outras na seção, como a legenda
  let changed = 0
  const lines = text.split(/\r?\n/).map((l) => {
    if (/^## /.test(l)) inside = /^## Visão geral/.test(l)
    if (!inside || !l.startsWith('|')) { table = false; return l }
    const row = cells(l)
    if (row[0] !== 'Ordem' && !table) return l
    if (row[0] === 'Ordem') {
      table = true
      column = row.indexOf('Status')
      if (column >= 0) return l
      column = 2
      row.splice(column, 0, 'Status')
      return `| ${row.join(' | ')} |`
    }
    const isRule = /^-+$/.test(row[0])
    const added = row.length < 5
    if (added) row.splice(column, 0, isRule ? '---' : '—')
    if (isRule) return `|${row.join('|')}|`
    const id = row[1].match(/^\[?(E\d\d)\b/)?.[1]
    const state = id ? epicState(p.items.filter((i) => !i.isEpic && i.epic === id)) : '—'
    const next = state === 'sem histórias' ? '—' : state
    if (row[column] !== next) changed++
    row[column] = next
    return `| ${row.join(' | ')} |`
  })
  const result = lines.join(nl)
  if (result !== text) writeFileSync(file, result)
  return changed
}
