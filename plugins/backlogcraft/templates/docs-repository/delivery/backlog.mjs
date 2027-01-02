#!/usr/bin/env node
// Consultas curtas sobre o backlog. Sem argumentos, mostra o uso.

import { existsSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readBranches } from './lib/branches.mjs'
import { readProject } from './lib/reader.mjs'
import * as q from './lib/queries.mjs'
import { migrar } from './lib/migrate.mjs'
import { migrarControles } from './lib/migrate-controls.mjs'
import { updateMapStatus } from './lib/mapstatus.mjs'

const args = process.argv.slice(2)
const command = args.shift()
const flag = (name) => args.includes(name) && args.splice(args.indexOf(name), 1).length > 0
const value = (name) => (args.includes(name) ? args.splice(args.indexOf(name), 2)[1] : undefined)
const all = flag('--tudo')
const delivery = resolve(value('--pasta') ?? dirname(fileURLToPath(import.meta.url)))
const filters = { sync: value('--sync'), situacao: value('--situacao'), status: value('--status'), componente: value('--componente') }
const offline = flag('--sem-buscar')
const starting = flag('--inicio')
const options = { simulate: flag('--simular'), sources: flag('--fontes'), indexes: flag('--indices'), dates: flag('--datas'), force: flag('--mesmo-com-branches') }
const target = args.join(' ')

const inBranches = (p) => readBranches(p.root, { config: p.config, fetch: !offline })

const commands = {
  resumo: (p) => q.print(q.resumo(p, all), all),
  epico: (p) => q.print(q.epico(p, target, all), all),
  historias: (p) => q.print(q.historias(p, filters, all), true), // limita por coluna
  quadro: (p) => q.print(q.quadro(p, target, all), true),
  cita: (p) => q.print(q.cita(p, target, all), all),
  roadmap: (p) => q.print(q.roadmap(p, all), true),
  assuntos: (p) => q.print(q.assuntos(p), true),
  registros: (p) => q.print(q.registros(p), true),
  releases: (p) => q.print(q.releases(p, target, all), true),
  // estas três usam a rede: buscam as novidades do repositório remoto, sem mudar a pasta aberta
  branches: async (p) => (starting ? q.print(q.inicio(await inBranches(p)), true) : q.print(q.branches(await inBranches(p), all), all)),
  pipeline: async (p) => q.print(q.pipeline(p, await inBranches(p), all), true),
  'proximo-id': async (p) => {
    const b = await inBranches(p)
    q.print(q.proximoId(p, target, b?.usedIds), all)
    for (const w of b?.warnings.filter((w) => w.code === 'offline') ?? []) console.log(`aviso: ${w.text} O número pode já estar em uso numa branch nova.`)
  },
  migrar: (p) => migrar(p, options),
  'migrar-controles': (p) => migrarControles(p, options),
  // projeto ainda com o arquivo do mapa: refaz a coluna Status; sem ele, mostra o mapa
  mapa: (p) => (existsSync(join(p.root, p.config.deliveryFolder, p.config.mapFile))
    ? console.log(`coluna Status do mapa: ${updateMapStatus(delivery)} épicos atualizados`)
    : q.print(q.mapa(p), true)),
}

if (!commands[command] || (['epico', 'cita'].includes(command) && !target)) {
  console.log('uso: node backlog.mjs resumo | epico <ID> | quadro [épico] | historias [--sync x] [--situacao x] [--status x] [--componente x] | cita <documento ou regra> | pipeline | roadmap | mapa | assuntos | registros | releases [número] | branches [--inicio] | proximo-id [épico] | migrar [--simular] [--fontes] [--indices] | migrar-controles [--simular] [--datas] [--mesmo-com-branches]   (--tudo mostra o oculto; --sem-buscar não usa a internet)')
  // sem comando, só mostra o uso: não é erro
  process.exit(command ? 1 : 0)
}
try {
  await commands[command](readProject(dirname(delivery), { folder: basename(delivery) }))
} catch (error) {
  if (!starting) throw error
  console.log(`BacklogCraft: não foi possível ler as branches (${error.message.split('\n')[0]}). Rode node delivery/backlog.mjs branches.`)
}
