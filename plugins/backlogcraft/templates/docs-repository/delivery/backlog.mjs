#!/usr/bin/env node
// Consultas curtas sobre o backlog. Sem argumentos, mostra o uso.

import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readProject } from './lib/reader.mjs'
import * as q from './lib/queries.mjs'
import { migrar } from './lib/migrate.mjs'
import { updateMapStatus } from './lib/mapstatus.mjs'

const args = process.argv.slice(2)
const command = args.shift()
const flag = (name) => args.includes(name) && args.splice(args.indexOf(name), 1).length > 0
const value = (name) => (args.includes(name) ? args.splice(args.indexOf(name), 2)[1] : undefined)
const all = flag('--tudo')
const delivery = resolve(value('--pasta') ?? dirname(fileURLToPath(import.meta.url)))
const filters = { sync: value('--sync'), situacao: value('--situacao'), status: value('--status'), componente: value('--componente') }
const options = { simulate: flag('--simular'), sources: flag('--fontes'), indexes: flag('--indices') }
const target = args.join(' ')

const commands = {
  resumo: (p) => q.print(q.resumo(p, all), all),
  epico: (p) => q.print(q.epico(p, target, all), all),
  historias: (p) => q.print(q.historias(p, filters, all), true), // limita por coluna
  quadro: (p) => q.print(q.quadro(p, target, all), true),
  cita: (p) => q.print(q.cita(p, target, all), all),
  'proximo-id': (p) => q.print(q.proximoId(p, target), all),
  migrar: (p) => migrar(p, options),
  mapa: (p) => console.log(`coluna Status do mapa: ${updateMapStatus(delivery)} épicos atualizados`),
}

if (!commands[command] || (['epico', 'cita'].includes(command) && !target)) {
  console.log('uso: node backlog.mjs resumo | epico <ID> | quadro [épico] | historias [--sync x] [--situacao x] [--status x] [--componente x] | cita <documento ou regra> | proximo-id [épico] | mapa | migrar [--simular] [--fontes] [--indices]   (--tudo mostra o oculto)')
  // sem comando, só mostra o uso: não é erro
  process.exit(command ? 1 : 0)
}
commands[command](readProject(dirname(delivery), { folder: basename(delivery) }))
