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
| O que vai ser construído, do que ainda está sendo definido até virar história, e o que falta | `roadmap/backlog-pipeline.md`. |
| Trabalho que não é no software, riscos e ideias | `roadmap/roadmap.md`. |
| O que já virou backlog | `node delivery/backlog.mjs`, que sem argumentos lista as consultas (resumo, quadro, épico, histórias, citações); mostre a saída como veio. O `delivery/map.md` tem só os épicos. |
| O que já saiu do pipeline | `roadmap/backlog-pipeline-history.md` (só quando preciso). |

**Pedido de resumo, lista, quadro ou situação do backlog:** rode `node delivery/backlog.mjs` e mostre a saída como veio. Não monte tabela própria.

Decisão nova vai para a definição na mesma tarefa; o pipeline e o roadmap só apontam para ela.

## Onde está cada regra

- Como escrever cada documento: os standards, no lugar indicado em `delivery/README.md`, seção Standards. Se o usuário quiser um formato diferente, ajuste o documento e pergunte se vale para os próximos; se valer, mude também o standard.
- Definição do produto: `definitions/process.md`.
- Roadmap: `roadmap/README.md`.
- Delivery e envio à ferramenta: `delivery/process.md` e a configuração em `delivery/README.md`.

## Regras do repositório

- Uma branch por assunto; envio ao repositório remoto só com pedido explícito.
- **O `main` guarda só o decidido e validado.** Definição em andamento (criar, alterar ou retirar entidade, regra, fluxo, tela…) é escrita numa branch do assunto; no `main` entra apenas um card no `roadmap/backlog-pipeline.md` com o link da branch, criado antes da branch. Na branch da proposta só muda a definição: roadmap, pipeline, delivery e o envio à ferramenta ficam no `main`. Com tudo validado, a branch entra no `main` inteira. Mudança pequena, decidida na conversa e juntada no mesmo dia, dispensa o card. Épico e história só saem do `main`. Detalhes: `definitions/process.md`, seção 3.1.
- Quem implementa segue as definições e não as altera: lacuna, dúvida ou divergência vira pergunta na história, na ferramenta de gestão.
- Nunca gravar senha ou token em arquivo.
