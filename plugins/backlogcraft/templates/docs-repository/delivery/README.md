# Delivery — épicos e histórias

**Última Atualização:** dd/mm/aaaa  
**Versão do BacklogCraft:** <versão>

Épicos e histórias de <Produto>. Cada arquivo é a cópia do texto do item na ferramenta de gestão; o texto só muda aqui.

## Regras que valem

1. **O processo:** [process.md](process.md) e [tool-jira.md](tool-jira.md), nesta pasta.
2. **Este arquivo:** a configuração do projeto. Onde ele disser algo diferente do processo, vale este arquivo.

## Estrutura

```
delivery/
  README.md        ← configuração do projeto
  process.md       ← processo de delivery
  tool-jira.md     ← o que é próprio do Jira
  publish-jira.mjs ← envio ao Jira
  backlog.mjs      ← consultas do backlog, do pipeline e das branches (sem argumentos, mostra o uso)
  lib/             ← leitor do repositório, usado pelo envio e pelas consultas
  board.json       ← ordem das colunas do quadro, lida da ferramenta (criado pelo script)
  releases/        ← uma release por arquivo, só em projeto sem ferramenta de gestão
  epics/
    E01-<nome>/
      E01-.md              ← texto do épico
      E01-H01-M-<nome>.md  ← uma história por arquivo
      images/              ← capturas do épico
```

## Standards

Como escrever cada documento: <`standards/`, neste repositório (cópia dos standards do BacklogCraft); se a equipe usa os próprios, o endereço deles e os documentos que cobrem>. Só vale o que está indicado aqui.

Quando ficam em outro repositório, vale o endereço. Uma cópia no computador só serve se o remoto dela for esse endereço.

## A definir

Perguntas que esperam o momento em que a resposta é necessária. Respondida, a linha sai e a resposta vai para o lugar dela neste arquivo.

| O quê | Quando perguntar | O que já se sabe |
|---|---|---|
| Código para consultar e histórias já escritas | Ao definir ou importar o primeiro assunto | |
| Componentes | Antes do mapa de épicos | |
| Cópia remota do repositório (GitHub ou outro) | No primeiro commit | |
| Ferramenta de gestão e forma de envio | Antes do primeiro envio | |

## Componentes

| Sigla | Componente na ferramenta | Prefixo no título |
|---|---|---|
| M | App Mobile | `Mobile :: ` |
| — | nenhum | sem prefixo |

## Repositórios do projeto

Outros repositórios do projeto e a situação da regra central ("a definição é a dona da verdade") no guia para IAs de cada um.

| Repositório | Papel | Onde fica | Regra central |
|---|---|---|---|
| `<produto>-app` | código | pasta das sessões | gravada em dd/mm/aaaa |

Situações: **gravada** (no `AGENTS.md` do repositório), **só local** (no computador de quem não pode alterar o repositório; texto entregue para repassar), **recusada** (com pendência em Pontos de atenção do roadmap).

## Definition of Ready

Padrão do processo do roadmap ([roadmap/README.md](../roadmap/README.md), seção 6.5). <Ajustes do projeto, se houver.>

## Capturas de tela

- De onde: <protótipo, design ou nenhuma>.
- Como capturar: <largura, tema, dados>.
- História com captura pendente: <enviada com o pedido visível (padrão) ou não enviada>.

## Releases e ambientes

Regras: [process.md](process.md), seção 9.

- Releases: <na ferramenta (padrão, quando há uma) ou em `releases/`>.
- Texto da loja: <não há (padrão), ou onde fica>.
- Homologação: <não (padrão) ou sim, aprovada por quem>.

## Ferramenta

<Endereço> e projeto <CHAVE>.

Meio de acesso: <API, com as variáveis `JIRA_EMAIL` e `JIRA_API_TOKEN` (padrão), ou conector, escolhido em dd/mm/aaaa>. <"Não lembrar da API", se o usuário pediu.> <Nome do conector, se houver mais de um.>

Acompanhamento: <Até o envio (padrão): confere só a história que vai ser alterada; ou Acompanhar: avisa também, ao começar o trabalho, o que mudou na ferramenta>.

Na raiz do repositório:

```
node delivery/publish-jira.mjs acesso                   # só lê: a conta entra e vê o projeto?
node delivery/publish-jira.mjs listar                   # só lê: épicos e histórias que existem na ferramenta
node delivery/publish-jira.mjs importar PRJ-10 --simular # mostra o que seria trazido (chaves da ferramenta)
node delivery/publish-jira.mjs importar PRJ-10          # traz para os arquivos; só lê a ferramenta
node delivery/publish-jira.mjs situacao E01             # só lê: em que coluna está cada história, e o que foi editado na ferramenta?
node delivery/publish-jira.mjs panorama E01             # só lê: situação, responsável, estimativa, sprint e prioridade
node delivery/publish-jira.mjs novidades                # só lê: o que mudou desde a última conferência
node delivery/publish-jira.mjs publicar E01 --simular   # mostra o que seria criado e atualizado
node delivery/publish-jira.mjs publicar E01             # cria e atualiza; não envia o que foi editado na ferramenta
node delivery/publish-jira.mjs publicar E01 E01-H01-M --somente   # só os itens citados, sem as outras histórias do épico
node delivery/publish-jira.mjs publicar E01-H01-M --em-andamento   # atualiza a história em andamento, com a sua decisão
node delivery/publish-jira.mjs conferir E01             # só lê: mostra os trechos diferentes entre a ferramenta e os arquivos
node delivery/publish-jira.mjs trazer E01-H01-M         # leva para o arquivo a edição feita na ferramenta
node delivery/publish-jira.mjs mover "Doing" E01-H01-M  # move a história na ferramenta, atualiza a situação nos arquivos e passa o card sem responsável para quem roda (--assumir troca também o que já tem)
node delivery/publish-jira.mjs atribuir "Nome" E01-H01-M  # muda o responsável na ferramenta (ou: eu, ninguém)
node delivery/publish-jira.mjs comentar E01-H01-M texto.md   # publica o texto do arquivo como comentário
node delivery/publish-jira.mjs comentarios E01-H01-M   # só lê: mostra autor, data e texto dos comentários da história
```

O acesso vem das variáveis de ambiente do usuário `JIRA_EMAIL` e `JIRA_API_TOKEN` (token pessoal, criado em id.atlassian.com; nunca vai para o repositório). Projeto que usa outra conta tem o próprio par de variáveis, indicado em `credentials`. Como criar e o que fazer quando falha: [tool-jira.md](tool-jira.md), seção Acesso.

**Antes de publicar:** a definição e as histórias precisam estar no `main` do repositório remoto, e a pasta, atualizada. O script recusa ("travado") o que não estiver. O ok para o envio inclui o commit e o push das chaves que ele grava ([process.md](process.md), seção 7).

## Configuração do script

Lida pelo `publish-jira.mjs`. Campos omitidos usam o valor padrão.

```json
{
  "tool": "jira",
  "site": "https://<empresa>.atlassian.net",
  "project": "PRJ",
  "keyField": "key",
  "epicsFolder": "epics",
  "components": [
    { "name": "App Mobile", "code": "M", "prefix": "Mobile :: " }
  ],
  "fixVersion": null,
  "pendingCapture": "send",
  "imageWidth": 600,
  "repositoryUrl": null
}
```

| Campo | O que é | Padrão |
|---|---|---|
| `site`, `project` | Endereço do Jira e chave do projeto. | obrigatórios |
| `keyField` | Nome do campo do cabeçalho que guarda a chave do item. | `key` |
| `epicsFolder` | Pasta dos épicos, dentro desta pasta. | `epics` |
| `components` | Componentes: nome na ferramenta, sigla no identificador e prefixo no título. | nenhum |
| `fixVersion` | Versão preenchida na criação, com exceções por épico: `{ "name": "1.0", "exceptEpics": ["E20"] }`; definida só pelo usuário. Versão já publicada é recusada. | nenhuma |
| `pendingCapture` | História com captura pendente: `send` (vai com o pedido visível) ou `block` (não vai). | `send` |
| `pendingCaptureMarker` | Texto que marca a captura pendente. | `Captura pendente` |
| `imagesFolder` | Pasta das imagens, dentro da pasta de cada épico. | `images` |
| `imageWidth` | Largura das imagens novas, em pixels. | `600` |
| `issueTypes` | Tipos de item: `{ "epic": "Epic", "story": "Story", "bug": "Bug" }`. | Epic e Story; sem bug |
| `priorityNames` | Nomes das prioridades no Jira, quando não são High, Medium e Low: `{ "High": "Alta" }`. | os mesmos |
| `estimateField` | Nome do campo de estimativa que o `panorama` mostra. | o que estiver preenchido |
| `credentials` | Nomes das variáveis de ambiente do acesso, quando o projeto usa outra conta: `{ "email": "JIRA_EMAIL_PRJ", "token": "JIRA_API_TOKEN_PRJ" }`. Só os nomes, nunca os valores. | `JIRA_EMAIL`, `JIRA_API_TOKEN` |
| `boardId` | Quadro da ferramenta de onde vem a ordem das colunas, se o projeto tiver mais de um. | o primeiro |
| `statuses` | Lista dos status do quadro, na ordem. Quando uma leitura traz um status fora da lista, a conferência avisa em uma linha, para o significado dele ser registrado. | nenhuma (não avisa) |
| `repositoryUrl` | Endereço dos arquivos deste repositório na `main`, como `https://github.com/<conta>/<repositório>/blob/main`. Com ele, a citação de tela, mock, fluxo ou entidade vira link na ferramenta; sem ele, vai só o nome. | nenhum |
