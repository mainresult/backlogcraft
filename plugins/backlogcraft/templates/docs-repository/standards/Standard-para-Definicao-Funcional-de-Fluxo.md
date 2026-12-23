# Standard para Definição Funcional de Fluxo

**Owner:** Product Management<br>**Language:** pt-BR<br>**Última Atualização:** 22/12/2026

> Versão inicial, extraída da prática do primeiro projeto. Muda com o amadurecimento ou a necessidade.

# Objetivo

Definir como documentar um **fluxo**: a jornada que uma pessoa percorre no produto para alcançar um objetivo, atravessando telas, entidades e mensagens.

O fluxo descreve **a sequência**. As regras do conceito ficam na entidade; a composição de cada tela, no documento da tela. O fluxo cita umas e outras em vez de repeti-las.

# Quando criar um fluxo

Criar um fluxo quando a jornada:

- passa por mais de uma tela; ou
- muda a situação de uma entidade ao longo do tempo (criação, acompanhamento, conclusão, exclusão); ou
- envolve mais de um ator (por exemplo, quem pede e quem responde).

Uma ação que começa e termina numa tela só é descrita no documento da tela.

# Cabeçalho

```markdown
# Definição Funcional — Fluxo de <Nome>

**Última Atualização:** dd/mm/aaaa
**Status:** <situação, em texto livre>
```

- **Última Atualização** muda a cada alteração de conteúdo (alterar só links não muda, conforme o [Standard para Ligação entre Artefatos de Definição](Standard-para-Ligacao-entre-Artefatos-de-Definicao.md)).
- **Status** diz em que ponto o fluxo está, por exemplo "Rascunho", "Em validação no protótipo", "Validado".
- O projeto pode acrescentar campos (por exemplo, a área do produto).

# Seções

As seções são numeradas, para que outros documentos citem "Fluxo de X, seção 5". As obrigatórias estão marcadas.

| Seção | Obrigatória | O que contém |
|---|---|---|
| 1. Objetivo | Sim | O que o fluxo resolve e para quem, em poucas linhas. Quais entidades e telas ele reúne, com link. Se cria regras ou só organiza as que existem. |
| 2. Contexto e premissas | Sim | O que é verdade antes de o fluxo começar: quem está autenticado, em que contexto, quais princípios do produto se aplicam. |
| 3. Atores | Quando houver mais de um | Quem participa e o que cada um faz. |
| 4. Etapas e caminhos do fluxo | Sim | O catálogo das etapas e, em subseções, o fluxo principal, os fluxos menores e as ações a qualquer momento, cada fluxo com o seu diagrama e os seus pontos de decisão (ver [Etapas, caminhos e decisões](#etapas-caminhos-e-decisões)). |
| 5. Uma seção por etapa | Sim | Pontos de início, informações pedidas, telas usadas (com link, no passo em que são usadas), decisões e resultado. Cita as regras pelo identificador, no passo em que valem: da entidade (`Pedido.RE003`), de negócio (`RN003`) ou da tela (`Detalhe-Pedido.RT02`). |
| Decisões aprovadas | Quando houver | Escolhas de produto feitas para este fluxo, com o porquê. Identificador próprio do fluxo (por exemplo, `DF01`), que nunca muda nem é reaproveitado. Decisão revista é marcada com a data e o novo entendimento, sem apagar a anterior. |
| Pontos em aberto | Sim | O que falta decidir, validar ou resolver: dúvidas, inconsistências entre fontes, itens a validar. Cada item tem também uma linha no roadmap. "Nenhum no momento" quando vazia. Projetos que já usam outro nome para esta seção (por exemplo, "Pendências" ou "A definir") mantêm o nome que usam. |
| Relação com outros documentos | Sim | Entidades, telas, mensagens e outros fluxos envolvidos, com link. |

O número das seções segue a ordem acima; o fluxo com várias etapas tem uma seção para cada uma.

# Etapas, caminhos e decisões

Etapa e fluxo são coisas diferentes. A **etapa** é uma ação: alguém faz alguma coisa. O **fluxo** é o caminho entre as etapas, com as decisões que levam a cada uma. A seção 4 separa as duas coisas, para que quem lê, pessoa ou IA, saiba sempre "o que vem agora" (o fluxo) e "como se faz" (a seção da etapa).

## As peças

| Peça | O que é | Identificador | No diagrama |
|---|---|---|---|
| **Etapa** | Uma ação de alguém: quem faz o quê | `E1`, `E2`… | Caixa: `e2["E2 Envia o pedido"]` |
| **Ponto de decisão** | Uma pergunta cuja resposta escolhe o caminho | `PD1`, `PD2`… | Losango: `pd1{"PD1 Dados completos?"}` |
| **Caminho** | A ordem: de onde se vem e para onde se vai | — | Seta, com a resposta do ponto de decisão como rótulo: `-->\|sim\|` |
| **Começo e fim** | Quem dispara o fluxo e em que resultado ele termina | — | Caixa arredondada: `ini(["Cliente quer comprar"])` |

Os identificadores são do fluxo: nunca mudam nem são reaproveitados, como os das regras. Uma etapa que deixa de existir fica marcada como retirada.

## Como a seção 4 é organizada

1. **Catálogo das etapas:** tabela com a etapa, quem faz, o que faz e em qual fluxo aparece. Não sugere ordem: a ordem é dada pelos fluxos.
2. **4.1 Fluxo principal:** onde **começa** e onde **termina**, o diagrama e a tabela dos pontos de decisão.
3. **4.2, 4.3… Fluxos menores**, quando houver, no mesmo formato.
4. **Ações a qualquer momento**, quando houver: tabela com a ação, quem faz, quando vale e onde está a regra. Sem diagrama.

Cada etapa continua com a sua seção (seção 5 em diante), com telas, informações pedidas e regras. Fluxo e seção da etapa se ligam pelo identificador.

**Tabela dos pontos de decisão,** logo abaixo do diagrama:

| Ponto de decisão | Caminhos | Onde está a regra |
|---|---|---|
| **PD1 — Dados completos?** | Sim: registra o pedido. Não: volta ao E1, com o campo que falta. | Seção 5; `Pedido.RE004` |

A tabela existe para que a condição não precise ser deduzida do rótulo de uma seta.

## O que entra em cada lugar

| A situação | Onde fica |
|---|---|
| A etapa é alcançada pelo caminho principal | No fluxo principal |
| Uma condição leva a passos diferentes, com o mesmo começo e o mesmo objetivo | **Ponto de decisão** no mesmo fluxo |
| A etapa tem outro começo (outra pessoa ou outro momento a dispara) e não é alcançada pelo caminho principal | **Fluxo menor**, no mesmo documento |
| A condição só diz se a ação está disponível, sem mudar os passos | Fora do diagrama: no texto do fluxo ou da etapa, citando a regra |
| Ação de um passo só, que vale a qualquer momento | **Ações a qualquer momento** |
| Algo que é regra e não ação (por exemplo, "quem foi excluído volta como novo") | Fora das etapas: é a regra, citada onde vale |
| Ação de outra entidade | No fluxo dela. Se um fluxo deste documento leva até ela, o caminho termina numa caixa que aponta para lá |

Um fluxo só vira documento próprio quando tem outro objetivo para quem o percorre. Fluxos menores ficam no mesmo documento.

## O diagrama

Obrigatório em cada fluxo, principal ou menor, em bloco de código ` ```mermaid `. O GitHub e outras ferramentas que leem Markdown o mostram desenhado, e a IA lê o texto direto. Não usar desenho com caracteres (`──►`) nem imagem: o primeiro não é desenhado por nenhuma ferramenta, e a imagem não acompanha as mudanças do texto.

| Situação | Diagrama |
|---|---|
| Um ator | `flowchart` |
| O trabalho passa entre dois ou mais atores (quem pede e quem responde, quem aprova) | Raias: `swimlane-beta`, com uma raia por ator da seção 3, com os mesmos nomes |

**Como escrever:**

1. **O texto é a fonte da verdade.** Cada seta afirma "isto vem depois disto": o diagrama não traz passo, ordem ou decisão que não esteja no texto. Se os dois divergirem, vale o texto, e o diagrama é corrigido na mesma tarefa.
2. As caixas levam o identificador e o nome usado no texto (`E2 Envia o pedido`, `PD1 Dados completos?`), e cada saída de um ponto de decisão leva a resposta na seta.
3. **Direção:** de cima para baixo (`TD` no `flowchart`, `TB` nas raias), que cabe na largura do documento. Da esquerda para a direita (`LR`) só para fluxo curto, de até uns 5 passos.
4. Escrever `swimlane-beta`, não `swimlane`: o nome novo ainda não é desenhado pelo GitHub, e o Mermaid continua aceitando o antigo.
5. Manter na parte simples do formato, que as ferramentas leem: sem cores, estilos ou cliques, sem `subgraph` no `flowchart` e sem raia dentro de raia. Textos com pontuação vão entre aspas: `["E1 Cria o pedido: itens e entrega"]`.

**Exemplo** (fluxo principal com dois atores):

```mermaid
swimlane-beta TB
  subgraph C ["Cliente"]
    ini(["Quer comprar"])
    e1["E1 Monta o pedido"]
    pd1{"PD1 Dados completos?"}
    fim(["E4 Recebe o pedido"])
  end
  subgraph L ["Loja"]
    e2["E2 Separa o produto"]
    pd2{"PD2 Tem em estoque?"}
    e3["E3 Envia"]
    sem(["Avisa que não há estoque"])
  end
  ini --> e1 --> pd1
  pd1 -->|não| e1
  pd1 -->|sim| e2 --> pd2
  pd2 -->|sim| e3 --> fim
  pd2 -->|não| sem
```

| Ponto de decisão | Caminhos | Onde está a regra |
|---|---|---|
| **PD1 — Dados completos?** | Sim: E2. Não: volta ao E1. | `Pedido.RE004` |
| **PD2 — Tem em estoque?** | Sim: E3. Não: o cliente é avisado e o pedido não segue. | `Pedido.RE009` |

# Diretrizes

1. Descrever **o que** acontece, nunca **como** é implementado (tabelas, chamadas, componentes).
2. **O fluxo não tem regras próprias.** Não reescrever regras: citar pelo identificador. Regra que aparece ao escrever o fluxo vai para o lugar dela (entidade, Regras de Negócio ou tela), conforme a seção Onde cada regra mora do [Standard para Escrita de Regras de Negócio](Standard-para-Escrita-de-Regras-de-Negocio.md). Projetos que já têm uma seção de regras nos fluxos mantêm o que usam.
3. Uma decisão nova muda o fluxo na mesma tarefa em que foi tomada, e também a entidade e as telas afetadas.
4. Texto revisto leva a marca da revisão, em itálico, quando a mudança altera um entendimento anterior: *Revisto em dd/mm/aaaa: …*.
5. Exceções e caminhos alternativos ficam na etapa em que acontecem, não numa lista separada no fim.
6. Itens resolvidos dos pontos em aberto podem permanecer riscados, com a data e onde a decisão foi registrada.
