// Leitor único do repositório de documentação, usado pelo envio e pelas consultas. Só lê.

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { createResolver, stripTypeWord } from './citations.mjs'

export const slash = (p) => p.replace(/\\/g, '/')

export const walk = (dir) => (existsSync(dir)
  ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const path = join(dir, e.name)
      return e.isDirectory() ? walk(path) : e.name.endsWith('.md') ? [path] : []
    })
  : [])

const DEFAULTS = {
  definitionsFolder: 'definitions', deliveryFolder: 'delivery', epicsFolder: 'epics', releasesFolder: 'releases', mapFile: 'map.md',
  keyField: 'key', components: [],
  prefixes: { entity: 'Entity-', flow: 'Flow-', screen: 'Screen-', notification: 'Notification-' },
}

// opções de quem chama valem mais que as do README; a ordem lida do quadro da ferramenta, mais que a configuração
export function loadConfig(root, { folder = DEFAULTS.deliveryFolder, config } = {}) {
  let own = config
  if (!own) {
    const readme = join(root, folder, 'README.md')
    const section = existsSync(readme) ? readFileSync(readme, 'utf8').split(/^## Configuração do script\s*$/m)[1] : ''
    const block = section?.match(/```json\r?\n([\s\S]*?)\r?\n```/)?.[1]
    own = block ? JSON.parse(block) : {}
  }
  const boardFile = join(root, folder, 'board.json')
  const board = existsSync(boardFile) ? JSON.parse(readFileSync(boardFile, 'utf8')) : null
  return {
    ...DEFAULTS, ...own, deliveryFolder: folder,
    ...(board?.columns?.length ? { statuses: board.columns } : {}),
    prefixes: { ...DEFAULTS.prefixes, ...own.prefixes },
  }
}

// tira as aspas do YAML, quando o valor inteiro está entre elas (com ou sem comentário depois)
export function unquote(v) {
  const double = v.match(/^"((?:\\.|[^"\\])*)"(?:[ \t]+#.*)?$/)
  if (double) return double[1].replace(/\\(["\\])/g, '$1')
  const single = v.match(/^'((?:''|[^'])*)'(?:[ \t]+#.*)?$/)
  return single ? single[1].replace(/''/g, "'") : v
}
const uncomment = (v) => v.replace(/(^|[ \t]+)#.*$/, '').trim()

// cabeçalho: valor simples, lista na mesma linha ([a, b]) ou uma por linha, com hífen
export function frontMatter(source) {
  const text = source.replace(/^\uFEFF/, '')
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  if (!m) return null
  const raw = (k) => (m[1].match(new RegExp(`^${k}:[ \\t]*([^\\r\\n]*)`, 'm'))?.[1] ?? '').trim()
  const field = (k) => unquote(uncomment(raw(k)))
  const title = (k) => unquote(raw(k)) // no título, "#" é texto, não comentário
  const list = (k) => {
    const v = raw(k)
    const values = uncomment(v)
      ? (v.startsWith('[') ? v.slice(1, v.lastIndexOf(']')) : uncomment(v)).split(',')
      : [...(m[1].match(new RegExp(`^${k}:[^\\r\\n]*((?:\\r?\\n[ \\t]*-[ \\t]+[^\\r\\n]*)+)`, 'm'))?.[1] ?? '')
        .matchAll(/-[ \t]+([^\r\n]*)/g)].map((x) => uncomment(x[1].trim()))
    return values.map((s) => unquote(s.trim())).filter(Boolean)
  }
  return { field, title, list, body: text.slice(m[0].length) }
}

export function readItems(root, config) {
  const base = join(root, config.deliveryFolder, config.epicsFolder)
  return walk(base).map((file) => {
    const fm = frontMatter(readFileSync(file, 'utf8'))
    if (!fm || !fm.field('id')) return null
    const id = fm.field('id')
    return {
      id, file, path: slash(relative(root, file)), epic: id.split('-')[0], isEpic: !id.includes('-'),
      title: fm.title('title') || id, status: fm.field('status'), sync: fm.field('sync'),
      key: fm.field(config.keyField), toolStatus: fm.field('tool_status'), order: Number(fm.field('order')) || 0,
      fixVersion: fm.field('fix_version'),
      components: fm.list('components'), dependsOn: fm.list('depends_on'), sources: fm.list('sources'),
      body: fm.body,
    }
  }).filter(Boolean).sort((a, b) => a.id.localeCompare(b.id))
}

// releases de um projeto sem ferramenta: um arquivo por versão, só com o cabeçalho
export function readReleases(root, config) {
  return walk(join(root, config.deliveryFolder, config.releasesFolder)).filter((f) => !/^readme\.md$/i.test(basename(f))).map((file) => {
    const fm = frontMatter(readFileSync(file, 'utf8'))
    return {
      path: slash(relative(root, file)), name: fm?.field('name') ?? '', description: fm?.title('description') ?? '',
      startDate: fm?.field('start_date') ?? '', releaseDate: fm?.field('release_date') ?? '', status: fm?.field('status') || 'Unreleased',
    }
  }).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))
}

const titleOf = (text, fallback) => {
  const line = text.split(/\r?\n/).find((l) => /^#\s+\S/.test(l) || /^\*\*[^*]+\*\*\s*$/.test(l))
  return line ? line.replace(/^#\s+/, '').replace(/\*\*/g, '').replace(/\\(.)/g, '$1').trim() : fallback
}

export function readDefinitions(root, config) {
  const base = join(root, config.definitionsFolder)
  return walk(base)
    .filter((file) => basename(file).toLowerCase() !== 'readme.md')
    .map((file) => {
      const text = readFileSync(file, 'utf8')
      const stem = basename(file, '.md')
      const [type, prefix] = Object.entries(config.prefixes).find(([, p]) => stem.startsWith(p)) ?? ['other', '']
      const folders = slash(relative(base, dirname(file))).split('/').filter(Boolean)
      const title = titleOf(text, stem)
      return {
        file, path: slash(relative(root, file)), stem, type, area: folders[1] ?? '',
        fileName: stem.slice(prefix.length).replace(/-/g, ' '),
        title, label: stripTypeWord(title).rest || title, body: text,
      }
    })
}

// caminhos (relativos à raiz) apontados pelos links de um documento
export function linkedPaths(root, doc) {
  return [...doc.body.matchAll(/\]\(\s*<?([^)\s>]+\.md)(?:#[^)\s>]*)?>?\s*\)/g)]
    .filter((m) => !/^[a-z]+:/i.test(m[1]))
    .map((m) => slash(relative(root, resolve(root, dirname(doc.path), decodeURIComponent(m[1])))))
}

export function readProject(rootArg, options) {
  const root = resolve(rootArg)
  const config = loadConfig(root, options)
  const items = readItems(root, config)
  let definitions = null
  let resolver = null
  return {
    root, config, items,
    get definitions() { return definitions ??= readDefinitions(root, config) },
    get resolve() { return resolver ??= createResolver(this.definitions) },
  }
}

// situação do épico, calculada das histórias: nunca é escrita
export function epicState(stories) {
  const live = stories.filter((s) => s.status !== 'removed')
  if (!live.length) return 'sem histórias'
  if (live.every((s) => s.toolStatus.startsWith('Done'))) return 'Done'
  if (live.some((s) => /^(Done|In Progress)/.test(s.toolStatus))) return 'In Progress'
  return live.every((s) => s.status === 'planned') ? 'Planned' : 'Not Started'
}
