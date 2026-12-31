// Ao abrir a sessão: o projeto usa uma versão do BacklogCraft mais antiga que a do plugin? Só lê, não usa a internet
// e fica em silêncio quando está tudo certo ou quando a pasta não é de um projeto com BacklogCraft.
//   node check-version.mjs [pasta das sessões]
import { closeSync, openSync, readdirSync, readFileSync, readSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const newer = (a, b) => { const [x, y] = [a, b].map((v) => v.split('.').map(Number)); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false }
const folders = (dir) => {
  try { return readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules').slice(0, 60).map((e) => join(dir, e.name)) } catch { return [] }
}
const top = (file) => {
  let fd
  try { fd = openSync(file, 'r'); const b = Buffer.alloc(4096); return b.toString('utf8', 0, readSync(fd, b, 0, b.length, 0)) } catch { return '' } finally { if (fd !== undefined) closeSync(fd) }
}

try {
  const plugin = join(dirname(fileURLToPath(import.meta.url)), '..')
  const installed = JSON.parse(readFileSync(join(plugin, '.claude-plugin', 'plugin.json'), 'utf8')).version
  const root = process.argv[2] ?? process.env.CLAUDE_PROJECT_DIR ?? process.cwd()
  // a configuração é o README da pasta de delivery: no repositório aberto ou num repositório logo abaixo
  const old = []
  for (const dir of [root, ...folders(root)]) for (const folder of folders(dir)) {
    const file = join(folder, 'README.md')
    const text = top(file)
    const version = text.match(/^\*\*Versão do BacklogCraft:\*\*\s*(\d+\.\d+\.\d+)/m)?.[1]
    if (!version || !newer(installed, version)) continue
    const all = readFileSync(file, 'utf8')
    if (/^\*\*Aviso de versão nova:\*\*\s*desligado/mi.test(all)) continue
    const refused = all.match(/atualização para (\d+\.\d+\.\d+) recusada/i)?.[1]
    if (refused && !newer(installed, refused)) continue
    old.push({ version, place: relative(root, file).replaceAll('\\', '/') })
  }
  if (old.length) {
    const plain = (p) => p.replaceAll('\\', '/')
    console.log(`BacklogCraft: há versão nova para este projeto.
${old.map((o) => `- ${o.place}: usa a ${o.version}; instalada, a ${installed}.`).join('\n')}
Na primeira resposta sobre o produto ou o backlog, recomende a atualização ao usuário. É uma recomendação firme, em parágrafo próprio, no fim da resposta, seguida da única pergunta dela; não um comentário no resumo, nem um pedido de licença tímido. Antes, leia as entradas mais novas que a do projeto em ${plain(join(plugin, 'CHANGELOG.md'))} e escolha o ganho que mais importa para este projeto. Modelo: "**Sugiro atualizar o BacklogCraft agora, da X para a Y.** <O ganho para o projeto, em uma ou duas frases.> Enquanto não atualizar, a skill instalada e os arquivos do projeto seguem regras diferentes. Faço numa branch própria, com commits locais e sem push. Posso começar?" Diga "precisamos atualizar" só quando a versão corrige um erro que afeta o projeto. Não invente urgência nem risco. Branch aberta não é motivo para adiar. Com o sim, siga "Atualizar a versão" em ${plain(join(plugin, 'guides', 'adjust.md'))}. Se a conversa não for sobre o produto, não toque no assunto.`)
  }
} catch { /* aviso é um extra: nunca atrapalha a abertura da sessão */ }
