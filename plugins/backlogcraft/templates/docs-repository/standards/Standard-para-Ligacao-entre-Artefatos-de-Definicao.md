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
| Entidade | Outra entidade | Na seção Relacionamentos Conceituais, na primeira vez em que a outra é citada |
| Fluxo | Tela | No texto, no passo em que a tela é usada |
| Entidade | Fluxo, tela ou mensagem | Somente na seção **Onde aparece** |
| Tela | Fluxo | Somente na lista **Usada em**, da seção Relação com outros documentos |

- Os links são relativos, dentro do repositório.
- O texto do link é o nome do artefato ou a própria palavra da frase.
- Fluxos, telas e mensagens não precisam de uma seção de artefatos relacionados.

# Citar a regra em vez de repetir

Fluxos, telas e mensagens citam a regra pelo identificador, como `Tarefa.RE007`, `RN003` ou `Cadastro-Tarefa.RT02`, em vez de reescrevê-la. Descrevem somente o que é próprio deles: a sequência dos passos, a composição da tela, o conteúdo da mensagem.

Uma regra reescrita em outro documento fica desatualizada quando a regra muda. A citação continua certa, porque o identificador de uma regra nunca muda nem é reaproveitado (ver [Standard para Definição Funcional de Entidade](Standard-para-Definicao-Funcional-de-Entidade.md#identificação-das-regras-da-entidade)).

# Seção Onde aparece

É a última seção da Definição Funcional da Entidade. É um **índice de navegação**: não faz parte da definição do conceito, e a entidade continua completa sem ela.

Os itens são separados por tipo. Um tipo sem itens é omitido.

```markdown
## Onde aparece

Índice de navegação, não faz parte da definição.

**Fluxos**

- [Nome do fluxo](caminho-do-fluxo.md)

**Telas**

- [Nome da tela](caminho-da-tela.md)

**E-mails**

- [Nome do e-mail](caminho-do-email.md)
```

**Regra de consistência:** um fluxo, tela ou mensagem está na seção **se, e somente se**, tem link para a entidade.

Documentos de padrões transversais, que valem para várias entidades, não entram na seção.

Quando nenhum documento liga para a entidade, a seção é mantida com a frase "Nenhum fluxo, tela ou mensagem liga para esta entidade.", para mostrar que a conferência foi feita.

# Lista Usada em, na tela

Na seção Relação com outros documentos da tela, a lista **Usada em** traz os fluxos que passam por ela, com link. Quando a tela muda, são esses fluxos que precisam ser revistos\.

**Regra de consistência:** um fluxo está na lista **se, e somente se**, tem link para a tela\.

Fluxos, mensagens e o documento de Regras de Negócio não têm índice de volta: a busca pelo nome do arquivo ou pelo identificador da regra encontra quem os cita\.

# Responsabilidade da IA

Quem mantém os links é a IA que altera a documentação, **na mesma tarefa** da alteração, sem esperar pedido.

| Alteração | O que fazer |
|---|---|
| Documento novo | Criar os links dele e incluí-lo na seção Onde aparece de cada entidade ligada |
| Documento passa a usar ou deixa de usar uma entidade | Incluir ou retirar o link e o item correspondente na entidade |
| Documento renomeado ou movido | Atualizar todos os links que apontam para ele |
| Documento excluído ou descartado | Retirar os links para ele |
| Entidade nova | Ligar os documentos que dependem dela e montar a seção Onde aparece |
| Regra alterada ou retirada \(da entidade, de negócio ou da tela\) | Abrir os documentos da seção Onde aparece \(regra da entidade\) e os que citam a regra pelo identificador, e verificar quais precisam mudar |
| Fluxo passa a usar ou deixa de usar uma tela | Incluir ou retirar o fluxo da lista Usada em da tela |

Alterar somente links ou a seção Onde aparece não muda a **Última Atualização** do documento.

## Conferência antes de concluir

Antes de dar a tarefa por concluída, a IA deve, para os documentos que tocou:

1. Verificar que todo link aponta para um arquivo que existe.
2. Procurar, em toda a definição, os links para cada entidade envolvida e comparar com a seção Onde aparece dela, e os links para cada tela envolvida e comparar com a lista Usada em dela. As listas devem ser iguais.

# Convenções do projeto

Cada projeto registra, no guia do seu repositório de documentação, quais pastas guardam artefatos de definição e um link para este padrão.
