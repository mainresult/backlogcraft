# Standard para Ligação entre Artefatos de Definição

# Objetivo

Definir como os documentos de definição de um produto se ligam uns aos outros por links, para que pessoas e Inteligências Artificiais (IA) encontrem tudo o que depende de um conceito sem precisar varrer a documentação inteira.

# A quem se aplica

Este padrão vale para os **artefatos de definição**, os que descrevem o que o produto é e como se comporta:

- definições de entidade;
- fluxos;
- telas;
- mensagens enviadas pelo produto, como e-mails;
- outros documentos que o projeto trate como definição do produto.

Ficam fora:

- épicos, Histórias de Usuário e demais artefatos de entrega;
- roadmap e pendências;
- funcionalidades descartadas;
- protótipo, código e documentos técnicos.

Os artefatos de entrega podem citar as definições. As definições não citam os artefatos de entrega, que mudam em outro ritmo.

# Quando criar o link

Um artefato liga para uma entidade quando **cria, apresenta, altera ou aplica uma regra** dela. Uma citação de passagem, que não muda o entendimento do documento, não gera link.

> **Se uma regra da entidade mudasse, este documento precisaria ser revisto?**

Se a resposta for **sim**, o link deve existir.

# Onde o link fica

| De | Para | Onde |
|---|---|---|
| Fluxo, tela ou mensagem | Entidade | No texto, na primeira vez em que a entidade é citada |
| Entidade | Outra entidade | Na seção Relacionamentos Conceituais, uma linha por relação, escrita só na direção escolhida (ver o standard de entidade) |
| Fluxo | Tela | No texto, no passo em que a tela é usada |

- Os links são relativos, dentro do repositório.
- O texto do link é o nome do artefato ou a própria palavra da frase.
- Fluxos, telas e mensagens não precisam de uma seção de artefatos relacionados.

# Citar a regra em vez de repetir

Fluxos, telas e mensagens citam a regra pelo identificador, como `Tarefa.RE007`, `RN003` ou `Cadastro-Tarefa.RT02`, em vez de reescrevê-la. Descrevem somente o que é próprio deles: a sequência dos passos, a composição da tela, o conteúdo da mensagem.

Uma regra reescrita em outro documento fica desatualizada quando a regra muda. A citação continua certa, porque o identificador de uma regra nunca muda nem é reaproveitado (ver [Standard para Definição Funcional de Entidade](Standard-para-Definicao-Funcional-de-Entidade.md#identificação-das-regras-da-entidade)).

# Quem cita um documento

Os documentos **não mantêm índice de volta**: a entidade não lista os fluxos, telas e mensagens que a usam, e a tela não lista os fluxos que passam por ela. Essas listas são o inverso exato dos links do texto, e mantê-las à mão as deixa desatualizadas e cria um arquivo editado por todos.

Quem cita um documento ou uma regra é consultado quando for preciso: pela ferramenta do projeto, quando houver, ou pela busca do nome do arquivo e do identificador da regra.

# Responsabilidade da IA

Quem mantém os links é a IA que altera a documentação, **na mesma tarefa** da alteração, sem esperar pedido.

| Alteração | O que fazer |
|---|---|
| Documento novo | Criar os links dele |
| Documento passa a usar ou deixa de usar uma entidade | Incluir ou retirar o link |
| Documento renomeado ou movido | Atualizar todos os links que apontam para ele |
| Documento excluído ou descartado | Retirar os links para ele |
| Entidade nova | Ligar os documentos que dependem dela |
| Regra alterada ou retirada \(da entidade, de negócio ou da tela\) | Consultar quem cita a regra e verificar quais documentos precisam mudar |
| Fluxo passa a usar ou deixa de usar uma tela | Incluir ou retirar o link no fluxo |

Alterar somente links não muda a **Última Atualização** do documento.

## Conferência antes de concluir

Antes de dar a tarefa por concluída, a IA deve, para os documentos que tocou:

1. Verificar que todo link aponta para um arquivo que existe.
2. Verificar que cada documento que usa uma entidade ou uma tela tem o link para ela, pois é desse link que sai a consulta de quem a cita.

# Convenções do projeto

Cada projeto registra, no guia do seu repositório de documentação, quais pastas guardam artefatos de definição e um link para este padrão.
