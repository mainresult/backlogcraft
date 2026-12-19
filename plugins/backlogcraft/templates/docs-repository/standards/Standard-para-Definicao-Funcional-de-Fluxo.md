# Standard para Definição Funcional de Fluxo

**Owner:** Product Management<br>**Language:** pt-BR<br>**Última Atualização:** 13/12/2026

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
| 4. Etapas do fluxo | Sim | Tabela com as etapas (E1, E2…), o que acontece em cada uma e a situação da entidade ao final. Um diagrama simples ajuda quando há caminhos alternativos. |
| 5. Uma seção por etapa | Sim | Pontos de início, informações pedidas, telas usadas (com link, no passo em que são usadas), decisões e resultado. Cita as regras pelo identificador, no passo em que valem: da entidade (`Pedido.RE003`), de negócio (`RN003`) ou da tela (`Detalhe-Pedido.RT02`). |
| Decisões aprovadas | Quando houver | Escolhas de produto feitas para este fluxo, com o porquê. Identificador próprio do fluxo (por exemplo, `DF01`), que nunca muda nem é reaproveitado. Decisão revista é marcada com a data e o novo entendimento, sem apagar a anterior. |
| Pontos em aberto | Sim | O que falta decidir, validar ou resolver: dúvidas, inconsistências entre fontes, itens a validar. Cada item tem também uma linha no roadmap. "Nenhum no momento" quando vazia. Projetos que já usam outro nome para esta seção (por exemplo, "Pendências" ou "A definir") mantêm o nome que usam. |
| Relação com outros documentos | Sim | Entidades, telas, mensagens e outros fluxos envolvidos, com link. |

O número das seções segue a ordem acima; o fluxo com várias etapas tem uma seção para cada uma.

# Diretrizes

1. Descrever **o que** acontece, nunca **como** é implementado (tabelas, chamadas, componentes).
2. **O fluxo não tem regras próprias.** Não reescrever regras: citar pelo identificador. Regra que aparece ao escrever o fluxo vai para o lugar dela (entidade, Regras de Negócio ou tela), conforme a seção Onde cada regra mora do [Standard para Escrita de Regras de Negócio](Standard-para-Escrita-de-Regras-de-Negocio.md). Projetos que já têm uma seção de regras nos fluxos mantêm o que usam.
3. Uma decisão nova muda o fluxo na mesma tarefa em que foi tomada, e também a entidade e as telas afetadas.
4. Texto revisto leva a marca da revisão, em itálico, quando a mudança altera um entendimento anterior: *Revisto em dd/mm/aaaa: …*.
5. Exceções e caminhos alternativos ficam na etapa em que acontecem, não numa lista separada no fim.
6. Itens resolvidos dos pontos em aberto podem permanecer riscados, com a data e onde a decisão foi registrada.
