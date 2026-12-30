# Modelos de arquivo do repositório de documentação

Tudo o que a preparação copia para o repositório de documentação do produto (`<produto>-product`), com a mesma árvore. Estrutura e função de cada pasta: [docs-structure.md](../../reference/docs-structure.md).

| Arquivo | Vira no projeto |
|---|---|
| [AGENTS.md](AGENTS.md) | O guia para IAs do repositório, com a regra central. Se o projeto já tem um, só a regra é acrescentada. |
| [discovery/README.md](discovery/README.md) | O guia da pasta de discovery. |
| [definitions/README.md](definitions/README.md) | O guia das definições. |
| [definitions/product.md](definitions/product.md) | A base do produto: o que vale para todos os assuntos. |
| [definitions/interface-patterns.md](definitions/interface-patterns.md) | O documento de padrões de interface, vazio. |
| `roadmap/pipeline/` | O Backlog Pipeline, vazio: um arquivo por item. |
| `roadmap/pending/` | As pendências do roadmap, vazio: um arquivo por pendência. |
| [.claude/settings.json](.claude/settings.json) | O aviso das branches ao abrir a sessão, no Claude Code. Vai para a pasta onde as sessões são abertas ([como](../../guides/setup.md#4-configuração-e-regra-central)). |
| [archive/README.md](archive/README.md) | O guia do archive, com o modelo de registro. |
| [standards/](standards/README.md) | Como escrever cada documento. Pode ser adaptado. |
| [delivery/README.md](delivery/README.md) | A configuração do projeto, com o bloco lido pelo script. |
| [delivery/backlog.mjs](delivery/backlog.mjs) e `delivery/lib/` | As consultas: resumo, mapa de épicos, pipeline, roadmap, branches. |
| [delivery/publish-jira.mjs](delivery/publish-jira.mjs) | O script de envio ao Jira. |
| [definitions/process.md](definitions/process.md) | O processo da etapa de definição. |
| [roadmap/README.md](roadmap/README.md) | O processo do roadmap. |
| [delivery/process.md](delivery/process.md) | O processo de delivery. |
| [delivery/tool-jira.md](delivery/tool-jira.md) | A ficha do Jira. Só vai para o projeto a ficha da ferramenta escolhida, quando ela for definida. |

Este README fica na skill e não é copiado. A ficha e o script são do Jira; quando houver outra ferramenta, os arquivos dela ficam em `templates/tools/<ferramenta>/`.

Na cópia, `<Produto>` e `dd/mm/aaaa` são preenchidos, e cada arquivo (menos os standards, que têm a origem no README da pasta) ganha a linha "Origem: BacklogCraft, versão <versão>, dd/mm/aaaa".
