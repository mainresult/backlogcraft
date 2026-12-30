# Standard para Definição Funcional de Tela

**Owner:** Product Management<br>**Language:** pt-BR<br>**Última Atualização:** 30/12/2026

> Versão inicial, extraída da prática do primeiro projeto. Muda com o amadurecimento ou a necessidade.

# Objetivo

Definir como documentar uma **tela**: para que serve, o que apresenta, em que ordem e como se comporta.

Cada tela tem o seu documento. O que vale para mais de uma tela fica no documento de **padrões de interface** do projeto, e a tela cita o padrão em vez de repeti-lo.

# Cabeçalho

```markdown
# Tela — <Nome>

**Status:** <situação, em texto livre>
```

- O cabeçalho não traz a data da última alteração: o histórico do repositório (git) a guarda, e a data escrita à mão dá conflito quando duas pessoas alteram o mesmo documento.
- **Status** diz em que ponto a tela está, por exemplo "Rascunho", "Em validação no protótipo", "Validada".
- O projeto pode acrescentar campos (por exemplo, a área do produto).

# Seções

As seções são numeradas, para que outros documentos citem "Tela X, seção 4". As obrigatórias estão marcadas.

| Seção | Obrigatória | O que contém |
|---|---|---|
| 1. Finalidade | Sim | Para que a tela serve e que tipo de tela é (navegação, detalhe, cadastro, lista), citando o padrão de interface aplicável. |
| 2 em diante. Composição | Sim | Uma seção por parte da tela, de cima para baixo: cabeçalho, blocos, listas, rodapé. Para cada parte: o que aparece, em que ordem, quando aparece e o que cada ação faz. Campos de cadastro em tabela (informação, obrigatória, regra). |
| Regras da tela | Quando houver | Regras que só existem na interface: mostrar ou esconder campos, habilitar ações, valor inicial, condições entre campos. Identificador `RT01`, `RT02`… (em inglês, `SR01`), citado de fora com o nome da tela (`Cadastro-Cliente.RT02`). Regra com regra de negócio por trás cita a origem (`Cliente.RE004`). Número fixo, nunca renumerado nem reaproveitado. |
| Filtros, busca e ordenação | Quando houver | Quais filtros existem, o valor inicial e a ordenação padrão. |
| Estados | Quando houver | Lista vazia, carregando, erro, sem permissão, registro excluído. |
| Informações do registro | Quando houver | Criação e última alteração, conforme o padrão de interface do projeto. |
| Próximas evoluções | Quando houver | O que já se sabe que virá, sem ser ponto em aberto. |
| Ajuda e dica | Quando houver | Textos de ajuda e dicas da tela, se o produto tiver. |
| Relação com outros documentos | Sim | Entidades, outras telas e seções dos padrões de interface, com link, conforme o [Standard para Ligação entre Artefatos de Definição](Standard-para-Ligacao-entre-Artefatos-de-Definicao.md). |
| Pontos em aberto | Sim | O que falta decidir, validar ou resolver: dúvidas, inconsistências entre fontes, itens a validar. Cada item tem também uma linha no roadmap. "Nenhum no momento" quando vazia. Projetos que já usam outro nome para esta seção (por exemplo, "Pendências" ou "A definir") mantêm o nome que usam. |

# Diretrizes

1. Descrever o que a pessoa vê e faz, não a implementação (componentes do código, nomes de tabela).
2. Rótulos e mensagens visíveis entre aspas, exatamente como aparecem: "Salvar", "Trocar o contato principal?".
3. Ações em negrito: **Editar**, **Adicionar**.
4. Regra do conceito ou de negócio é citada pelo identificador (`Pedido.RE004`, `RN003`), não reescrita. A tabela de campos traz na coluna Regra o que é curto ou a citação; a lógica entre campos (se A, então B) vira uma Regra da tela.
5. Comportamento que passa a valer em mais de uma tela sai da tela e vai para os padrões de interface.
6. Tela que existe em mais de um componente (celular, navegador) é um documento só, com as diferenças indicadas onde acontecem.
7. Imagem ou mock são referência: havendo diferença, vale o documento da tela.

# Padrões de interface

Documento único do projeto (por exemplo, `padroes-de-interface.md`), com:

- princípios de interação do produto;
- estrutura dos tipos de tela (cadastro, detalhe, lista, navegação);
- comportamentos reutilizáveis (salvar, confirmar, selecionar, anexar, informações do registro);
- pontos em aberto.

Seções numeradas, citadas pelas telas como "Padrões de Interface, 9.6". Guarda só o que vale para mais de uma tela. A direção visual (cores, tipografia, componentes) fica no design system, não aqui.
