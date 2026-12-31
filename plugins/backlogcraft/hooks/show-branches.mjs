// Ao abrir a sessão numa pasta ACIMA do repositório de documentação: mostra o que está em andamento nas branches dele.
// Aberta no próprio repositório, quem mostra é o .claude/settings.json do projeto. Usa o leitor do plugin: nunca executa
// código do projeto. Só lê, e fica em silêncio quando não há nada em andamento.
//   node show-branches.mjs [pasta das sessões]
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const folders = (dir) => {
  try { return readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules').slice(0, 60).map((e) => join(dir, e.name)) } catch { return [] }
}
const read = (file) => { try { return readFileSync(file, 'utf8') } catch { return '' } }

try {
  const root = process.argv[2] ?? process.env.CLAUDE_PROJECT_DIR ?? process.cwd()
  const script = fileURLToPath(new URL('../templates/docs-repository/delivery/backlog.mjs', import.meta.url))
  // a pasta das sessões já tem o comando: não repete
  const already = ['settings.json', 'settings.local.json'].some((f) => /branches --inicio/.test(read(join(root, '.claude', f))))
  if (!already) for (const project of folders(root)) for (const folder of folders(project)) {
    // só projeto no formato de um arquivo por item (0.15.0 ou mais nova)
    if (!/^\*\*Versão do BacklogCraft:\*\*\s*\d/m.test(read(join(folder, 'README.md'))) || !existsSync(join(project, 'roadmap', 'pipeline'))) continue
    let out = ''
    try { out = execFileSync(process.execPath, [script, 'branches', '--inicio', '--pasta', folder], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 40000 }).trim() } catch { continue }
    if (out) console.log(`${out}\nRepositório: ${basename(project)} (os caminhos acima começam nele).`)
  }
} catch { /* aviso é um extra: nunca atrapalha a abertura da sessão */ }
