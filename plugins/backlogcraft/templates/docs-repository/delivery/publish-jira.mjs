// Liga a pasta de delivery ao Jira: traz, confere e publica épicos e histórias. Regras: process.md e tool-jira.md.
// Modelo do BacklogCraft: copiado para o projeto na preparação. Tudo o que é do projeto
// vem do bloco ```json da seção "Configuração do script" do README.md desta pasta.
//
//   node publish-jira.mjs acesso                    só lê o Jira: testa as credenciais e o acesso ao projeto
//   node publish-jira.mjs listar                    só lê o Jira: épicos e histórias que existem lá
//   node publish-jira.mjs importar CHAVES --simular mostra o que seria trazido
//   node publish-jira.mjs importar CHAVES           só lê o Jira: traz épicos (com as histórias) ou histórias para os arquivos
//   node publish-jira.mjs conferir [IDs]            só lê o Jira, a pedido: mostra os trechos diferentes dos arquivos
//   node publish-jira.mjs trazer IDs                só lê o Jira: leva para o arquivo a edição feita lá
//   node publish-jira.mjs situacao [IDs]            só lê o Jira: atualiza a situação e avisa o que foi editado lá
//   node publish-jira.mjs panorama [IDs] [--tudo]   só lê o Jira: situação, responsável, estimativa, sprint e prioridade
//   node publish-jira.mjs novidades                 só lê: o que mudou desde a última conferência (cópia e ferramenta)
//   node publish-jira.mjs publicar [IDs] --simular  mostra o que seria feito
//   node publish-jira.mjs publicar [IDs]            cria e atualiza
//   node publish-jira.mjs publicar IDs --somente   só os itens citados: o ID do épico não leva as histórias dele
//   node publish-jira.mjs publicar IDs --em-andamento  também atualiza a história em andamento citada pelo ID
//   node publish-jira.mjs mover "Coluna" IDs        move as histórias citadas para a coluna, atualiza a situação nos arquivos e
//                                                   se ela não tiver responsável, passa para quem roda (dono do token);
//                                                   com responsável, mantém. --assumir troca mesmo com responsável
//   node publish-jira.mjs atribuir "Nome" IDs      muda o responsável das histórias citadas: um nome, "eu" ou "ninguém"
//   node publish-jira.mjs comentar ID arquivo.md    publica o texto do arquivo como comentário na história
//   node publish-jira.mjs comentarios IDs           mostra os comentários das histórias citadas (autor, data e texto), só lendo
// mover, atribuir, comentar e comentarios só agem nas histórias citadas pelo ID completo, nunca num épico inteiro; os três primeiros aceitam --simular.
// Edição feita no Jira (título, texto ou componentes) nunca é apagada em silêncio: o item editado lá
// depois do último envio não é enviado, e o script avisa quem editou. --sobrescrever, com os IDs, envia por cima.
//
// IDs: E08 (o épico e as histórias dele) ou E08-H01-M. Sem IDs, vale para todos.
// CHAVES: as da ferramenta, como PRJ-10. "importar" nunca altera arquivo que já existe.
// Opções: --pasta <dir> (pasta de delivery; padrão: a deste arquivo) e --config <arquivo.json>
// (configuração fora do README, para testes). --site <endereço>, --project <chave> e
// --credentials <variável do e-mail>,<variável do token> valem no lugar da configuração: servem para
// testar o acesso antes de a pasta de delivery existir. --versao <nome> (ou nenhuma) troca, naquele envio,
// a versão de entrega dos itens novos.
// "publicar" envia só o que está validated e new ou pending, e confere tudo antes de criar o primeiro item:
// fica de fora a história sem fonte (sources), com imagem que falta, com componente que não existe no projeto
// ou de um épico que não vai. Nada vai se a definição e as histórias não estiverem no main do repositório
// remoto, ou se a pasta estiver atrás dele. História concluída no Jira nunca é reenviada; em andamento, só com
// --em-andamento e o ID dela. "priority" e "type" do arquivo só valem na criação do item: depois, a
// prioridade é a do Jira. "sent_hash", no cabeçalho, é o resumo do texto enviado: serve para avisar quando o
// arquivo mudou e continua "sync: ok".
// Situação = categoria do status no Jira (To Do, In Progress, Done) e o nome da coluna, gravada no
// campo "tool_status" da história. O status no Jira só muda pelo "mover", a pedido.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync as jaExiste, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, basename, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readBranches } from './lib/branches.mjs'
import { updateMapStatus } from './lib/mapstatus.mjs'
import { frontMatter, linkedPaths, readProject } from './lib/reader.mjs'

// ---------- argumentos e configuração ----------

const args = process.argv.slice(2)
const opcao = (nome) => { const i = args.indexOf(nome); return i >= 0 ? args.splice(i, 2)[1] : null }
const pastaArg = opcao('--pasta')
const configArg = opcao('--config')
const siteArg = opcao('--site')
const projetoArg = opcao('--project')
const credenciaisArg = opcao('--credentials')
const versaoArg = opcao('--versao')
const simular = args.includes('--simular')
const sobrescrever = args.includes('--sobrescrever')
const tudo = args.includes('--tudo')
const emAndamento = args.includes('--em-andamento')
const somente = args.includes('--somente')
const assumir = args.includes('--assumir')
const [comando, ...ids] = args.filter((a) => !a.startsWith('--'))
const coluna = comando === 'mover' ? ids.shift() : null
const pessoa = comando === 'atribuir' ? ids.shift() : null
const arquivoDoComentario = comando === 'comentar' ? ids.splice(1)[0] : null
if (!['acesso', 'listar', 'importar', 'conferir', 'situacao', 'trazer', 'panorama', 'novidades', 'publicar', 'mover', 'atribuir', 'comentar', 'comentarios'].includes(comando)) {
  console.log('uso: node publish-jira.mjs acesso|listar|importar|situacao|conferir|trazer|panorama|novidades|publicar|mover <coluna>|atribuir <nome>|comentar|comentarios [IDs ou chaves] [--simular] [--sobrescrever] [--em-andamento] [--somente] [--tudo] [--assumir] [--versao <nome>] [--pasta <dir>] [--config <arquivo.json>]')
  process.exit(1)
}

const delivery = resolve(pastaArg ?? dirname(fileURLToPath(import.meta.url)))
// Opcional: o arquivamento das decisões de implementação só existe onde o repositório tem esse script
const scriptDecisoes = join(delivery, 'dev-decisions', 'dev-decisions.mjs')
const arquivar = jaExiste(scriptDecisoes) ? (await import(pathToFileURL(scriptDecisoes).href)).arquivar : null

function lerConfig() {
  if (configArg) return JSON.parse(readFileSync(configArg, 'utf8'))
  if (siteArg && projetoArg && ['acesso', 'listar'].includes(comando)) return {}
  const readme = readFileSync(join(delivery, 'README.md'), 'utf8')
  const secao = readme.split(/^## Configuração do script\s*$/m)[1]
  const bloco = secao?.match(/```json\r?\n([\s\S]*?)\r?\n```/)?.[1]
  if (!bloco) throw new Error('README.md sem a seção "Configuração do script" com um bloco ```json')
  return JSON.parse(bloco)
}

const PADRAO = {
  keyField: 'key',
  epicsFolder: 'epics',
  mapFile: 'map.md',
  components: [],
  fixVersion: null,
  pendingCapture: 'send',
  pendingCaptureMarker: 'Captura pendente',
  imageWidth: 600,
  imagesFolder: 'images',
  repositoryUrl: null,
  issueTypes: { epic: 'Epic', story: 'Story' },
  priorityNames: {},
  estimateField: null,
  statuses: null,
  credentials: { email: 'JIRA_EMAIL', token: 'JIRA_API_TOKEN' },
}
const C = { ...PADRAO, ...lerConfig() }
C.issueTypes = { ...PADRAO.issueTypes, ...C.issueTypes }
if (siteArg) C.site = /^https?:/.test(siteArg) ? siteArg : `https://${siteArg}`
if (projetoArg) C.project = projetoArg
if (credenciaisArg) { const [email, token] = credenciaisArg.split(','); C.credentials = { email, token } }
for (const k of ['site', 'project']) if (!C[k]) throw new Error(`configuração sem "${k}"`)
const SITE = C.site.replace(/\/$/, '')
const CHAVE = C.keyField
const PREFIXOS = Object.fromEntries(C.components.map((c) => [c.name, c.prefix ?? '']))
const SIGLAS = C.components.map((c) => c.code).filter(Boolean)
const SUFIXO = SIGLAS.length ? `(?:-(?:${SIGLAS.join('|')}))?` : ''
const ID = `E\\d\\d(?:-H\\d\\d${SUFIXO})?`
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// ---------- arquivos ----------

const andar = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? andar(join(d, e.name)) : e.name.endsWith('.md') ? [join(d, e.name)] : [])

// valor que precisa de aspas para continuar um YAML válido
const comoYaml = (v) => (/^["'[\]{}&*!|>%@`#-]|: | #|:$/.test(v) ? `"${v.replace(/(["\\])/g, '\\$1')}"` : v)

function ler(arquivo) {
  const fm = frontMatter(readFileSync(arquivo, 'utf8'))
  if (!fm) return null
  const { field: campo, title, list: lista } = fm
  return {
    arquivo, id: campo('id'), titulo: title('title'), status: campo('status'), sync: campo('sync'), enviado: campo('synced_at'), ferramenta: campo('tool_status'),
    prioridade: campo('priority'), tipo: campo('type'), duvida: campo('open_questions') === 'true', digital: campo('sent_hash'),
    chave: campo(CHAVE), componentes: lista('components'), depende: lista('depends_on'), fontes: lista('sources'),
    corpo: fm.body,
  }
}

const pastaEpicos = join(delivery, C.epicsFolder)
const lidos = (jaExiste(pastaEpicos) ? andar(pastaEpicos) : []).map((arquivo) => ({ arquivo, item: ler(arquivo) }))
const itens = new Map(lidos.filter((x) => x.item?.id).map((x) => [x.item.id, x.item]))
// arquivo com nome de épico ou história que o script não consegue ler, e ID usado em dois arquivos
const ignorados = lidos.filter((x) => !x.item?.id && /^E\d\d-/.test(basename(x.arquivo))).map((x) => relative(delivery, x.arquivo))
const porId = new Map()
for (const x of lidos.filter((x) => x.item?.id)) porId.set(x.item.id, [...(porId.get(x.item.id) ?? []), x])
const repetidos = [...porId].filter(([, v]) => v.length > 1)

// antes de qualquer comando que usa os arquivos
function conferirArquivos() {
  for (const a of ignorados) console.log(`aviso: ignorado, sem cabeçalho ou sem id: ${a}`)
  if (repetidos.length) {
    const texto = repetidos.map(([id, v]) => `${id} (${v.map((x) => relative(delivery, x.arquivo)).join(' e ')})`).join('; ')
    if (['publicar', 'trazer', 'importar', 'mover', 'atribuir', 'comentar'].includes(comando)) throw new Error(`ID repetido: ${texto}. Acerte os arquivos`)
    console.log(`aviso: ID repetido: ${texto}`)
  }
  if (comando === 'importar') return // recebe chaves da ferramenta, não IDs
  const semItem = ids.filter((id) => ![...itens.keys()].some((i) => i === id || (!somente && i.startsWith(`${id}-`))))
  if (semItem.length) throw new Error(`não há item nos arquivos com o ID ${semItem.join(', ')}`)
}

// resumo do que o envio leva. Link para o arquivo de outro item não conta: pôr o link não é mudar o texto
function digital(item) {
  const corpo = item.corpo.replace(/\r\n/g, '\n').replace(/(?<!!)\[([^\]]+)\]\((?!https?:)[^)]*\.md[^)]*\)/g, '$1').replace(/[ \t]+$/gm, '').trim()
  return createHash('sha256').update(JSON.stringify([item.titulo, corpo, [...item.componentes].sort(), [...item.depende].sort()])).digest('hex').slice(0, 12)
}
function avisarSemMarcar() {
  const mudados = [...itens.values()].filter((i) => noAlvo(i) && i.sync === 'ok' && i.digital && i.digital !== digital(i))
  if (mudados.length) console.log(`aviso: mudou depois do último envio e continua "sync: ok", por isso não vai: ${mudados.map((i) => i.id).join(' ')}. Marque "sync: pending" para enviar`)
}
const ehEpico = (i) => /^E\d\d$/.test(i.id)
const epicoDe = (i) => i.id.split('-')[0]
const noAlvo = (i) => !ids.length || ids.some((id) => i.id === id || (!somente && i.id.startsWith(`${id}-`)))

function gravarCampos(item, campos) {
  let texto = readFileSync(item.arquivo, 'utf8')
  for (const [k, v] of Object.entries(campos)) {
    const nome = k === 'chave' ? CHAVE : k
    // leva junto as linhas de uma lista escrita com hífen
    const re = new RegExp(`^${nome}:[ \\t]*[^\\r\\n]*(?:\\r?\\n[ \\t]*-[ \\t]+[^\\r\\n]*)*`, 'm')
    texto = re.test(texto)
      ? texto.replace(re, () => `${nome}: ${v}`)
      : texto.replace(/^(\uFEFF?---\r?\n[\s\S]*?)(\r?\n)---(\r?\n)/, (_, a, b, c) => `${a}${b}${nome}: ${v}${b}---${c}`) // campo novo no fim do cabeçalho
    if (k === 'chave' || k === 'sync') item[k] = v
    if (k === 'tool_status') item.ferramenta = v
  }
  writeFileSync(item.arquivo, texto)
}

// ---------- Jira ----------

function variavel(nome) {
  if (process.env[nome]) return process.env[nome].trim()
  // no Windows, o editor aberto antes de a variável existir não a enxerga: lê a do usuário
  const v = process.platform === 'win32'
    ? execFileSync('powershell.exe', ['-NoProfile', '-Command', `[Environment]::GetEnvironmentVariable('${nome}','User')`]).toString().trim()
    : ''
  if (!v) throw new Error(`variável ${nome} não definida`)
  return v
}
let auth
const autorizacao = () => (auth ??= 'Basic ' + Buffer.from(`${variavel(C.credentials.email)}:${variavel(C.credentials.token)}`).toString('base64'))

// o Jira limita chamadas seguidas: espera o tempo pedido e repete
async function chamar(url, opcoes) {
  for (let tentativa = 1; ; tentativa++) {
    const r = await fetch(url, opcoes)
    if (r.status === 401) throw new Error(`o Jira recusou o acesso de ${C.credentials.email}: o token pode ter vencido ou ser de outra conta. Rode "acesso" e veja a seção Acesso de tool-jira.md.`)
    if (r.status !== 429 || tentativa === 4) return r
    await new Promise((ok) => setTimeout(ok, 1000 * Number(r.headers.get('retry-after') || 5 * tentativa)))
  }
}

let horaDoJira // da última resposta: o relógio do Jira, não o deste computador
async function jira(metodo, rota, corpo, extra = {}) {
  const form = corpo instanceof FormData
  const r = await chamar(`${SITE}/rest/api/3${rota}`, {
    method: metodo,
    headers: { Authorization: autorizacao(), Accept: 'application/json', ...(corpo && !form ? { 'Content-Type': 'application/json' } : {}), ...extra },
    body: form ? corpo : corpo && JSON.stringify(corpo),
  })
  horaDoJira = r.headers.get('date')
  const texto = await r.text()
  if (!r.ok) throw Object.assign(new Error(`${metodo} ${rota}: ${r.status} ${texto.slice(0, 300)}`), { status: r.status, corpo: texto })
  return texto ? JSON.parse(texto) : null
}

// identificador de mídia de um anexo: vem no redirecionamento do download
async function midia(anexoId) {
  const r = await chamar(`${SITE}/rest/api/3/attachment/content/${anexoId}`, { headers: { Authorization: autorizacao() }, redirect: 'manual' })
  const id = r.headers.get('location')?.match(/\/file\/([0-9a-f-]{36})/)?.[1]
  if (!id) throw new Error(`sem identificador de mídia para o anexo ${anexoId} (status ${r.status})`)
  return id
}

// nome de anexo que serve de nome de arquivo e de link
const nomeSeguro = (nome) => basename(nome.replace(/\\/g, '/')).replace(/[^\p{L}\p{N}._-]+/gu, '-').replace(/^[.-]+/, '') || 'arquivo'

const nosDeMidia = (doc) => (doc?.content ?? []).filter((n) => n.type === 'mediaSingle')
const tipoImagem = (nome) => ({ jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' })[nome.split('.').pop().toLowerCase()] ?? 'image/png'

// um nó mediaSingle por imagem do texto, mantendo o tamanho que a imagem já tem no Jira.
// Nunca usar figcaption: o editor do Jira abre vazio. A legenda é o parágrafo em itálico do texto.
async function imagens(item, issue, enviar) {
  const caminhos = [...item.corpo.matchAll(/^!\[[^\]]*\]\(([^)]+)\)/gm)].map((m) => m[1])
  const atuais = nosDeMidia(issue?.fields.description)
  const nos = new Map()
  const faltam = []
  for (const [n, rel] of caminhos.entries()) {
    const local = join(dirname(item.arquivo), rel)
    const dados = readFileSync(local)
    // o Jira pode renomear o anexo, acrescentando " (identificador)" antes da extensão
    const semSufixo = (nome) => nome.replace(/ \([0-9a-f-]{36}\)(?=\.[^.]+$)/, '')
    let anexo = issue?.fields.attachment.filter((a) => nomeSeguro(semSufixo(a.filename)) === nomeSeguro(basename(local)) && a.size === dados.length).at(-1)
    if (!anexo && enviar) {
      const form = new FormData()
      form.append('file', new Blob([dados], { type: tipoImagem(local) }), basename(local))
      anexo = (await jira('POST', `/issue/${item.chave}/attachments`, form, { 'X-Atlassian-Token': 'no-check' }))[0]
    }
    if (!anexo) faltam.push(basename(local))
    const id = anexo ? await midia(anexo.id) : `sem-anexo:${basename(local)}`
    const antigo = atuais.find((no) => no.content[0].attrs.id === id) ?? (atuais.length === caminhos.length ? atuais[n] : null)
    nos.set(rel, {
      type: 'mediaSingle',
      attrs: antigo?.attrs ?? { layout: 'center', width: C.imageWidth, widthType: 'pixel' },
      content: [{ type: 'media', attrs: { type: 'file', id, collection: '' } }],
    })
  }
  return { nos, faltam }
}

// ---------- citações de arquivos do repositório (tela, mock, entidade) ----------

// com "repositoryUrl" na configuração, o link relativo vai para a ferramenta como endereço completo
const REPOSITORIO = C.repositoryUrl?.replace(/\/+$/, '')
let raiz
function raizDoRepositorio() {
  if (raiz) return raiz
  for (let d = delivery; d !== dirname(d); d = dirname(d)) if (jaExiste(join(d, '.git'))) return (raiz = d)
  return (raiz = dirname(delivery))
}
const codificar = (c) => encodeURI(c).replace(/\(/g, '%28').replace(/\)/g, '%29')

function comEnderecos(item) {
  if (!REPOSITORIO) return item.corpo
  return item.corpo.replace(/(?<!!)\[((?:\\.|[^\]\\])+)\]\((?![a-z][a-z+.-]*:|#)([^)#]+)(#[^)]*)?\)/gi, (todo, rotulo, caminho, ancora = '') => {
    if (chaveDe(rotulo)) return todo // citação de outro item: vira link para ele na ferramenta
    const alvo = resolve(dirname(item.arquivo), decodeURI(caminho))
    const daRaiz = relative(raizDoRepositorio(), alvo).replace(/\\/g, '/')
    if (daRaiz.startsWith('..') || !jaExiste(alvo)) return todo
    return `[${rotulo}](${REPOSITORIO}/${codificar(daRaiz)}${ancora})`
  })
}
// o caminho de volta, para o que é trazido da ferramenta para um arquivo que já existe
function semEnderecos(item, linha) {
  if (!REPOSITORIO) return linha
  return linha.replace(new RegExp(`\\]\\(${esc(REPOSITORIO)}/([^)#]+)(#[^)]*)?\\)`, 'g'), (todo, caminho, ancora = '') =>
    `](${codificar(relative(dirname(item.arquivo), join(raizDoRepositorio(), decodeURI(caminho))).replace(/\\/g, '/'))}${ancora})`)
}
// item enviado sem os endereços é comparado sem eles, para não parecer editado na ferramenta
const corpoComoFoi = (item, descricao) => (REPOSITORIO && JSON.stringify(descricao ?? '').includes(`${REPOSITORIO}/`) ? comEnderecos(item) : item.corpo)

// ---------- Markdown → ADF ----------

const chaveDe = (id) => itens.get(id)?.chave
const sufixoDe = (id) => id.match(new RegExp(`-(?:${SIGLAS.join('|') || '$^'})$`))?.[0] ?? ''
// depends_on que não aponta para nenhum arquivo; sem a sigla, vale a história do mesmo componente
const dependenciasPerdidas = (i) => i.depende.filter((d) => !itens.has(d) && !itens.has(`${d}${sufixoDe(i.id)}`))
const texto = (t, marks = []) => (marks.length ? { type: 'text', text: t, marks } : { type: 'text', text: t })
const linkIssue = (id, marks) => texto(chaveDe(id), [...marks, { type: 'link', attrs: { href: `${SITE}/browse/${chaveDe(id)}` } }])
const PADRAO_INLINE = new RegExp(String.raw`\x60([^\x60]+)\x60|\[((?:\\.|[^\]\\])+)\]\(([^)]+)\)|\*\*((?:\\.|[^*\\]|\*(?:\\.|[^*\\])+\*)+|.+?)\*\*|\*((?:\\.|[^*\s\\])(?:(?:\\.|[^*\\])*(?:\\.|[^*\s\\]))?)\*|\\([\\\x60*_[\]()#|~>.!-])|(?<![\w/-])(${ID})(?![\w-])`)

function inline(s, marks = []) {
  const nos = []
  let resto = s
  let solto = ''
  const soltar = () => { if (solto) nos.push(texto(solto, marks)); solto = '' }
  for (let m; (m = resto.match(PADRAO_INLINE)); resto = resto.slice(m.index + m[0].length)) {
    solto += resto.slice(0, m.index)
    const [todo, codigo, rotulo, url, forte, enfase, escape, id] = m
    if (escape) solto += escape
    else if (id && !chaveDe(id)) solto += todo
    else {
      soltar()
      if (codigo) nos.push(texto(codigo, [{ type: 'code' }]))
      else if (url && /^https?:/.test(url)) nos.push(...inline(rotulo, [...marks, { type: 'link', attrs: { href: url } }]))
      else if (url) nos.push(...(chaveDe(rotulo) ? [linkIssue(rotulo, marks)] : inline(rotulo, marks)))
      else if (forte) nos.push(...inline(forte, [...marks, { type: 'strong' }]))
      else if (enfase) nos.push(...inline(enfase, [...marks, { type: 'em' }]))
      else nos.push(linkIssue(id, marks))
    }
  }
  solto += resto
  soltar()
  return nos
}

const paragrafo = (linhas) => ({
  type: 'paragraph',
  content: linhas.flatMap((l, n) => (n ? [{ type: 'hardBreak' }] : []).concat(inline(l.trim()))),
})

const ITEM = /^( *)([-*]|\d+\.) +(.*)$/

function lista(linhas, i) {
  const [, recuo, marca] = linhas[i].match(ITEM)
  const ordenada = /\d/.test(marca)
  const content = []
  while (i < linhas.length) {
    const m = linhas[i].match(ITEM)
    if (!m || m[1].length < recuo.length) break
    if (m[1].length > recuo.length) {
      const [sub, fim] = lista(linhas, i)
      content.at(-1).content.push(sub)
      i = fim
    } else if (/\d/.test(m[2]) !== ordenada) break
    else {
      content.push({ type: 'listItem', content: [paragrafo([m[3]])] })
      i++
    }
  }
  return [{ type: ordenada ? 'orderedList' : 'bulletList', content }, i]
}

function adf(corpo, nos) {
  const L = corpo.replace(/\r\n/g, '\n').split('\n')
  const content = []
  const especial = /^(#{1,6} |\||---$|```|!\[|> | *([-*]|\d+\.) )/
  for (let i = 0; i < L.length;) {
    const l = L[i]
    let m
    if (!l.trim()) i++
    else if (l === '---') { content.push({ type: 'rule' }); i++ }
    else if ((m = l.match(/^(#{1,6}) (.*)/))) { content.push({ type: 'heading', attrs: { level: m[1].length }, content: inline(m[2]) }); i++ }
    else if ((m = l.match(/^!\[[^\]]*\]\(([^)]+)\)/))) { content.push(nos.get(m[1])); i++ }
    else if (/^```[\w-]*$/.test(l) && L.indexOf('```', i + 1) > 0) {
      const fim = L.indexOf('```', i + 1)
      const codigo = L.slice(i + 1, fim).join('\n')
      content.push({ type: 'codeBlock', attrs: l.length > 3 ? { language: l.slice(3) } : {}, content: codigo ? [{ type: 'text', text: codigo }] : [] })
      i = fim + 1
    } else if (l.startsWith('|')) {
      const linhas = []
      for (; i < L.length && L[i].startsWith('|'); i++) linhas.push(L[i].trim().slice(1, -1).split(/(?<!\\)\|/).map((c) => c.trim()))
      const dados = linhas.filter((r) => !r.every((c) => /^:?-+:?$/.test(c)))
      content.push({ type: 'table', content: dados.map((r, k) => ({ type: 'tableRow', content: r.map((c) => ({ type: k ? 'tableCell' : 'tableHeader', content: [paragrafo([c])] })) })) })
    } else if (ITEM.test(l)) {
      const [no, fim] = lista(L, i)
      content.push(no)
      i = fim
    } else if (l.startsWith('> ')) {
      const linhas = []
      for (; i < L.length && L[i].startsWith('>'); i++) linhas.push(L[i].replace(/^> ?/, ''))
      content.push({ type: 'blockquote', content: linhas.join('\n').split(/\n\s*\n/).map((p) => paragrafo(p.split('\n'))) })
    } else {
      const linhas = [l]
      for (i++; i < L.length && L[i].trim() && !especial.test(L[i]); i++) linhas.push(L[i])
      content.push(paragrafo(linhas))
    }
  }
  return { type: 'doc', version: 1, content }
}

// forma comparável: sem identificadores internos, com textos vizinhos iguais juntos
function canonico(no) {
  if (no.type === 'media') return `media(${no.attrs.id})`
  if (no.type === 'text') return `${no.text}${(no.marks ?? []).map((m) => `{${m.type}${m.attrs?.href ? ` ${m.attrs.href}` : ''}}`).sort().join('')}`
  const filhos = []
  for (const f of no.content ?? []) {
    if (f.type === 'paragraph' && !f.content?.length) continue // linha em branco do editor
    const anterior = filhos.at(-1)
    if (f.type === 'text' && anterior?.type === 'text' && canonico({ ...anterior, text: '' }) === canonico({ ...f, text: '' })) anterior.text += f.text
    else filhos.push(f.type === 'text' ? { ...f } : f)
  }
  return `<${no.type}${no.attrs?.level ?? ''}>${filhos.map(canonico).join('\n')}</${no.type}>`
}

// ---------- ADF → Markdown (importação) ----------

const itemDaChave = (chave) => [...itens.values()].find((i) => i.chave === chave)
const escapar = (t) => t.replace(/([\\`*[\]])/g, '\\$1')
const urlSegura = (u) => u.replace(/\s/g, '%20').replace(/\(/g, '%28').replace(/\)/g, '%29')
const dataDe = (ms) => new Date(Number(ms)).toLocaleDateString('pt-BR', { timeZone: 'UTC' })

// texto dos nós que não são texto puro, mas têm algo a dizer
function textoDoNo(no) {
  const a = no.attrs ?? {}
  return { mention: a.text, emoji: a.text ?? a.shortName, status: a.text, date: a.timestamp && dataDe(a.timestamp), inlineCard: a.url, blockCard: a.url, embedCard: a.url }[no.type]
}
const plano = (no) => (no.text ?? textoDoNo(no) ?? (no.content ?? []).map(plano).join(''))
const semEspacos = (t) => t.replace(/\s+/g, '')

// nós seguidos com a mesma marca ficam dentro de um só par de sinais; espaço nas pontas fica fora
function comMarcas(nos, marcas = ['link', 'strong', 'em', 'code']) {
  const [marca, ...resto] = marcas
  if (!marca) return nos.map((n) => escapar(n.text)).join('')
  const valor = (n) => { const m = n.marks?.find((x) => x.type === marca); return m ? m.attrs?.href ?? true : null }
  let saida = ''
  for (let i = 0; i < nos.length;) {
    const v = valor(nos[i])
    let f = i + 1
    while (f < nos.length && valor(nos[f]) === v) f++
    const grupo = nos.slice(i, f)
    i = f
    const cru = grupo.map((n) => n.text).join('')
    if (v === null || !cru.trim()) { saida += comMarcas(grupo, resto); continue }
    if (marca === 'code') { saida += cru.includes('`') ? escapar(cru) : `\`${cru}\``; continue }
    const issue = marca === 'link' && v === `${SITE}/browse/${cru}` && itemDaChave(cru)
    if (issue) { saida += issue.id; continue }
    const [, antes, meio, depois] = comMarcas(grupo, resto).match(/^(\s*)([\s\S]*?)(\s*)$/)
    const sinal = marca === 'strong' ? '**' : '*'
    saida += antes + (marca === 'link' ? `[${meio}](${urlSegura(String(v))})` : sinal + meio + sinal) + depois
  }
  return saida
}

// linhas de um bloco de texto: hardBreak separa
function linhasDe(nos = []) {
  const linhas = [[]]
  for (const n of nos) {
    if (n.type === 'hardBreak') { linhas.push([]); continue }
    const url = n.type === 'inlineCard' ? n.attrs?.url : null
    const t = n.text ?? textoDoNo(n) ?? plano(n)
    const marks = url ? [{ type: 'link', attrs: { href: url } }] : n.marks
    t.split('\n').forEach((parte, k) => {
      if (k) linhas.push([])
      if (parte) linhas.at(-1).push({ type: 'text', text: parte, marks })
    })
  }
  return linhas.map((l) => comMarcas(l).trim())
}

// começo de linha que o Markdown leria como título, lista, citação, tabela ou separador
const protegerInicio = (l) => l.replace(/^(#{1,6} |>|\||-(?= |-)|!(?=\\\[))/, '\\$1').replace(/^(\d+)\. /, '$1\\. ')

function listaMd(no, recuo) {
  const linhas = []
  const ordenada = no.type === 'orderedList'
  ;(no.content ?? []).forEach((li, n) => {
    // lista direto dentro de lista (checklist com subitens)
    if (/List$/.test(li.type)) { linhas.push(...listaMd(li, `${recuo}  `)); return }
    const marca = ordenada ? `${n + 1}.` : '-'
    const filhos = li.content ?? []
    const direto = li.type === 'taskItem' || li.type === 'decisionItem'
    const proprio = direto ? linhasDe(filhos) : filhos.filter((f) => !/List$/.test(f.type))
      .map((f) => (f.type === 'paragraph' ? linhasDe(f.content).filter(Boolean).join(' ') : escapar(plano(f))))
    const caixa = li.type === 'taskItem' ? `\\[${li.attrs?.state === 'DONE' ? 'x' : ' '}\\] ` : ''
    linhas.push(`${recuo}${marca} ${caixa}${proprio.filter(Boolean).join(' ')}`)
    if (!direto) for (const s of filhos.filter((f) => /List$/.test(f.type))) linhas.push(...listaMd(s, recuo + ' '.repeat(marca.length + 1)))
  })
  return linhas
}

const celulaMd = (celula) => (celula.content ?? []).map((b) =>
  (/List$/.test(b.type) ? listaMd(b, '').map((l) => l.trim().replace(/^(-|\d+\.) /, '')).join('; ') : linhasDe(b.content).filter(Boolean).join(' ')))
  .join(' ').replace(/\|/g, '\\|')

// midias: identificador de mídia → { rel, nome, imagem }
function blocoMd(no, midias) {
  const filhos = () => (no.content ?? []).map((f) => blocoMd(f, midias)).filter(Boolean).join('\n\n')
  switch (no.type) {
    case 'paragraph': return linhasDe(no.content).filter(Boolean).map(protegerInicio).join('\n')
    case 'heading': return `${'#'.repeat(no.attrs?.level ?? 1)} ${linhasDe(no.content).filter(Boolean).join(' ')}`
    case 'rule': return '---'
    case 'bulletList': case 'orderedList': case 'taskList': case 'decisionList': return listaMd(no, '').join('\n')
    case 'codeBlock': return `\`\`\`${no.attrs?.language ?? ''}\n${plano(no)}\n\`\`\``
    case 'blockquote': case 'panel': return filhos().split('\n').map((l) => `> ${l}`.trimEnd()).join('\n')
    case 'expand': case 'nestedExpand': return [no.attrs?.title && `**${escapar(no.attrs.title.trim())}**`, filhos()].filter(Boolean).join('\n\n')
    case 'table': {
      const linhas = (no.content ?? []).map((r) => `| ${(r.content ?? []).map(celulaMd).join(' | ')} |`)
      linhas.splice(1, 0, `|${' --- |'.repeat(no.content?.[0]?.content?.length ?? 1)}`)
      return linhas.join('\n')
    }
    case 'media': {
      if (no.attrs?.url) return `[${escapar(no.attrs.alt || 'Imagem')}](${urlSegura(no.attrs.url)})`
      const m = midias.get(no.attrs?.id)
      if (!m) return '*(arquivo da ferramenta que não foi encontrado)*'
      return m.imagem ? `![${(no.attrs.alt || m.nome).replace(/[[\]\\]/g, '')}](${m.rel})` : `*(anexo na ferramenta: ${escapar(m.nome)})*`
    }
    case 'caption': return `*${linhasDe(no.content).join(' ')}*`
    case 'blockCard': case 'embedCard': return `[${escapar(no.attrs?.url ?? '')}](${urlSegura(no.attrs?.url ?? '')})`
    default: return no.content ? filhos() : escapar(plano(no) ?? '')
  }
}
const markdown = (doc, midias = new Map()) => `${(doc?.content ?? []).map((n) => blocoMd(n, midias)).filter(Boolean).join('\n\n')}\n`

// ---------- comandos ----------

const buscar = (chave) => jira('GET', `/issue/${chave}?fields=summary,description,components,attachment,issuelinks,status`)

// categoria do status no Jira: new = To Do, indeterminate = In Progress, done = Done
const CATEGORIAS = { new: 'To Do', indeterminate: 'In Progress', done: 'Done' }

// o Jira traduz o nome de algumas colunas conforme o idioma da conta (Doing, Sendo feito): pede sempre em inglês,
// para o arquivo não mudar conforme quem roda. Nome criado pela equipe vem como ela escreveu
let nomesDaSituacao
async function nomeDaSituacao(status) {
  nomesDaSituacao ??= jira('GET', '/status', undefined, { 'Accept-Language': 'en-US', 'X-Force-Accept-Language': 'true' })
    .then((lista) => new Map(lista.map((s) => [s.id, s.name])), () => new Map())
  return (await nomesDaSituacao).get(status.id) ?? status.name
}

// "statuses", na configuração, lista os status do quadro; o significado de cada um está no README. Quando uma
// leitura traz um status fora da lista, a conferência avisa em uma linha, sem chamada a mais ao Jira. Sem a lista, não avisa
const statusVistos = new Set()
async function anotarStatus(status) {
  if (C.statuses && status) statusVistos.add(await nomeDaSituacao(status))
}
function avisoDeStatus() {
  if (!C.statuses) return null
  const novos = [...statusVistos].filter((nome) => !C.statuses.includes(nome))
  return novos.length ? `Status fora da lista do quadro: ${novos.join(', ')}. Pergunte ao usuário o que significa e registre na seção "Quadro do Jira" do README da pasta de delivery e em "statuses", na configuração.` : null
}

async function gravarSituacao(item, issue) {
  if (ehEpico(item)) return
  const s = issue.fields.status
  if (!s) return
  const valor = `${CATEGORIAS[s.statusCategory?.key] ?? s.statusCategory?.name ?? '?'} (${await nomeDaSituacao(s)})`
  const chegouEmDone = valor.startsWith('Done') && !item.ferramenta?.startsWith('Done')
  if (valor !== item.ferramenta) gravarCampos(item, { tool_status: valor })
  // Opcional: se o repositório tem dev-decisions/dev-decisions.mjs, a história em Done leva para o archive as decisões e
  // dúvidas dela já tratadas pelo PO. A revertida "na própria história" só vai quando Done vem depois da correção (chegada a Done)
  if (arquivar && valor.startsWith('Done')) for (const r of arquivar({ ids: [item.id], corrigida: chegouEmDone })) console.log(`${item.id}: decisões tratadas arquivadas (${r})`)
}

// compara o texto do arquivo com o da ferramenta
async function comparar(item, issue) {
  const { nos, faltam } = await imagens(item, issue, false)
  const a = canonico(adf(corpoComoFoi(item, issue.fields.description), nos)).split('\n')
  const b = canonico(issue.fields.description ?? { type: 'doc', content: [] }).split('\n')
  const n = a.findIndex((l, k) => l !== b[k])
  return { igual: n < 0 && a.length === b.length, linha: n < 0 ? a.length : n, a, b, nos, faltam }
}

// ---------- divergência: o que mudou no Jira depois do último envio ----------

// data e hora com fuso, para a edição feita no mesmo dia do envio ser percebida
function carimbo() {
  const d = horaDoJira ? new Date(horaDoJira) : new Date()
  const fuso = -d.getTimezoneOffset()
  const par = (n) => String(Math.trunc(Math.abs(n))).padStart(2, '0')
  return `${d.toLocaleString('sv-SE').replace(' ', 'T')}${fuso < 0 ? '-' : '+'}${par(fuso / 60)}:${par(fuso % 60)}`
}

// envio antigo, com a data sem hora: na dúvida, conta a mudança do mesmo dia, e a comparação do texto decide
const semHora = (item) => /^\d{4}-\d\d-\d\d$/.test(item.enviado)
function depoisDoEnvio(item, quando) {
  const d = new Date(quando.replace(/([+-]\d\d)(\d\d)$/, '$1:$2'))
  return semHora(item) ? d.toLocaleDateString('sv-SE') >= item.enviado : d - new Date(item.enviado) > 5000 // folga do registro
}

// só os campos que o envio sobrescreve
const CAMPOS_DO_ENVIO = { description: 'descrição', summary: 'título', components: 'componentes' }
const campoDo = (i) => CAMPOS_DO_ENVIO[i.fieldId] ?? CAMPOS_DO_ENVIO[{ Component: 'components' }[i.field] ?? i.field]

// itens já conferidos sem edição: enquanto não mudarem no Jira, o histórico não é lido de novo.
// Fica na pasta do git, só neste computador; sem git, tudo é lido sempre
let conferidos
function lerConferidos() {
  if (conferidos) return conferidos
  conferidos = { arquivo: null, itens: {}, mudou: false }
  try {
    const git = execFileSync('git', ['-C', delivery, 'rev-parse', '--absolute-git-dir'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    conferidos.arquivo = join(git, 'backlogcraft-conferidos.json')
    conferidos.itens = JSON.parse(readFileSync(conferidos.arquivo, 'utf8'))
  } catch { /* sem git, ou primeira vez */ }
  return conferidos
}
function gravarConferidos() {
  if (conferidos?.mudou && conferidos.arquivo) writeFileSync(conferidos.arquivo, JSON.stringify(conferidos.itens))
}

// quem mexeu nesses campos depois do último envio. Lê só o histórico, não o texto
async function edicaoNoJira(item, atualizado) {
  if (!item.enviado) return null
  atualizado ??= (await jira('GET', `/issue/${item.chave}?fields=updated`)).fields.updated
  if (!depoisDoEnvio(item, atualizado)) return null
  const marca = `${item.enviado}|${atualizado}`
  if (lerConferidos().itens[item.chave] === marca) return null
  const campos = new Set()
  const quem = new Set()
  let ultima
  for (let inicio = 0; ;) {
    const r = await jira('GET', `/issue/${item.chave}/changelog?maxResults=100&startAt=${inicio}`)
    for (const h of r.values) {
      const mexidos = h.items.map(campoDo).filter(Boolean)
      if (!mexidos.length || !depoisDoEnvio(item, h.created)) continue
      mexidos.forEach((c) => campos.add(c))
      quem.add(h.author?.displayName ?? 'alguém')
      ultima = new Date(h.created.replace(/([+-]\d\d)(\d\d)$/, '$1:$2')).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
    }
    inicio += r.values.length
    if (r.isLast || !r.values.length) break
  }
  if (!campos.size) { conferidos.itens[item.chave] = marca; conferidos.mudou = true }
  return campos.size ? `${[...campos].join(', ')}, por ${[...quem].join(' e ')}, em ${ultima}` : null
}

const nomesDe = (issue) => (issue.fields.components ?? []).map((c) => c.name)
const mesmos = (a, b) => [...a].sort().join('|') === [...b].sort().join('|')

// edição que ainda faz diferença: a que foi desfeita no Jira, ou já está no arquivo, não conta
async function divergencia(item, atualizado) {
  const edicao = await edicaoNoJira(item, atualizado)
  if (!edicao) return null
  const issue = await buscar(item.chave)
  const mesmaCapa = issue.fields.summary === resumo(item) && mesmos(nomesDe(issue), item.componentes)
  if (mesmaCapa && (await comparar(item, issue)).igual) return null
  // só o arquivo mudou: o Jira continua igual ao último envio, e a mudança do dia era o próprio envio
  const enviada = mesmaCapa && semHora(item) && item.sync !== 'ok' ? ultimaEnviada(item) : null
  if (enviada && (await comparar({ ...item, corpo: enviada }, issue)).igual) return null
  return edicao
}

// comparação linha a linha (maior sequência em comum): "=" fica, "-" sai, "+" entra
function diferencas(a, b) {
  const T = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1])
  const ops = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) ops.push({ op: '=', i: i++, j: j++ })
    else if (i < a.length && (j >= b.length || T[i + 1][j] >= T[i][j + 1])) ops.push({ op: '-', i: i++ })
    else ops.push({ op: '+', j: j++ })
  }
  return ops
}

const cheias = (t) => t.replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim())

// o arquivo e o Jira no mesmo Markdown, para comparar só o conteúdo
async function doisLados(item, issue, midiasNovas = new Map()) {
  const { nos } = await imagens(item, issue, false)
  const midias = new Map([...nos].map(([rel, no]) => [no.content[0].attrs.id, { rel, nome: basename(rel), imagem: true }]))
  for (const [id, m] of midiasNovas) if (!midias.has(id)) midias.set(id, m)
  return { arquivo: markdown(adf(corpoComoFoi(item, issue.fields.description), nos), midias), jira: markdown(issue.fields.description, midias), midias }
}

// texto da última versão enviada, pelo histórico do git: diz de que lado veio cada mudança
function ultimaEnviada(item) {
  const git = (...a) => execFileSync('git', ['-C', dirname(item.arquivo), ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 })
  try {
    for (const c of git('log', '--format=%H', '-n', '30', '--', basename(item.arquivo)).split('\n').filter(Boolean)) {
      const t = git('show', `${c}:./${basename(item.arquivo)}`)
      const m = t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
      if (m && /^sync:[ \t]*ok\b/m.test(m[1]) && m[1].match(/^synced_at:[ \t]*(\S*)/m)?.[1] === item.enviado) return t.slice(m[0].length)
    }
  } catch { /* sem git ou sem histórico: compara os dois lados direto */ }
  return null
}

// só os trechos que mudaram, com o título da seção em que estão
function mostrarTrechos(de, para) {
  const a = cheias(de)
  const b = cheias(para)
  let secao = ''
  let dita = null
  for (const o of diferencas(a, b)) {
    const l = o.op === '+' ? b[o.j] : a[o.i]
    if (o.op === '=') { if (/^#{1,6} /.test(l)) secao = l.replace(/^#+ /, ''); continue }
    if (dita !== secao) console.log(`    [${secao || 'início'}]`)
    dita = secao
    console.log(`    ${o.op} ${l.length > 400 ? `${l.slice(0, 400)}…` : l}`)
  }
}

// muitos itens de uma vez: 100 por busca. O que a busca não traz é consultado um a um
async function buscarEmLote(lista, campos, emLote = true) {
  const achados = new Map()
  for (let n = 0; n < lista.length; n += 100) {
    const lote = lista.slice(n, n + 100)
    if (emLote) {
      try {
        for (const i of await procurar(`key in (${lote.map((x) => x.chave).join(',')})`, campos)) achados.set(i.key, i)
      } catch (erro) {
        if (erro.status !== 400) throw erro // uma chave apagada no Jira derruba a busca do lote inteiro
      }
    }
    for (const item of lote.filter((x) => !achados.has(x.chave))) {
      try {
        achados.set(item.chave, await jira('GET', `/issue/${item.chave}?fields=${campos}`))
      } catch (erro) {
        if (erro.status !== 404) throw erro
        console.log(`não existe no Jira: ${item.id} ${item.chave}`)
      }
    }
  }
  return achados
}

// situação das histórias e aviso do que foi editado no Jira. Sem IDs, só mostra o que mudou
// ordem das colunas do quadro da equipe, lida no Jira e guardada em board.json para as consultas
async function lerQuadro() {
  const agil = async (rota) => {
    const r = await chamar(`${SITE}/rest/agile/1.0${rota}`, { headers: { Authorization: autorizacao(), Accept: 'application/json' } })
    if (!r.ok) throw new Error(`o Jira respondeu ${r.status} ao ler o quadro`)
    return r.json()
  }
  try {
    const quadros = (await agil(`/board?projectKeyOrId=${C.project}`)).values ?? []
    const quadro = quadros.find((q) => q.id === C.boardId) ?? quadros[0]
    if (!quadro) return
    const colunas = []
    for (const coluna of (await agil(`/board/${quadro.id}/configuration`)).columnConfig.columns)
      for (const s of coluna.statuses) colunas.push((await jira('GET', `/status/${s.id}`)).name)
    const arquivo = join(delivery, 'board.json')
    const texto = `${JSON.stringify({ board: quadro.name, columns: colunas }, null, 2)}\n`
    if (!jaExiste(arquivo) || readFileSync(arquivo, 'utf8').replace(/\r\n/g, '\n') !== texto) {
      writeFileSync(arquivo, texto)
      console.log(`ordem das colunas do quadro atualizada: ${colunas.join(', ')}`)
    }
  } catch (erro) {
    console.log(`aviso: a ordem das colunas não foi conferida no Jira: ${erro.message}`)
  }
}

async function situacao() {
  if (!ids.length) await lerQuadro()
  let n = 0
  const editados = []
  const lista = [...itens.values()].filter((i) => i.chave && noAlvo(i))
  // com IDs, um a um: antecede uma alteração, e a busca pode atrasar alguns segundos
  const achados = await buscarEmLote(lista, ids.length ? 'status,updated,assignee' : 'status,updated', !ids.length)
  const eu = ids.length ? (await jira('GET', '/myself')).accountId : null
  const com = (a) => (!a ? 'sem responsável' : a.accountId === eu ? `com você (${a.displayName})` : `com ${a.displayName}`)
  for (const item of lista) {
    const issue = achados.get(item.chave)
    if (!issue) continue
    if (!ehEpico(item)) {
      const antes = item.ferramenta
      await gravarSituacao(item, issue)
      await anotarStatus(issue.fields.status)
      if (ids.length || antes !== item.ferramenta) console.log(`${item.id} ${item.chave}: ${item.ferramenta}${antes && antes !== item.ferramenta ? ` (era ${antes})` : ''}${ids.length ? `, ${com(issue.fields.assignee)}` : ''}`)
      n++
    }
    const edicao = await divergencia(item, issue.fields.updated)
    if (edicao) editados.push(`${item.id} ${item.chave}: ${edicao}${item.sync === 'ok' ? '' : '; o arquivo também mudou'}`)
  }
  console.log(`${n} histórias com a situação atualizada`)
  avisarSemMarcar()
  if (avisoDeStatus()) console.log(`\n${avisoDeStatus()}`)
  if (editados.length) console.log(`\neditados no Jira depois do último envio (${editados.length}); veja os trechos com "conferir <ID>":\n${editados.map((e) => `  ${e}`).join('\n')}`)
}

// sprint e estimativa têm identificador próprio em cada Jira
async function camposDoPanorama() {
  const todos = await jira('GET', '/field')
  const tipo = (c) => c.schema?.custom ?? ''
  const sprint = todos.find((c) => tipo(c).endsWith(':gh-sprint'))?.id
  const estimativas = C.estimateField
    ? todos.filter((c) => c.id === C.estimateField || c.name === C.estimateField).map((c) => c.id)
    : todos.filter((c) => tipo(c).endsWith(':jsw-story-points') || /^story points$/i.test(c.name)).map((c) => c.id)
  return { sprint, estimativas }
}

// acompanhamento, lido na hora: nada é gravado nos arquivos
async function panorama() {
  const lista = [...itens.values()].filter((i) => i.chave && !ehEpico(i) && noAlvo(i)).sort((a, b) => a.id.localeCompare(b.id))
  if (!lista.length) return console.log('nenhuma história com chave para mostrar')
  const { sprint, estimativas } = await camposDoPanorama()
  const achados = await buscarEmLote(lista, ['status', 'assignee', 'priority', 'fixVersions', sprint, ...estimativas].filter(Boolean).join(','))
  const porVersao = new Map() // conta também as concluídas, que não são listadas
  const versoesDe = (f) => (f.fixVersions ?? []).map((v) => v.name)
  const temVersao = [...achados.values()].some((i) => versoesDe(i.fields).length)
  const celula = (v) => String(v ?? '—').replace(/\|/g, '/')
  const concluidas = new Map()
  const linhas = []
  for (const item of lista) {
    const f = achados.get(item.chave)?.fields
    if (!f) continue
    await anotarStatus(f.status)
    for (const nome of versoesDe(f)) {
      const v = porVersao.get(nome) ?? { total: 0, feitas: 0 }
      v.total++
      if (f.status?.statusCategory?.key === 'done') v.feitas++
      porVersao.set(nome, v)
    }
    if (f.status?.statusCategory?.key === 'done' && !tudo && !ids.includes(item.id)) {
      concluidas.set(epicoDe(item), (concluidas.get(epicoDe(item)) ?? 0) + 1)
      continue
    }
    const sprints = sprint ? f[sprint] ?? [] : []
    const atual = sprints.find((s) => s.state === 'active') ?? sprints.find((s) => s.state === 'future')
    linhas.push([
      item.id, item.chave, item.titulo, f.status?.name, f.assignee?.displayName,
      ...(estimativas.length ? [estimativas.map((c) => f[c]).find((v) => v != null)] : []),
      ...(sprint ? [atual?.name] : []),
      f.priority?.name,
      ...(temVersao ? [versoesDe(f).join(', ') || null] : []),
    ])
  }
  if (linhas.length) {
    const titulos = ['ID', 'Chave', 'Título', 'Situação', 'Responsável', ...(estimativas.length ? ['Estimativa'] : []), ...(sprint ? ['Sprint'] : []), 'Prioridade', ...(temVersao ? ['Versão'] : [])]
    console.log([titulos, titulos.map(() => '---'), ...linhas].map((l) => `| ${l.map(celula).join(' | ')} |`).join('\n'))
  } else console.log('nenhuma história em aberto')
  if (concluidas.size) console.log(`\nconcluídas, não listadas (use --tudo): ${[...concluidas].map(([e, n]) => `${e}: ${n}`).join(', ')}`)
  if (avisoDeStatus()) console.log(`\n${avisoDeStatus()}`)
  if (porVersao.size) console.log(`por versão: ${[...porVersao].map(([nome, v]) => `${nome}: ${v.feitas} de ${v.total} concluídas`).join('; ')}`)
}

// ---------- novidades: o que mudou desde a última conferência. Só lê ----------

const MAX_HISTORICOS = 50
const MAX_MS = 30000

// a cópia da documentação está atrás do remoto? Sem git, sem remoto ou sem rede, nada a dizer
function documentacaoAtrasada() {
  const git = (...a) => execFileSync('git', ['-C', delivery, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 20000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }).trim()
  try { git('fetch', '--quiet') } catch { return null }
  const atras = (de, ate) => { try { return Number(git('rev-list', '--count', `${de}..${ate}`)) } catch { return 0 } }
  const linhas = []
  const n = atras('HEAD', '@{upstream}')
  if (n) linhas.push(`a branch atual está ${n} commit(s) atrás do remoto`)
  let principal = ''
  try { principal = git('symbolic-ref', '--short', 'refs/remotes/origin/HEAD') } catch { /* remoto sem branch principal registrada */ }
  if (principal) {
    const m = atras(principal.replace(/^origin\//, ''), principal)
    if (m && git('branch', '--show-current') !== principal.replace(/^origin\//, '')) linhas.push(`a ${principal.replace(/^origin\//, '')} local está ${m} commit(s) atrás do remoto`)
  }
  return linhas
}

function estadoDasNovidades() {
  let arquivo = null
  try {
    arquivo = join(execFileSync('git', ['-C', delivery, 'rev-parse', '--absolute-git-dir'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(), 'backlogcraft-novidades.json')
  } catch { /* sem git: toda conferência é a primeira */ }
  let salvo = {}
  try { salvo = JSON.parse(readFileSync(arquivo, 'utf8')) } catch { /* primeira vez */ }
  return { arquivo, desde: null, em: 0, pendentes: {}, editados: [], situacoes: {}, ...salvo }
}

// comentários de outras pessoas depois da última conferência
async function comentariosNovos(chave, campo, desde, eu) {
  let lista = campo?.comments ?? []
  if ((campo?.total ?? 0) > lista.length) lista = (await jira('GET', `/issue/${chave}/comment?orderBy=-created&maxResults=100`)).comments
  return lista.filter((c) => new Date(c.created.replace(/([+-]\d\d)(\d\d)$/, '$1:$2')) > new Date(desde) && c.author?.accountId !== eu).length
}

const categoriaDe = (valor) => (valor || 'To Do').split(' (')[0]

async function conferirFerramenta(estado) {
  const inicio = Date.now()
  const primeira = !estado.desde
  const comChave = [...itens.values()].filter((i) => i.chave)
  const porChave = new Map(comChave.map((i) => [i.chave, i]))
  const eu = (await jira('GET', '/myself')).accountId
  const desde = carimbo()
  const campos = primeira ? 'status,updated,assignee' : 'status,updated,assignee,comment'

  let mudados
  if (primeira) mudados = [...(await buscarEmLote(comChave, campos)).entries()].map(([chave, i]) => [chave, i.fields])
  else {
    // tempo decorrido pelo relógio deste computador, contado pelo Jira a partir de agora: não depende de fuso
    const minutos = Math.ceil((Date.now() - estado.em) / 60000) + 2
    const tipos = [C.issueTypes.epic, C.issueTypes.story, C.issueTypes.bug].filter(Boolean).map((x) => `"${x}"`).join(', ')
    const achados = await procurar(`project = "${C.project}" AND issuetype in (${tipos}) AND updated >= -${minutos}m ORDER BY updated DESC`, campos)
    mudados = achados.filter((i) => porChave.has(i.key)).map((i) => [i.key, i.fields])
  }

  const contagem = {}
  let comentarios = 0
  let semComentarios = 0
  const fila = { ...estado.pendentes }
  for (const [chave, f] of mudados) {
    const item = porChave.get(chave)
    if (!ehEpico(item) && f.status) {
      await anotarStatus(f.status)
      const agora = CATEGORIAS[f.status.statusCategory?.key] ?? '?'
      if (agora !== (estado.situacoes[chave] ?? categoriaDe(item.ferramenta))) contagem[agora] = (contagem[agora] ?? 0) + 1
      estado.situacoes[chave] = agora
    }
    if (!primeira) {
      if (Date.now() - inicio < MAX_MS) comentarios += await comentariosNovos(chave, f.comment, estado.desde, eu)
      else semComentarios++
    }
    if (item.enviado && depoisDoEnvio(item, f.updated)) fila[chave] = { u: f.updated, quem: f.assignee?.displayName ?? null }
  }

  // primeiro as edições ainda sem decisão, depois o que mudou por último
  const semDecisao = new Map(estado.editados.map((x) => [x.chave, x]))
  for (const [chave, x] of semDecisao) fila[chave] ??= { u: x.u, quem: x.quem }
  const ordem = Object.keys(fila).sort((a, b) => semDecisao.has(b) - semDecisao.has(a) || fila[b].u.localeCompare(fila[a].u))
  const editados = []
  const pendentes = {}
  let historicos = 0
  for (const chave of ordem) {
    const item = porChave.get(chave)
    const { u, quem } = fila[chave]
    if (!item || !item.enviado || !depoisDoEnvio(item, u)) continue
    const jaConferido = lerConferidos().itens[chave] === `${item.enviado}|${u}`
    if (!jaConferido && (historicos >= MAX_HISTORICOS || Date.now() - inicio >= MAX_MS)) {
      pendentes[chave] = fila[chave]
      const antes = semDecisao.get(chave)
      if (antes) editados.push(antes)
      continue
    }
    if (!jaConferido) historicos++
    try {
      const edicao = await divergencia(item, u)
      if (edicao) editados.push({ chave, id: item.id, edicao, quem, u })
    } catch (erro) {
      if (erro.status !== 404) throw erro // item apagado no Jira sai da fila
    }
  }

  Object.assign(estado, { desde, em: inicio, pendentes, editados })
  return { contagem, comentarios, semComentarios, editados, faltam: Object.keys(pendentes).length }
}

async function novidades() {
  const linhas = []
  const atraso = documentacaoAtrasada()
  if (atraso?.length) linhas.push(`Documentação: ${atraso.join('; ')}. Atualize antes de alterar.`)
  const estado = estadoDasNovidades()
  try {
    const r = await conferirFerramenta(estado)
    if (r.editados.length) {
      linhas.push(`Editados no Jira depois do último envio (${r.editados.length}); veja os trechos com "conferir <ID>":`)
      for (const x of r.editados.slice(0, 10)) linhas.push(`  ${x.id} ${x.chave}: ${x.edicao}; ${x.quem ? `está com ${x.quem}` : 'sem responsável'}`)
      if (r.editados.length > 10) linhas.push(`  … e mais ${r.editados.length - 10}`)
    }
    const nomes = { 'In Progress': 'em andamento', Done: 'concluídas', 'To Do': 'para a fazer' }
    const mudou = Object.entries(r.contagem).map(([c, n]) => `${n} ${nomes[c] ?? c}`)
    if (mudou.length) linhas.push(`Situação desde a última conferência: ${mudou.join(', ')}.`)
    if (avisoDeStatus()) linhas.push(avisoDeStatus())
    if (r.comentarios) linhas.push(`Comentários novos: ${r.comentarios}.`)
    if (r.semComentarios) linhas.push(`Comentários não contados em ${r.semComentarios} itens, por limite de tempo.`)
    if (r.faltam) linhas.push(`Faltam conferir ${r.faltam} itens alterados; ficam para a próxima conferência.`)
    if (estado.arquivo) writeFileSync(estado.arquivo, JSON.stringify(estado))
  } catch (erro) {
    linhas.push(`A ferramenta não foi conferida: ${erro.message}`)
  }
  console.log(linhas.length ? linhas.join('\n') : 'Conferência do backlog: nada mudou.')
}

// compara o conteúdo e mostra só os trechos diferentes
async function conferir() {
  let iguais = 0
  let formatacao = 0
  let diferentes = 0
  for (const item of itens.values()) {
    if (!item.chave || !noAlvo(item)) continue
    const issue = await buscar(item.chave)
    await gravarSituacao(item, issue)
    const { igual, faltam } = await comparar(item, issue)
    const titulo = issue.fields.summary !== resumo(item)
    const componentes = !mesmos(nomesDe(issue), item.componentes)
    if (igual && !titulo && !componentes) { iguais++; continue }
    const lados = igual ? null : await doisLados(item, issue)
    const texto = lados && cheias(lados.arquivo).join('\n') !== cheias(lados.jira).join('\n')
    if (!texto && !titulo && !componentes && !faltam.length) { formatacao++; continue }
    diferentes++
    const edicao = await divergencia(item)
    console.log(`${item.id} ${item.chave} ${item.titulo} [${item.ferramenta || 'épico'}]`)
    console.log(`  ${edicao ? `editado no Jira: ${edicao}` : 'sem edição no Jira depois do último envio'}${item.sync === 'ok' ? '' : `; o arquivo mudou (${item.sync})`}`)
    if (titulo) console.log(`  título: arquivo "${resumo(item)}"; Jira "${issue.fields.summary}"`)
    if (componentes) console.log(`  componentes: arquivo [${item.componentes.join(', ')}]; Jira [${nomesDe(issue).join(', ')}]`)
    if (faltam.length) console.log(`  imagens do arquivo que não estão no Jira: ${faltam.join(', ')}`)
    if (!texto) continue
    const enviada = item.sync === 'ok' ? null : ultimaEnviada(item)
    if (enviada) {
      const { arquivo: base } = await doisLados({ ...item, corpo: enviada }, issue)
      console.log('  mudou no Jira (- antes, + agora):')
      mostrarTrechos(base, lados.jira)
      console.log('  mudou no arquivo (- antes, + agora):')
      mostrarTrechos(base, lados.arquivo)
    } else {
      console.log('  texto (- arquivo, + Jira):')
      mostrarTrechos(lados.arquivo, lados.jira)
    }
  }
  console.log(`${iguais} iguais, ${formatacao} só com diferença de formatação, ${diferentes} diferentes`)
}

// leva para o arquivo a edição feita no Jira, trocando só as linhas que mudaram lá
async function trazer() {
  if (!ids.length) throw new Error('diga quais itens trazer, pelos IDs')
  let n = 0
  for (const item of [...itens.values()].filter((i) => i.chave && noAlvo(i))) {
    const edicao = await divergencia(item)
    if (!edicao) { if (ids.includes(item.id)) console.log(`${item.id} ${item.chave}: nada a trazer`); continue }
    if (item.sync !== 'ok') { console.log(`não trazido: ${item.id} ${item.chave}: o arquivo também mudou. Junte os dois textos no arquivo e envie com --sobrescrever`); continue }
    const issue = await buscar(item.chave)
    const semConfig = nomesDe(issue).filter((c) => C.components.length && !C.components.some((x) => x.name === c))
    if (semConfig.length) { console.log(`não trazido: ${item.id} ${item.chave}: componente fora da configuração: ${semConfig.join(', ')}`); continue }

    const { nos } = await imagens(item, issue, false)
    const conhecidas = new Set([...nos.values()].map((no) => no.content[0].attrs.id))
    const novas = await baixarMidias(issue, item.id, dirname(item.arquivo), conhecidas)
    const { arquivo, jira: noJira } = await doisLados(item, issue, novas)
    const L = item.corpo.replace(/\r\n/g, '\n').split('\n')
    const posicoes = L.flatMap((l, k) => (l.trim() ? [k] : []))
    const A = cheias(arquivo)
    if (A.length !== posicoes.length) { console.log(`não trazido: ${item.id} ${item.chave}: o arquivo tem um formato que não dá para casar linha a linha. Aplique à mão os trechos de "conferir"`); continue }
    const J = noJira.replace(/\r\n/g, '\n').split('\n')
    const posJ = J.flatMap((l, k) => (l.trim() ? [k] : []))

    // a citação com link para o arquivo de outro item volta como link na linha que veio do Jira
    const links = new Map([...item.corpo.matchAll(/\[([^\]]+)\]\(((?!https?:)[^)]+\.md[^)]*)\)/g)].map((m) => [m[1], m[0]]))
    const comLinks = (l) => l.replace(new RegExp(`(?<![\\w/\\[-])${ID}(?![\\w\\]-])`, 'g'), (id) => links.get(id) ?? id)
    const saida = []
    const linhaEmBranco = () => { if (saida.length && saida.at(-1).trim()) saida.push('') }
    const ops = diferencas(A, posJ.map((k) => J[k]))
    for (const o of ops) {
      if (o.op === '-') continue
      const brancoNoJira = posJ[o.j] > 0 && !J[posJ[o.j] - 1].trim()
      if (o.op === '=') {
        const de = o.i ? posicoes[o.i - 1] + 1 : 0
        if (saida.length && saida.at(-1) === '') while (saida.at(-1) === '') saida.pop()
        if (posicoes[o.i] > de) saida.push(...L.slice(de, posicoes[o.i]))
        else if (brancoNoJira) linhaEmBranco()
        saida.push(L[posicoes[o.i]])
      } else {
        if (brancoNoJira) linhaEmBranco()
        saida.push(comLinks(semEnderecos(item, J[posJ[o.j]])))
      }
    }
    const crlf = readFileSync(item.arquivo, 'utf8').includes('\r\n')
    const corpo = `${saida.join('\n').replace(/^\n*/, '\n')}\n`
    const cabecalho = readFileSync(item.arquivo, 'utf8').slice(0, -item.corpo.length)
    writeFileSync(item.arquivo, cabecalho + (crlf ? corpo.replace(/\n/g, '\r\n') : corpo))
    item.corpo = corpo

    const avisos = []
    if (issue.fields.summary !== resumo({ ...item, componentes: nomesDe(issue) })) {
      const prefixo = (ehEpico(item) ? '' : PREFIXOS[nomesDe(issue)[0]] ?? '').trim()
      const s = issue.fields.summary
      item.titulo = (prefixo && s.startsWith(prefixo) ? s.slice(prefixo.length) : s).replace(/[\r\n]+/g, ' ').trim()
      gravarCampos(item, { title: comoYaml(item.titulo) })
      avisos.push('o título mudou')
    }
    if (!mesmos(nomesDe(issue), item.componentes)) {
      item.componentes = nomesDe(issue)
      gravarCampos(item, { components: `[${item.componentes.join(', ')}]` })
      avisos.push('os componentes mudaram')
    }
    gravarCampos(item, { sync: 'ok', synced_at: carimbo(), sent_hash: digital(item) })
    if (!(await comparar(item, issue)).igual) avisos.push('há diferença de formatação')
    console.log(`trazido ${item.id} ${item.chave} (${edicao})${avisos.length ? ` | ${avisos.join('; ')}` : ''}`)
    n++
  }
  console.log(`fim: ${n} trazidos. Nada foi alterado no Jira.`)
}

// ---------- acesso e importação: só leem o Jira ----------

async function procurar(jql, campos) {
  const todos = []
  for (let token; ;) {
    const r = await jira('GET', `/search/jql?maxResults=100&fields=${campos}&jql=${encodeURIComponent(jql)}${token ? `&nextPageToken=${encodeURIComponent(token)}` : ''}`)
    todos.push(...r.issues)
    if (!r.nextPageToken || r.isLast) return todos
    token = r.nextPageToken
  }
}

// nomes (nunca valores) das variáveis que parecem ser de acesso ao Jira
function variaveisParecidas() {
  const nomes = new Set(Object.keys(process.env))
  if (process.platform === 'win32')
    execFileSync('powershell.exe', ['-NoProfile', '-Command', "[Environment]::GetEnvironmentVariables('User').Keys"]).toString().split(/\r?\n/).forEach((n) => nomes.add(n.trim()))
  return [...nomes].filter((n) => /JIRA|ATLASSIAN/i.test(n)).sort()
}

async function acesso() {
  const { email, token } = C.credentials
  const sair = (codigo, mensagem) => { console.log(`acesso: ${codigo}\n${mensagem}`); if (codigo !== 'ok') process.exitCode = 1 }
  const faltam = [email, token].filter((n) => { try { variavel(n); return false } catch { return true } })
  if (faltam.length) {
    const outras = variaveisParecidas().filter((n) => n !== email && n !== token)
    return sair('sem-variaveis', `Não definidas: ${faltam.join(', ')}.${outras.length ? ` Existem com nome parecido: ${outras.join(', ')}.` : ''}`)
  }
  const pedir = (rota) => fetch(`${SITE}/rest/api/3${rota}`, { headers: { Authorization: autorizacao(), Accept: 'application/json' } })
  let eu
  try { eu = await pedir('/myself') } catch { return sair('sem-conexao', `${SITE} não respondeu. Confira o endereço e a internet.`) }
  if (eu.status === 401 || eu.status === 403) return sair('recusado', `${SITE} recusou ${email} e ${token}: token vencido, de outra conta, ou criado com escopos limitados.`)
  if (!eu.ok) return sair('sem-conexao', `${SITE} respondeu ${eu.status}. Confira o endereço.`)
  const conta = await eu.json()
  const r = await pedir(`/project/${encodeURIComponent(C.project)}`)
  if (!r.ok) return sair('sem-projeto', `A conta ${conta.displayName} entra em ${SITE}, mas não vê o projeto ${C.project} (resposta ${r.status}): a conta não tem acesso ou a chave do projeto está errada.`)
  const p = await r.json()
  sair('ok', `Conta: ${conta.displayName}. Projeto: ${p.name} (${C.project}). Variáveis: ${email}, ${token}.\nComponentes: ${(p.components ?? []).map((c) => c.name).join(', ') || 'nenhum'}.\nTipos de item: ${(p.issueTypes ?? []).map((t) => t.name).join(', ')}.`)
}

const ehTipoEpico = (issue) => issue.fields.issuetype.name === C.issueTypes.epic
const ehTipoHistoria = (issue) => issue.fields.issuetype.name === C.issueTypes.story
// bug conta como história só quando já tem arquivo: os outros são da equipe
const ehHistoria = (issue) => ehTipoHistoria(issue) || (issue.fields.issuetype.name === C.issueTypes.bug && Boolean(itemDaChave(issue.key)))

async function listar() {
  const tipos = [C.issueTypes.epic, C.issueTypes.story, C.issueTypes.bug].filter(Boolean).map((t) => `"${t}"`).join(', ')
  const achados = await procurar(`project = "${C.project}" AND issuetype in (${tipos}) ORDER BY created ASC`, 'summary,issuetype,parent,status')
  const historias = achados.filter(ehHistoria)
  const epicos = achados.filter(ehTipoEpico)
  const local = (chave) => (itemDaChave(chave) ? ` [${itemDaChave(chave).id}]` : '')
  const situacoes = (lista) => Object.entries(CATEGORIAS)
    .map(([k, nome]) => [nome, lista.filter((h) => h.fields.status.statusCategory?.key === k).length])
    .filter(([, n]) => n).map(([nome, n]) => `${n} ${nome}`).join(', ')
  for (const e of epicos) {
    const dele = historias.filter((h) => h.fields.parent?.key === e.key)
    const faltam = dele.filter((h) => !itemDaChave(h.key)).length
    console.log(`${e.key}${local(e.key)} ${e.fields.summary} | ${dele.length} histórias${dele.length ? ` (${situacoes(dele)}); ${faltam} fora dos arquivos` : ''}`)
  }
  const soltas = historias.filter((h) => !epicos.some((e) => e.key === h.fields.parent?.key))
  if (soltas.length) console.log(`\nHistórias sem épico (${soltas.length}; ${situacoes(soltas)}):\n${soltas.slice(0, 30).map((h) => `${h.key}${local(h.key)} ${h.fields.summary}`).join('\n')}${soltas.length > 30 ? '\n…' : ''}`)
  console.log(`\n${epicos.length} épicos e ${historias.length} histórias na ferramenta`)
}

const apelido = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').replace(/^(.{1,50})(?:-.*)?$/, '$1').slice(0, 50) || 'item'
const dois = (n) => { if (n > 99) throw new Error('passou de 99 identificadores: divida a importação com o responsável'); return String(n).padStart(2, '0') }

// baixa as imagens citadas no texto para a pasta de imagens e devolve o que o conversor precisa
async function baixarMidias(issue, id, pasta, conhecidas = new Set()) {
  const citadas = new Set()
  const andarDoc = (no) => { if (no?.type === 'media' && no.attrs?.id) citadas.add(no.attrs.id); (no?.content ?? []).forEach(andarDoc) }
  andarDoc(issue.fields.description)
  const midias = new Map()
  for (const anexo of citadas.size ? issue.fields.attachment ?? [] : []) {
    let idMidia
    try { idMidia = await midia(anexo.id) } catch { continue }
    if (!citadas.has(idMidia) || conhecidas.has(idMidia)) continue
    const imagem = /^image\//.test(anexo.mimeType ?? '')
    let nome = nomeSeguro(anexo.filename)
    if (imagem) {
      const r = await chamar(`${SITE}/rest/api/3/attachment/content/${anexo.id}`, { headers: { Authorization: autorizacao() } })
      if (!r.ok) throw new Error(`${issue.key}: a imagem ${anexo.filename} não pôde ser baixada (${r.status})`)
      const dados = Buffer.from(await r.arrayBuffer())
      const ocupado = (n) => jaExiste(join(pasta, C.imagesFolder, n)) && !readFileSync(join(pasta, C.imagesFolder, n)).equals(dados)
      if (ocupado(nome)) nome = `${anexo.id}-${nome}`
      mkdirSync(join(pasta, C.imagesFolder), { recursive: true })
      writeFileSync(join(pasta, C.imagesFolder, nome), dados)
    }
    midias.set(idMidia, { rel: `${C.imagesFolder}/${nome}`, nome: anexo.filename, imagem })
  }
  return midias
}

// linha nova na visão geral do mapa, que só tem épicos; a história não vai para o mapa
function incluirNoMapa(item) {
  if (!ehEpico(item)) return
  if (!jaExiste(join(delivery, C.mapFile))) { // formato novo: a ordem fica no cabeçalho do épico
    const ordens = (jaExiste(pastaEpicos) ? andar(pastaEpicos) : []).map((a) => Number(frontMatter(readFileSync(a, 'utf8'))?.field('order')) || 0)
    return gravarCampos(item, { order: Math.max(0, ...ordens) + 1 })
  }
  const caminho = join(delivery, C.mapFile)
  const mapa = readFileSync(caminho, 'utf8')
  const nl = mapa.includes('\r\n') ? '\r\n' : '\n'
  const L = mapa.split(/\r?\n/)
  const limpo = (t) => t.replace(/\|/g, '/').replace(/[()]/g, '')
  const siglas = item.componentes.map((n) => C.components.find((c) => c.name === n)?.code).filter(Boolean).join(' ') || '—'
  const geral = L.findIndex((l) => /^## Visão geral/.test(l))
  let fim = -1
  for (let i = geral + 1; geral >= 0 && i < L.length && !/^#{1,3} /.test(L[i]); i++) if (L[i].startsWith('|')) fim = i
  if (fim < 0) return console.log(`aviso: ${item.id} não entrou na visão geral do mapa: a tabela não foi encontrada`)
  const ordem = Math.max(0, ...L.slice(geral, fim + 1).map((l) => Number(l.match(/^\| (\d+) \|/)?.[1] ?? 0))) + 1
  const rel = relative(delivery, item.arquivo).replace(/\\/g, '/')
  L.splice(fim + 1, 0, `| ${ordem} | [${item.id}](${rel}) ${limpo(item.titulo)} | — | ${siglas} | — |`)
  writeFileSync(caminho, L.join(nl))
}

async function importar() {
  if (!ids.length) throw new Error('diga quais itens importar, pela chave (por exemplo, PRJ-10). Use "listar" para ver os que existem')
  const errada = ids.find((k) => !/^[A-Z][A-Z0-9_]*-\d+$/.test(k))
  if (errada) throw new Error(`"${errada}" não é uma chave da ferramenta (por exemplo, PRJ-10)`)
  if (!jaExiste(join(delivery, 'README.md'))) throw new Error(`não achei a configuração em ${delivery}: prepare a pasta de delivery antes`)

  const pegar = (chave) => jira('GET', `/issue/${chave}?fields=summary,issuetype,parent,components,status,description,attachment,issuelinks`)
  const grupos = new Map() // chave do épico → { issue, historias }
  const fora = []
  const grupo = (issue) => { if (!grupos.has(issue.key)) grupos.set(issue.key, { issue, historias: new Map() }); return grupos.get(issue.key) }
  const deixarFora = (issue, motivo) => fora.push(`${issue.key} ${issue.fields.summary} (${motivo})`)
  for (const chave of ids) {
    const issue = await pegar(chave)
    if (ehTipoEpico(issue)) {
      for (const { key } of (grupo(issue), await procurar(`parent = ${chave} ORDER BY created ASC`, 'summary'))) {
        const filho = await pegar(key)
        if (ehHistoria(filho)) grupo(issue).historias.set(key, filho)
        else deixarFora(filho, `tipo ${filho.fields.issuetype.name}`)
      }
    } else if (!ehHistoria(issue)) deixarFora(issue, `tipo ${issue.fields.issuetype.name}`)
    else if (!issue.fields.parent) deixarFora(issue, 'sem épico')
    else {
      const pai = grupos.get(issue.fields.parent.key)?.issue ?? await pegar(issue.fields.parent.key)
      if (ehTipoEpico(pai)) grupo(pai).historias.set(chave, issue)
      else deixarFora(issue, `o item acima, ${pai.key}, não é épico`)
    }
  }

  // o identificador nunca muda depois: o componente precisa estar na configuração antes
  const novas = [...grupos.values()].flatMap((g) => [g.issue, ...g.historias.values()]).filter((i) => !itemDaChave(i.key))
  const semConfig = [...new Set(novas.flatMap((i) => (i.fields.components ?? []).map((c) => c.name)))].filter((n) => !C.components.some((c) => c.name === n))
  if (semConfig.length) throw new Error(`componentes que não estão na configuração: ${semConfig.join(', ')}. Acrescente-os em "components", com ou sem sigla: a sigla entra no identificador`)

  // identificadores novos: depois do maior já usado nos arquivos e no mapa
  // número já usado em outra branch também conta: o git juntaria os dois sem avisar
  const mapa = jaExiste(join(delivery, C.mapFile)) ? readFileSync(join(delivery, C.mapFile), 'utf8').match(/\bE\d\d(?:-H\d\d)?\b/g) ?? [] : []
  const nasBranches = (await readBranches(dirname(delivery), { config: { ...C, deliveryFolder: basename(delivery) }, fetch: true }).catch(() => null))?.usedIds ?? []
  const usados = [...itens.keys(), ...mapa, ...nasBranches]
  const maior = (re) => Math.max(0, ...usados.map((i) => Number(i.match(re)?.[1] ?? 0)))
  let ultimoEpico = maior(/^E(\d\d)/)
  const criar = []
  const jaTem = []
  for (const g of grupos.values()) {
    const atual = itemDaChave(g.issue.key)
    const idEpico = atual?.id ?? `E${dois(++ultimoEpico)}`
    const pasta = atual ? dirname(atual.arquivo) : join(delivery, C.epicsFolder, `${idEpico}-${apelido(g.issue.fields.summary)}`)
    if (atual) jaTem.push(atual)
    else criar.push({ issue: g.issue, id: idEpico, pasta })
    let ultima = maior(new RegExp(`^${idEpico}-H(\\d\\d)`))
    for (const issue of g.historias.values()) {
      if (itemDaChave(issue.key)) { jaTem.push(itemDaChave(issue.key)); continue }
      const comps = issue.fields.components ?? []
      const sigla = comps.length === 1 ? C.components.find((c) => c.name === comps[0].name)?.code : null
      criar.push({ issue, id: `${idEpico}-H${dois(++ultima)}${sigla ? `-${sigla}` : ''}`, pasta })
    }
  }
  for (const n of criar) {
    const { summary, components, status } = n.issue.fields
    const componentes = (components ?? []).map((c) => c.name)
    const prefixo = (PREFIXOS[componentes[0]] ?? '').trim()
    const titulo = (prefixo && summary.startsWith(prefixo) ? summary.slice(prefixo.length) : summary).replace(/[\r\n]+/g, ' ').trim()
    const epico = ehEpico(n)
    n.item = {
      id: n.id, titulo, chave: n.issue.key, status: 'in review', sync: 'ok', componentes, depende: [], corpo: '',
      ferramenta: epico ? '' : `${CATEGORIAS[status.statusCategory?.key] ?? '?'} (${await nomeDaSituacao(status)})`,
      arquivo: join(n.pasta, epico ? `${n.id}-.md` : `${n.id}-${apelido(titulo)}.md`),
    }
  }

  for (const i of jaTem) console.log(`já está nos arquivos, não muda: ${i.id} ${i.chave}`)
  for (const f of fora) console.log(`fora: ${f}`)
  if (simular) {
    for (const { item } of criar) console.log(`criaria ${item.id} ${item.chave} ${item.titulo}`)
    console.log(`simulação: ${criar.length} itens seriam criados; nada foi gravado`)
    return
  }
  // todos com identificador antes de converter: a citação entre eles vira o identificador do projeto
  for (const { item } of criar) itens.set(item.id, item)

  const importadoEm = carimbo()
  let comAviso = 0
  for (const { issue, item, pasta } of criar) {
    const epico = ehEpico(item)
    const avisos = []
    for (const l of issue.fields.issuelinks ?? []) {
      if (l.type.name !== 'Blocks' || !l.inwardIssue) continue
      const dep = itemDaChave(l.inwardIssue.key)
      if (dep) item.depende.push(dep.id)
      else avisos.push(`depende de ${l.inwardIssue.key}, que não está nos arquivos`)
    }
    item.corpo = `\n${markdown(issue.fields.description, await baixarMidias(issue, item.id, pasta))}`
    const cabecalho = [
      `id: ${item.id}`,
      `title: ${comoYaml(item.titulo)}`,
      ...(item.depende.length ? [`depends_on: [${item.depende.join(', ')}]`] : []),
      'status: in review',
      'open_questions: false',
      ...(epico ? [] : ['sources: []']),
      `${CHAVE}: ${item.chave}`,
      `components: [${item.componentes.join(', ')}]`,
      'sync: ok',
      `synced_at: ${importadoEm}`,
      `sent_hash: ${digital(item)}`,
      ...(epico ? [] : [`tool_status: ${item.ferramenta}`]),
    ]
    mkdirSync(pasta, { recursive: true })
    writeFileSync(item.arquivo, `---\n${cabecalho.join('\n')}\n---\n${item.corpo}`, { flag: 'wx' })
    incluirNoMapa(item)
    const original = issue.fields.description
    if (!original) avisos.push('sem descrição na ferramenta')
    else {
      const { igual, nos } = await comparar(item, issue)
      if (semEspacos(plano(adf(item.corpo, nos))) !== semEspacos(plano(original))) avisos.push('o texto mudou na conversão: compare com a ferramenta')
      else if (!igual) avisos.push('mesmo texto, com diferença de formatação')
    }
    if (avisos.length) comAviso++
    console.log(`importado ${item.id} ${item.chave}${avisos.length ? ` | ${avisos.join('; ')}` : ''}`)
  }
  console.log(`fim: ${criar.length} importados (${comAviso} com aviso), ${jaTem.length} já estavam, ${fora.length} fora. Nada foi alterado na ferramenta.`)
}

const capturaPendente = (i) => i.corpo.includes(C.pendingCaptureMarker)
const PRIORIDADES = ['', 'High', 'Medium', 'Low']
const TIPOS = ['', 'story', 'bug']
const valorErrado = (i) => (!PRIORIDADES.includes(i.prioridade) ? `priority "${i.prioridade}": use High, Medium ou Low`
  : !ehEpico(i) && !TIPOS.includes(i.tipo) ? `type "${i.tipo}": use story ou bug` : null)
const imagensQueFaltam = (i) => [...i.corpo.matchAll(/^!\[[^\]]*\]\(([^)]+)\)/gm)].map((m) => m[1]).filter((rel) => !jaExiste(join(dirname(i.arquivo), rel)))

let componentesValidos = null // os do projeto no Jira; sem acesso, na simulação, os da configuração
async function lerComponentes() {
  try {
    componentesValidos = (await jira('GET', `/project/${encodeURIComponent(C.project)}/components`)).map((c) => c.name)
  } catch (erro) {
    if (!simular) throw erro
    console.log('aviso: componentes não conferidos no Jira: sem acesso')
    componentesValidos = C.components.length ? C.components.map((c) => c.name) : null
  }
}

// por que o item não pode ir; null quando pode
function motivo(i) {
  if (i.status !== 'validated') return i.status || 'sem status'
  if (valorErrado(i)) return valorErrado(i)
  if (C.pendingCapture === 'block' && capturaPendente(i)) return 'captura pendente'
  if (!ehEpico(i) && !i.fontes.length) return 'sem fonte em sources: não há história sem definição'
  const imagens = imagensQueFaltam(i)
  if (imagens.length) return `imagem que falta: ${imagens.join(', ')}`
  const comps = componentesValidos ? i.componentes.filter((c) => !componentesValidos.includes(c)) : []
  return comps.length ? `componente que não existe no projeto: ${comps.join(', ')}` : null
}
const pronto = (i) => !motivo(i)
const semTipoBug = (i) => !ehEpico(i) && i.tipo === 'bug' && !C.issueTypes.bug
const tipoNoJira = (i) => (ehEpico(i) ? C.issueTypes.epic : i.tipo === 'bug' && C.issueTypes.bug ? C.issueTypes.bug : C.issueTypes.story)

// o Jira recusou só a prioridade (campo fora da tela ou nome que não existe nele)
function recusouPrioridade(erro) {
  if (erro.status !== 400) return false
  try {
    const r = JSON.parse(erro.corpo)
    const campos = Object.keys(r.errors ?? {})
    return campos.length === 1 && campos[0] === 'priority' && !r.errorMessages?.length
  } catch { return false }
}

async function criarNoJira(item, campos) {
  if (!item.prioridade) return jira('POST', '/issue', { fields: campos })
  const name = C.priorityNames[item.prioridade] ?? item.prioridade
  try {
    return await jira('POST', '/issue', { fields: { ...campos, priority: { name } } })
  } catch (erro) {
    if (!recusouPrioridade(erro)) throw erro
    console.log(`aviso: ${item.id} criado sem prioridade: o Jira não aceitou "${name}". Veja priorityNames na configuração e a tela de criação do projeto`)
    return jira('POST', '/issue', { fields: campos })
  }
}
const citados = (i) => new Set(i.corpo.match(new RegExp(`(?<![\\w/-])${ID}(?![\\w-])`, 'g')) ?? [])

function versao(item) {
  if (versaoArg !== null) return versaoArg === 'nenhuma' ? {} : { fixVersions: [{ name: versaoArg }] }
  const v = C.fixVersion
  if (!v?.name) return {}
  return (v.exceptEpics ?? []).includes(epicoDe(item)) ? {} : { fixVersions: [{ name: v.name }] }
}

// a versão precisa existir na ferramenta antes de qualquer criação: quem cria a versão é o usuário
async function conferirVersoes(novos) {
  const nomes = [...new Set(novos.flatMap((i) => (versao(i).fixVersions ?? []).map((v) => v.name)))]
  if (!nomes.length) return
  let existentes
  try {
    existentes = await jira('GET', `/project/${encodeURIComponent(C.project)}/versions`)
  } catch (erro) {
    if (!simular) throw erro
    return console.log('aviso: versão não conferida: sem acesso à ferramenta')
  }
  const faltam = []
  const fechadas = []
  for (const nome of nomes) {
    const v = existentes.find((x) => x.name === nome)
    if (!v) faltam.push(nome)
    else if (v.released || v.archived) fechadas.push(`"${nome}" (${v.archived ? 'arquivada' : 'publicada'})`)
  }
  if (fechadas.length) {
    const texto = `versão que não recebe mais histórias: ${fechadas.join(', ')}. Pergunte ao usuário em qual vai, e mude a configuração ou use --versao`
    if (!simular) throw new Error(`${texto}. Nada foi criado`)
    console.log(`aviso: ${texto}. O envio não criará nada`)
  }
  if (!faltam.length) return
  const texto = `versão que não existe no projeto: ${faltam.map((n) => `"${n}"`).join(', ')}. Crie na ferramenta, mude a configuração ou use --versao`
  if (!simular) throw new Error(`${texto}. Nada foi criado`)
  console.log(`aviso: ${texto}. O envio não criará nada`)
}

function resumo(item) {
  return (ehEpico(item) ? '' : PREFIXOS[item.componentes[0]] ?? '') + item.titulo
}

// O envio só leva o que já está no main do repositório remoto: na ferramenta, a história aponta para lá, e a
// chave gravada numa branch se perde (o próximo envio criaria o item de novo). Compara com o main o texto dos
// itens e as definições; os campos que o próprio envio grava podem estar diferentes. Sem git, nada a conferir.
function foraDoMain(vao) {
  if (!vao.length) return []
  const rodar = (...a) => execFileSync('git', ['-C', dirname(delivery), '-c', 'core.quotepath=false', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 60000, maxBuffer: 1 << 27, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } })
  const git = (...a) => { try { return rodar(...a) } catch { return null } }
  if (git('rev-parse', '--is-inside-work-tree')?.trim() !== 'true') return []
  const remoto = Boolean(git('config', '--get', 'remote.origin.url'))
  if (remoto && git('fetch', '--quiet', 'origin') === null) return ['não foi possível buscar o main no repositório remoto: sem isso, não dá para saber se ele está atualizado']
  const nomes = remoto ? [git('symbolic-ref', '--short', 'refs/remotes/origin/HEAD')?.trim(), 'origin/main', 'origin/master'] : ['main', 'master']
  const base = nomes.find((n) => n && git('rev-parse', '--verify', '--quiet', `${n}^{commit}`))
  if (!base) return [`não achei o main ${remoto ? 'no repositório remoto: envie-o antes' : 'neste repositório: faça o primeiro commit antes'}`]
  const travas = []
  if (git('merge-base', '--is-ancestor', base, 'HEAD') === null) travas.push(`a pasta aberta está atrás do ${base}: traga as novidades antes`)

  const raizDocs = dirname(delivery)
  const caminho = (arquivo) => relative(raizDocs, arquivo).replace(/\\/g, '/')
  const p = readProject(raizDocs, { folder: basename(delivery), config: C })
  const doEnvio = new RegExp(`^(?:${esc(CHAVE)}|sync|synced_at|sent_hash|tool_status):[^\\n]*\\n`, 'gm')
  const texto = (t) => {
    const x = t.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
    const fim = x.indexOf('\n---', 3) + 1
    return x.slice(0, fim).replace(doEnvio, '') + x.slice(fim)
  }
  const mudou = (rel) => {
    const la = git('show', `${base}:./${rel}`)
    const aqui = jaExiste(join(raizDocs, rel)) ? readFileSync(join(raizDocs, rel), 'utf8') : null
    if (la === null || aqui === null) return la !== aqui
    return rel.startsWith(`${basename(delivery)}/`) ? texto(la) !== texto(aqui) : la.replace(/\r\n/g, '\n') !== aqui.replace(/\r\n/g, '\n')
  }
  const lista = (l) => `${l.slice(0, 6).join(', ')}${l.length > 6 ? ` e mais ${l.length - 6}` : ''}`

  const itensFora = vao.filter((i) => mudou(caminho(i.arquivo))).map((i) => i.id)
  if (itensFora.length) travas.push(`o texto não está no ${base}: ${lista(itensFora)}`)

  // commits que o main não tem: nenhum pode mudar definição nem o texto de épico ou história
  const pastas = [C.definitionsFolder ?? 'definitions', `${basename(delivery)}/${C.epicsFolder}`]
  const comCommit = (git('diff', '--name-only', '-z', '--relative', '--no-renames', `${base}...HEAD`, '--', ...pastas) ?? '').split('\0').filter((f) => f.endsWith('.md'))
  // sem commit: só o que os itens do envio citam
  const citados = new Set(vao.flatMap((i) => {
    const item = p.items.find((x) => x.id === i.id)
    return item ? [...linkedPaths(raizDocs, item), ...item.sources.map((s) => p.resolve(s).doc?.path)] : []
  }).filter((f) => f?.startsWith(`${pastas[0]}/`)))
  const ids = new Set(vao.map((i) => caminho(i.arquivo)))
  const fora = [...new Set([...comCommit, ...citados])].filter((f) => !ids.has(f) && mudou(f))
  if (fora.length) travas.push(`alterado e ainda fora do ${base}: ${lista(fora)}`)
  return travas
}

// Item que outra pessoa já criou e cuja chave ainda não chegou aos arquivos: criar de novo daria dois iguais.
// Compara o título dos itens do projeto (a história, dentro do mesmo épico) com o que vai ser criado.
async function jaExistemNoJira(novos, recentes = false) {
  const achados = new Map()
  if (!novos.length) return achados
  const tipos = [C.issueTypes.epic, C.issueTypes.story, C.issueTypes.bug].filter(Boolean).map((t) => `"${t}"`).join(', ')
  const semArquivo = (await procurar(`project = "${C.project}" AND issuetype in (${tipos})${recentes ? ' AND created >= "-60m"' : ''} ORDER BY created DESC`, 'summary,issuetype,parent')).filter((x) => !itemDaChave(x.key))
  const igual = (t) => t.replace(/\s+/g, ' ').trim().toLowerCase()
  for (const i of [...novos].sort((a, b) => ehEpico(b) - ehEpico(a))) {
    const pai = ehEpico(i) ? null : itens.get(epicoDe(i))?.chave
    const repetido = semArquivo.find((x) => ehTipoEpico(x) === ehEpico(i) && igual(x.fields.summary) === igual(resumo(i)) && (ehEpico(i) || (pai && x.fields.parent?.key === pai)))
    if (repetido) achados.set(i, `já existe no Jira com o mesmo título (${repetido.key}), e a chave não está nos arquivos: alguém pode ter acabado de enviar. Traga o main e confira. Se for outro item, mude o título; se for o mesmo, grave "${CHAVE}: ${repetido.key}" no cabeçalho`)
    else if (!ehEpico(i) && !pai && achados.has(itens.get(epicoDe(i)))) achados.set(i, `o épico ${epicoDe(i)} não vai agora`)
  }
  return achados
}

async function publicar() {
  if (sobrescrever && !ids.length) throw new Error('--sobrescrever exige dizer quais itens, pelos IDs')
  if (versaoArg !== null && (!versaoArg || versaoArg.startsWith('--'))) throw new Error('--versao exige o nome da versão, ou "nenhuma"')
  if (somente && !ids.length) throw new Error('--somente exige dizer quais itens, pelos IDs')
  if (emAndamento && !ids.length) throw new Error('--em-andamento exige dizer quais histórias, pelos IDs')
  const escolhidos = []
  for (const i of itens.values()) {
    if (!noAlvo(i) || ['planned', 'removed'].includes(i.status)) continue
    // arquivo que não mudou só vai se for para pôr por cima de uma edição feita no Jira
    if (i.sync !== 'ok' || (sobrescrever && i.chave && await divergencia(i))) escolhidos.push(i)
  }
  avisarSemMarcar()
  // tudo o que dá para conferir é conferido antes de criar o primeiro item
  if ([...itens.values()].some((i) => noAlvo(i) && i.componentes.length)) await lerComponentes()
  const recusados = new Map(escolhidos.map((i) => [i, motivo(i)]).filter(([, m]) => m))
  for (const i of escolhidos.filter((i) => !ehEpico(i) && !i.chave && !recusados.has(i))) {
    const epico = itens.get(epicoDe(i))
    if (!epico?.chave && !(epico && escolhidos.includes(epico) && !recusados.has(epico)))
      recusados.set(i, `o épico ${epicoDe(i)} ainda não está na ferramenta e não vai agora`)
  }
  for (const [i, m] of recusados) console.log(`fora: ${i.id} (${m})`)
  let alvo = escolhidos.filter((i) => !recusados.has(i)).sort((a, b) => a.id.localeCompare(b.id))
  try {
    const repetidosNoJira = await jaExistemNoJira(alvo.filter((i) => !i.chave))
    for (const [i, m] of repetidosNoJira) { recusados.set(i, m); console.log(`fora: ${i.id} (${m})`) }
    alvo = alvo.filter((i) => !repetidosNoJira.has(i))
  } catch (erro) {
    if (!simular) throw erro
    console.log('aviso: não foi possível conferir se os itens novos já existem no Jira: sem acesso')
  }
  for (const i of alvo.filter(capturaPendente)) console.log(`aviso: ${i.id} vai com captura pendente no texto`)
  for (const i of alvo.filter((i) => i.duvida)) console.log(`aviso: ${i.id} vai com dúvida em aberto (open_questions)`)
  for (const i of alvo) for (const d of dependenciasPerdidas(i)) console.log(`aviso: ${i.id} depende de ${d}, que não está nos arquivos: o vínculo não será criado`)
  const novos = alvo.filter((i) => !i.chave)
  for (const i of novos.filter(semTipoBug)) console.log(`aviso: ${i.id} é bug, mas a configuração não tem issueTypes.bug: vai como história`)
  const reenviar = [...itens.values()].filter((i) => i.chave && i.sync === 'ok' && !alvo.includes(i) && novos.some((n) => citados(i).has(n.id)))

  // história já começada é a foto do momento: a situação é a do Jira agora, não a do arquivo
  const comChave = [...alvo, ...reenviar].filter((i) => i.chave && !ehEpico(i))
  let situacoes = new Map()
  try {
    situacoes = await buscarEmLote(comChave, 'status', false)
  } catch (erro) {
    if (!simular) throw erro
    console.log('aviso: situação não conferida no Jira: sem acesso. No envio, história em andamento ou concluída fica de fora')
  }
  const parados = new Set()
  const concluidas = new Set()
  for (const i of comChave) {
    const status = situacoes.get(i.chave)?.fields.status
    const categoria = CATEGORIAS[status?.statusCategory?.key]
    if (categoria === 'Done') {
      parados.add(i)
      concluidas.add(i)
      console.log(`não vai: ${i.id} ${i.chave}, concluída no Jira (${status.name}). A mudança vira um item Change no pipeline`)
    } else if (categoria === 'In Progress' && !(emAndamento && ids.includes(i.id))) {
      parados.add(i)
      console.log(`não vai: ${i.id} ${i.chave}, em andamento no Jira (${status.name}). Com a decisão do usuário: publicar ${i.id} --em-andamento`)
    }
  }

  const presos = new Set()
  for (const i of [...alvo, ...reenviar].filter((i) => i.chave && !parados.has(i))) {
    const edicao = await divergencia(i)
    if (!edicao) continue
    if (!sobrescrever) presos.add(i)
    console.log(`${sobrescrever ? 'por cima da edição' : 'não vai'}: ${i.id} ${i.chave}, editado no Jira depois do último envio (${edicao})${sobrescrever ? '' : `. Veja os trechos: conferir ${i.id}`}`)
  }
  const livre = (i) => !presos.has(i) && !parados.has(i)

  await conferirVersoes(novos)
  const jaCriados = alvo.filter((i) => i.chave)
  if (versaoArg !== null && jaCriados.length) console.log(`aviso: a versão dos itens já criados não muda: ${jaCriados.map((i) => i.id).join(' ')}`)

  const travas = foraDoMain([...alvo, ...reenviar.filter(pronto)].filter(livre))
  for (const t of travas) console.log(`travado: ${t}`)
  if (travas.length && !simular) throw new Error('o envio sai do main já atualizado e enviado ao repositório remoto, com a definição e as histórias (process.md, seção 7). Nada foi enviado')

  if (simular) {
    console.log(`criar (${novos.length}): ${novos.map((i) => i.id).join(' ')}`)
    const grupos = new Map()
    for (const i of novos) {
      const nome = versao(i).fixVersions?.[0].name ?? ''
      grupos.set(nome, [...(grupos.get(nome) ?? []), i.id])
    }
    if ([...grupos.keys()].some(Boolean)) for (const [nome, lista] of grupos) console.log(`  ${nome ? `versão "${nome}"` : 'sem versão'}: ${lista.join(' ')}`)
    const atualizar = alvo.filter((i) => i.chave && livre(i))
    console.log(`atualizar (${atualizar.length}): ${atualizar.map((i) => i.id).join(' ')}`)
    const citantes = reenviar.filter(livre)
    console.log(`reenviar por citar item novo (${citantes.length}): ${citantes.map((i) => i.id).join(' ')}`)
    return
  }

  // 1. cria o que falta, gravando a chave na hora para uma nova execução não duplicar
  for (const item of novos) {
    const pai = ehEpico(item) ? null : itens.get(epicoDe(item))?.chave
    if (!ehEpico(item) && !pai) throw new Error(`${item.id}: o épico ainda não tem chave`)
    // de novo, agora: outra pessoa pode estar enviando ao mesmo tempo
    const repetido = (await jaExistemNoJira([item], true)).get(item)
    if (repetido) throw new Error(`${item.id}: ${repetido}. O envio parou aqui; o que já foi criado tem a chave gravada`)
    const { key } = await criarNoJira(item, {
      project: { key: C.project },
      issuetype: { name: tipoNoJira(item) },
      summary: resumo(item),
      components: item.componentes.map((name) => ({ name })),
      ...versao(item),
      ...(pai ? { parent: { key: pai } } : {}),
    })
    gravarCampos(item, { chave: key })
    console.log(`criado ${item.id} ${key}`)
    for (const citante of reenviar.filter((i) => i.sync === 'ok' && !concluidas.has(i) && citados(i).has(item.id))) {
      gravarCampos(citante, { sync: 'pending' })
    }
  }

  // 2. descrição, imagens, título e componentes
  const envio = [...alvo, ...reenviar.filter(pronto)].filter(livre)
  for (const item of envio) {
    const issue = await buscar(item.chave)
    const { nos } = await imagens(item, issue, true)
    await jira('PUT', `/issue/${item.chave}`, { fields: {
      summary: resumo(item),
      components: item.componentes.map((name) => ({ name })),
      description: adf(comEnderecos(item), nos),
    } })
    gravarCampos(item, { sync: 'ok', synced_at: carimbo(), sent_hash: digital(item) })
    await gravarSituacao(item, issue)
    console.log(`enviado ${item.id} ${item.chave}`)
  }

  // 3. vínculo "is blocked by" para cada depends_on
  for (const item of [...itens.values()].filter((i) => i.chave && i.depende.length && (noAlvo(i) || envio.includes(i)))) {
    const { fields } = await buscar(item.chave)
    for (const dep of item.depende) {
      const bloqueador = chaveDe(dep) ?? chaveDe(`${dep}${sufixoDe(item.id)}`)
      if (!bloqueador) { console.log(`sem vínculo: ${item.id} depende de ${dep}, que não tem chave`); continue }
      if (fields.issuelinks.some((l) => l.type.name === 'Blocks' && l.inwardIssue?.key === bloqueador)) continue
      await jira('POST', '/issueLink', { type: { name: 'Blocks' }, inwardIssue: { key: bloqueador }, outwardIssue: { key: item.chave } })
      console.log(`vínculo ${item.chave} bloqueado por ${bloqueador}`)
    }
  }
  console.log(`fim: ${novos.length} criados, ${envio.length} enviados${recusados.size ? `, ${recusados.size} fora` : ''}${parados.size ? `, ${parados.size} não enviados por já estarem em andamento ou concluídos` : ''}${presos.size ? `, ${presos.size} não enviados por edição no Jira` : ''}`)
}

// histórias citadas pelo ID completo e que já estão no Jira: mover, atribuir e comentar não valem para um épico ou uma capacidade inteira
function citadasPeloId() {
  return [...new Set(ids)].map((id) => {
    const item = itens.get(id)
    if (!item || ehEpico(item)) throw new Error(`cite cada história pelo ID completo: ${id} não é uma história`)
    if (!item.chave) throw new Error(`${id} ainda não está no Jira`)
    return item
  })
}

// muda o status no Jira, só pelas passagens que o fluxo do projeto oferece a partir de onde o card está
async function mover() {
  if (!coluna || !ids.length) throw new Error('uso: mover "Coluna" IDs')
  const igual = (nome) => nome?.trim().toLowerCase() === coluna.trim().toLowerCase()
  // card sem responsável fica com quem move (dono do token); com responsável, só troca com --assumir
  const dono = await jira('GET', '/myself')
  let movidas = 0
  let falhas = 0
  for (const item of citadasPeloId()) {
    const nome = `${item.id} ${item.chave}`
    try {
      const ver = () => jira('GET', `/issue/${item.chave}?fields=status,assignee`)
      const issue = await ver()
      const { status } = issue.fields
      const de = await nomeDaSituacao(status)
      if (igual(de) || igual(status.name)) {
        if (!simular) await gravarSituacao(item, issue)
        console.log(`${nome}: já está em ${de}`)
        continue
      }
      const passagens = []
      for (const t of (await jira('GET', `/issue/${item.chave}/transitions`)).transitions) passagens.push({ ...t, para: await nomeDaSituacao(t.to) })
      const passagem = passagens.find((t) => igual(t.para) || igual(t.to.name))
      if (!passagem) {
        falhas++
        console.log(`não movida: ${nome} está em ${de}, e o Jira não oferece "${coluna}" a partir daí. Pode ir para: ${[...new Set(passagens.map((t) => t.para))].join(', ') || 'nenhuma coluna'}`)
        continue
      }
      if (!simular) {
        await jira('POST', `/issue/${item.chave}/transitions`, { transition: { id: passagem.id } })
        await gravarSituacao(item, await ver())
      }
      movidas++
      console.log(`${nome}: ${de} → ${passagem.para}`)
      const { assignee } = issue.fields
      if (assignee && assignee.accountId !== dono.accountId && !assumir) {
        console.log(`  responsável: continua ${assignee.displayName}`)
      } else {
        // o card já mudou de coluna: se a troca de responsável falhar, avisa e não desfaz o movimento
        try {
          if (assignee?.accountId === dono.accountId) console.log(`  responsável: já é ${dono.displayName}`)
          else {
            if (!simular) await jira('PUT', `/issue/${item.chave}/assignee`, { accountId: dono.accountId })
            console.log(`  responsável: ${assignee?.displayName ?? 'sem responsável'} → ${dono.displayName}`)
          }
        } catch (erro) {
          if (!erro.status) throw erro
          falhas++
          console.log(`  responsável não trocado: ${nome}: ${erro.message}`)
        }
      }
    } catch (erro) {
      if (!erro.status) throw erro // sem conexão ou acesso recusado: não adianta seguir
      falhas++
      console.log(`não movida: ${nome}: ${erro.message}`)
    }
  }
  console.log(simular ? `simulação: ${movidas} a mover, nada foi alterado` : `${movidas} movidas`)
  if (falhas) process.exitCode = 1
}

// quem pode receber história no projeto; nome que serve para mais de uma pessoa nunca é escolhido pelo script
async function acharPessoa() {
  const limpo = (s) => (s ?? '').normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase()
  const alvo = limpo(pessoa)
  if (alvo === 'ninguem') return null
  if (alvo === 'eu') return jira('GET', '/myself')
  const lista = await jira('GET', `/user/assignable/search?project=${encodeURIComponent(C.project)}&query=${encodeURIComponent(pessoa.trim())}&maxResults=50`)
  const exatas = lista.filter((u) => [u.displayName, u.emailAddress].some((s) => limpo(s) === alvo))
  const achadas = exatas.length ? exatas : lista
  if (!achadas.length) throw new Error(`ninguém chamado "${pessoa}" pode receber história no projeto ${C.project}`)
  if (achadas.length > 1) throw new Error(`"${pessoa}" serve para mais de uma pessoa: ${achadas.map((u) => u.displayName).join(', ')}. Escreva o nome completo ou o e-mail`)
  return achadas[0]
}

async function atribuir() {
  if (!pessoa || !ids.length) throw new Error('uso: atribuir "Nome" IDs (ou eu, ou ninguém, no lugar do nome)')
  const citadas = citadasPeloId()
  const quem = await acharPessoa()
  const para = quem?.displayName ?? 'sem responsável'
  let mudadas = 0
  let falhas = 0
  for (const item of citadas) {
    const nome = `${item.id} ${item.chave}`
    try {
      const { assignee } = (await jira('GET', `/issue/${item.chave}?fields=assignee`)).fields
      if ((assignee?.accountId ?? null) === (quem?.accountId ?? null)) {
        console.log(`${nome}: já está ${quem ? `com ${para}` : para}`)
        continue
      }
      if (!simular) await jira('PUT', `/issue/${item.chave}/assignee`, { accountId: quem?.accountId ?? null })
      mudadas++
      console.log(`${nome}: ${assignee?.displayName ?? 'sem responsável'} → ${para}`)
    } catch (erro) {
      if (!erro.status) throw erro // sem conexão ou acesso recusado: não adianta seguir
      falhas++
      console.log(`não atribuída: ${nome}: ${erro.message}`)
    }
  }
  console.log(simular ? `simulação: ${mudadas} a atribuir, nada foi alterado` : `${mudadas} atribuídas`)
  if (falhas) process.exitCode = 1
}

// mostra os comentários das histórias citadas, do mais antigo ao mais novo; não escreve nada no Jira nem nos arquivos
async function comentarios() {
  if (!ids.length) throw new Error('uso: comentarios IDs')
  for (const item of citadasPeloId()) {
    const lista = []
    for (let inicio = 0; ; inicio += 100) {
      const r = await jira('GET', `/issue/${item.chave}/comment?orderBy=created&startAt=${inicio}&maxResults=100`)
      lista.push(...r.comments)
      if (r.comments.length < 100) break
    }
    console.log(`${item.id} ${item.chave}: ${lista.length ? `${lista.length} comentário${lista.length > 1 ? 's' : ''}` : 'sem comentários'}`)
    for (const c of lista) {
      const quando = new Date(c.created.replace(/([+-]\d\d)(\d\d)$/, '$1:$2')).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' })
      console.log(`\n${c.author?.displayName ?? 'autor desconhecido'}, ${quando}:\n${markdown(c.body, new Map()).trim()}`)
    }
  }
}

async function comentar() {
  if (ids.length !== 1 || !arquivoDoComentario) throw new Error('uso: comentar ID arquivo.md')
  const [item] = citadasPeloId()
  const corpo = readFileSync(arquivoDoComentario, 'utf8').replace(/^\uFEFF/, '').trim()
  if (!corpo) throw new Error('o arquivo do comentário está vazio')
  if (/^!\[/m.test(corpo)) throw new Error('o comentário não leva imagem: tire do texto ou anexe no Jira')
  const body = adf(corpo, new Map())
  // repetir o comando não repete o comentário
  const { comments } = await jira('GET', `/issue/${item.chave}/comment?orderBy=-created&maxResults=50`)
  if (comments.some((c) => canonico(c.body) === canonico(body))) return console.log(`${item.id} ${item.chave}: este comentário já está lá`)
  if (simular) return console.log(`simulação: comentário em ${item.id} ${item.chave}, nada foi publicado\n\n${corpo}`)
  await jira('POST', `/issue/${item.chave}/comment`, { body })
  console.log(`${item.id} ${item.chave}: comentário publicado`)
}

try {
  if (!['acesso', 'listar', 'novidades'].includes(comando)) conferirArquivos()
  await { acesso, listar, importar, conferir, situacao, trazer, panorama, novidades, publicar, mover, atribuir, comentar, comentarios }[comando]()
} catch (erro) {
  console.log(`parou: ${erro.message}\nCorrija e rode o mesmo comando: o que já foi criado não é duplicado.`)
  process.exitCode = 1
} finally {
  gravarConferidos()
  // os comandos que mudam os cabeçalhos refazem a coluna Status do mapa
  if (!simular && ['importar', 'situacao', 'trazer', 'publicar', 'mover'].includes(comando) && jaExiste(join(delivery, C.mapFile))) {
    try { updateMapStatus(delivery, C) } catch (erro) { console.log(`aviso: o Status do mapa não foi atualizado: ${erro.message}`) }
  }
}
