// Encontro exato pelo nome do arquivo; senão, por aproximação, avisando o que ficar ambíguo.
// Liga uma citação em texto livre do campo "sources" ("Pedido.RE004", "Fluxo de Pedido §5",
// "Tela de Acesso TA01 a TA05") ao documento de definição correspondente, pelo nome.

const STOP = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'a', 'o', 'em', 'para', 'definicao', 'funcional'])

// Separador depois da palavra de tipo: espaço, dois-pontos ou travessão ("Entidade: Pedido", "Tela — Acesso").
const SEP = '(?:\\s*[—–:-]\\s*|\\s+)'
const TYPE_WORDS = [
  ['entidade|entity', 'entity'],
  ['fluxo|flow', 'flow'],
  ['tela|screen', 'screen'],
  ['e-?mail|notificação|notification', 'notification'],
].map(([words, type]) => [new RegExp(`^(?:${words})${SEP}`, 'i'), type])

const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

// Singular aproximado, para "Obrigação" encontrar "Obrigações".
const stem = (w) => w.replace(/coes$/, 'cao').replace(/([aeiou])s$/, '$1')

export function tokens(name) {
  return plain(name)
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter((w) => w && !STOP.has(w))
    .map(stem)
}

export function stripTypeWord(name) {
  let rest = name.replace(/^definição funcional\s*[—:-]\s*/i, '').trim()
  for (const [re, type] of TYPE_WORDS) {
    if (re.test(rest)) return { type, rest: rest.replace(re, '').replace(/^(de|da|do)\s+/i, '').trim() }
  }
  return { type: null, rest }
}

// "Pedido.RE004 a RE006" -> { name: 'Pedido', rules: ['RE004', 'RE005', 'RE006'] }
export function parseCitation(text) {
  let name = text.trim()
  let rules = []
  const rule = name.match(/^(.*?)\.\s*([A-Z]{2})(\d+)(?:\s*(?:a|-|–)\s*(?:[A-Z]{2})?(\d+))?/)
  if (rule) {
    const [, doc, prefix, from, to] = rule
    name = doc
    const last = to && Number(to) >= Number(from) ? Number(to) : Number(from)
    for (let n = Number(from); n <= last; n++) rules.push(prefix + String(n).padStart(from.length, '0'))
  }
  // Sufixos de localização: "§5", "§7 e §8", "TA01 a TA05", "DF30 e DF31".
  name = name.replace(/\s*§.*$/, '').replace(/\s+[A-Z]{1,3}-?[0-9A-Z]{1,3}(\s+(a|e)\s+[A-Z]{1,3}-?[0-9A-Z]{1,3})*$/, '')
  return { name: name.trim(), rules }
}

export function createResolver(definitions) {
  const index = definitions.map((d) => ({
    doc: d,
    keys: [d.fileName, d.title].map((n) => tokens(stripTypeWord(n).rest).join(' ')).filter(Boolean),
  }))

  const pick = (list, preferred) => {
    if (list.length <= 1) return list[0]?.doc ?? null
    // Nomes iguais em áreas diferentes: vale o tipo preferido e, depois, a área principal.
    const byType = list.filter((i) => i.doc.type === preferred)
    const pool = byType.length ? byType : list
    const main = pool.filter((i) => !i.doc.area)
    return (main.length === 1 ? main[0] : pool.length === 1 ? pool[0] : null)?.doc ?? null
  }

  const files = new Map(definitions.map((d) => [d.stem.toLowerCase(), d]))

  // o prefixo da regra diz de que tipo é o documento: RE/ER são da entidade, RT/SR da tela
  const RULE_TYPE = { RE: 'entity', ER: 'entity', RT: 'screen', SR: 'screen' }

  return function resolve(citation) {
    const { name, rules } = parseCitation(citation)
    const byFile = files.get(name.toLowerCase())
    if (byFile) return { doc: byFile, rules, how: 'exato' }
    const { type, rest } = stripTypeWord(name)
    const wanted = tokens(rest)
    if (!wanted.length) return { doc: null, rules }
    // RE é o prefixo das regras de entidade: "Pedido.RE001" é a entidade, mesmo havendo um fluxo "Pedido".
    const ruleType = RULE_TYPE[rules[0]?.slice(0, 2)]
    const wantedType = type ?? ruleType ?? null
    const scope = wantedType ? index.filter((i) => i.doc.type === wantedType) : index
    const preferred = ruleType ?? (rules.length ? 'entity' : 'screen')

    const exact = scope.filter((i) => i.keys.includes(wanted.join(' ')))
    if (exact.length) {
      const doc = pick(exact, preferred)
      return { doc, rules, how: doc ? (exact.length > 1 ? 'aproximado' : 'nome') : 'ambiguo' }
    }

    // Sem nome igual: aceita o nome parcial só quando um único documento o contém.
    const contains = (a, b) => b.every((w) => a.includes(w))
    const partial = scope.filter((i) => i.keys.some((k) => {
      const key = k.split(' ')
      return contains(key, wanted) || (key.length > 1 && contains(wanted, key))
    }))
    const doc = partial.length === 1 ? partial[0].doc : pick(partial.filter((i) => i.doc.type === preferred), preferred)
    return { doc, rules, how: doc ? 'aproximado' : partial.length ? 'ambiguo' : null }
  }
}
