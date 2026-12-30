# <Produto> — definição do produto

Repositório da definição de <Produto>: discovery, definições, roadmap e delivery (épicos e histórias). Não é documentação do código.

## Regra central

**A definição é a dona da verdade.** Nada vai para delivery (épicos e histórias) nem para desenvolvimento sem uma definição escrita em `definitions/` que o sustente. Uma história só nasce quando o que ela usa, e aquilo de que ela depende, está definido. O que for decidido depois, no delivery ou no desenvolvimento, é escrito primeiro na definição. Detalhes: `delivery/process.md`, seção 0.

## Antes de agir

**Em toda conversa sobre o produto, abra a skill BacklogCraft antes da primeira resposta**, se estiver disponível: definição, backlog, dúvida do desenvolvedor, ideia ou uma simples pergunta. Só não é preciso quando o assunto é apenas programação.

Sem a skill, leia o processo da etapa: `definitions/process.md`, `roadmap/README.md` ou `delivery/process.md`. Para uma pergunta simples, basta a definição.

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| O que vale para o produto inteiro | `definitions/product.md`. |
| O que foi decidido | A definição: `definitions/` (entidades, fluxos, telas, notificações e, quando houver, `business-rules.md`). |
| O que falta decidir num documento | A seção Pontos em aberto desse documento. |
| O que vai ser construído, do que ainda está sendo definido até virar história, e o que falta | `node delivery/backlog.mjs pipeline`. Cada item é um arquivo em `roadmap/pipeline/`. |
| Trabalho que não é no software, riscos e ideias | `node delivery/backlog.mjs roadmap`. Cada pendência é um arquivo em `roadmap/pending/`. |
| O que já virou backlog | `node delivery/backlog.mjs`, que sem argumentos lista as consultas (resumo, mapa, quadro, épico, histórias, citações); mostre a saída como veio. |
| O que já saiu do pipeline | Itens na etapa Closed: `node delivery/backlog.mjs pipeline --tudo` (só quando preciso). |

**Pedido de resumo, lista, quadro ou situação do backlog:** rode `node delivery/backlog.mjs` e mostre a saída como veio. Não monte tabela própria.

Decisão nova vai para a definição na mesma tarefa; o pipeline e o roadmap só apontam para ela.

## Onde está cada regra

- Como escrever cada documento: os standards, no lugar indicado em `delivery/README.md`, seção Standards. Se o usuário quiser um formato diferente, ajuste o documento e pergunte se vale para os próximos; se valer, mude também o standard.
- Definição do produto: `definitions/process.md`.
- Roadmap: `roadmap/README.md`.
- Delivery e envio à ferramenta: `delivery/process.md` e a configuração em `delivery/README.md`.

## Como o trabalho anda nas branches

- Cada item do pipeline é um arquivo em `roadmap/pipeline/`, alterado na mesma branch da definição. Não volte ao `main` para atualizar o pipeline.
- Para saber o que está em andamento, rode `node delivery/backlog.mjs branches`: ele lê o `main` e todas as branches. O que você vê na pasta é só a sua branch.
- Rode-o ao começar, antes de abrir uma branch e antes de juntar. Resolva os avisos com o usuário antes de seguir. No Claude Code ele roda sozinho ao abrir a sessão; nas outras ferramentas de IA, rode à mão.
- Antes de marcar Ready, releia os documentos do item e procure o que quem for construir teria de inventar (`roadmap/README.md`, seção 6.5). Status e "nenhum ponto em aberto" não bastam.
- Escreva a história numa branch, a partir de definição já aceita (item em Ready): a do `main` ou a da própria branch. Envie à ferramenta só depois de tudo estar no `main`.
- Número novo de épico ou história: `node delivery/backlog.mjs proximo-id`, que conta também as outras branches.
- Definição no `main` não quer dizer que já está no app.
- O texto completo está em `definitions/process.md`, seção 3.1. Leia antes de abrir, juntar ou descartar uma branch.

## Regras do repositório

- Uma branch por assunto; commit e envio ao repositório remoto só com pedido explícito. Única exceção: o "sim" ao envio de histórias à ferramenta de gestão inclui o commit e o push **só das chaves** que o envio grava no cabeçalho delas (`delivery/process.md`, seção 7).
- **O `main` guarda só o decidido e validado.** O que está em andamento fica numa branch do assunto, como descrito abaixo.
- Quem implementa segue as definições e não as altera: lacuna, dúvida ou divergência vira pergunta na história, na ferramenta de gestão.
- Nunca gravar senha ou token em arquivo.
