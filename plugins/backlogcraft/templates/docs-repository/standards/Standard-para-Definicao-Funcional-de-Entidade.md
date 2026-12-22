# Standard para Definicao Funcional de Entidade

**Owner:** Product Management<br>**Language:** pt\-BR<br>**Última Atualização:** 15/12/2026

# Objetivo

Este documento estabelece o padrão para elaboração de **Definições Funcionais de Entidades**, garantindo que todas as entidades do projeto sejam descritas de forma consistente, completa e independente de tecnologias, modelos de dados ou implementações específicas\.

A Definição Funcional da Entidade representa a documentação permanente do conceito de negócio\. Seu objetivo é preservar o conhecimento funcional do domínio ao longo da evolução do produto, independentemente da existência ou alteração das Histórias de Usuário\.

# Princípios Gerais

## A Entidade representa um conceito de negócio

Toda entidade deve representar um conceito existente no domínio do problema e não uma necessidade técnica do sistema\.

A definição deve explicar **o que a entidade é**, **qual seu propósito** e **como ela se relaciona com o negócio**, evitando descrever sua implementação\.

## A Definição Funcional é permanente

A documentação da entidade deve permanecer válida durante toda a vida do produto\.

Ela deve continuar descrevendo corretamente o conceito da entidade mesmo que:

- funcionalidades sejam alteradas;
- telas sejam redesenhadas;
- APIs sejam modificadas;
- banco de dados seja remodelado;
- tecnologias sejam substituídas;
- todas as Histórias de Usuário do projeto deixem de existir\.

A Definição Funcional da Entidade é a principal fonte de conhecimento sobre o conceito de negócio\.

## Independência tecnológica

A definição não deve conter referências a:

- tabelas;
- modelos ER;
- classes;
- objetos;
- APIs;
- endpoints;
- identificadores técnicos;
- chaves primárias;
- chaves estrangeiras;
- UUID;
- estruturas de banco de dados;
- frameworks;
- linguagens de programação\.

Também não devem ser citados campos exclusivamente técnicos, salvo quando fizerem parte do próprio conceito de negócio\.

## Linguagem funcional

A descrição deve utilizar linguagem de negócio\.

Evitar termos técnicos sempre que existir uma forma funcional equivalente\.

Exemplos:

✔ leitor

✔ livro

✔ empréstimo

✔ evento

Evitar:

✘ registro

✘ tabela

✘ entidade persistida

✘ objeto

# Critério para documentação das Regras da Entidade

As **Regras da Entidade** devem documentar todas as regras que representem características permanentes do conceito de negócio\.

Uma regra pertence à entidade quando continua verdadeira independentemente da forma como o sistema venha a ser implementado\.

Em outras palavras:

> **Se todas as Histórias de Usuário fossem removidas do projeto, essa informação ainda seria necessária para compreender corretamente o conceito da entidade?**

Se a resposta for **sim**, a regra deve permanecer na Definição Funcional da Entidade\.

Se a resposta for **não**, ela vai para o documento de Regras de Negócio \(RN\) ou, se só existe na interface, para a Tela \(RT\)\. A História de Usuário reproduz a regra, mas não é o lugar dela\.

As Regras da Entidade utilizam o prefixo **RE**, no formato **RE001, RE002, RE003…**\.

O prefixo **RE** identifica que a regra pertence à definição permanente de uma entidade\.

## Devem permanecer na Entidade

Características permanentes do domínio, como:

- significado da entidade;
- responsabilidades da entidade;
- relacionamentos conceituais;
- regras de existência;
- regras de consistência;
- regras de contabilização;
- regras de classificação;
- restrições permanentes;
- comportamentos inerentes ao conceito de negócio\.

Exemplos:

- Um leitor pode possuir vários empréstimos\.
- Um empréstimo pertence a um leitor\.
- O prazo do empréstimo deve respeitar a regra da coleção do livro\.
- Um evento pertence a uma categoria\.
- Um livro pode possuir vários exemplares\.

## Não devem permanecer na Entidade

Aspectos específicos de implementação funcional, como:

- telas;
- fluxos;
- botões;
- diálogos;
- componentes visuais;
- sequência de navegação;
- comportamento da experiência do usuário\.

Esses comportamentos pertencem às Histórias de Usuário\.

# Estrutura obrigatória

Toda Definição Funcional da Entidade deverá conter, obrigatoriamente, as seguintes seções:

## Identificação e Atualização

Toda Definição Funcional de Entidade deverá apresentar, logo após o título da entidade, a informação:

**Última Atualização:** \[data\]

A data deve representar a data da última alteração realizada na Definição Funcional da Entidade\.

Sempre que o conteúdo da definição da entidade for alterado, a informação **Última Atualização** deverá ser atualizada para a data da alteração\.

## Objetivo

Descrição clara do propósito da entidade dentro do domínio do negócio\.

Responder:

- O que é?
- Para que existe?
- Qual problema resolve?

## Características Gerais

Descrição das principais características da entidade\.

Pode incluir:

- classificação;
- ciclo de vida;
- estados relevantes;
- comportamento esperado;
- informações conceituais importantes\.

Não listar atributos técnicos\.

## Informações Mantidas

Relacionar apenas informações necessárias para caracterizar funcionalmente a entidade\.

Cada informação deve conter uma breve descrição funcional\.

Exemplo:

| Informação | Descrição |
| --- | --- |
| Nome | Nome utilizado para identificação da entidade\. |
| Status | Situação atual da entidade dentro do negócio\. |
| Descrição | Informações complementares sobre a entidade\. |

Não incluir:

- IDs;
- UUID;
- Foreign Keys;
- Campos de auditoria;
- Estruturas técnicas\.

Exceto quando fizerem parte do próprio conceito funcional\.

## Regras da Entidade

Documentar todas as regras permanentes da entidade\.

As regras devem:

- ser numeradas;
- utilizar o prefixo **RE**;
- possuir linguagem objetiva;
- representar características permanentes do conceito de negócio;
- permanecer válidas independentemente da implementação\.

Exemplo:

**RE001** — Um leitor pode possuir diversos empréstimos\.

**RE002** — Cada empréstimo pertence a um único leitor\.

**RE003** — O prazo do empréstimo deverá respeitar a regra adotada pela coleção do livro\.

## Relacionamentos Conceituais

Descrever, em linguagem funcional, como a entidade se relaciona com outras entidades do domínio\. É a relação conceitual e funcional, não um modelo ER: sem cardinalidade técnica, sem chaves, sem "1:N"\.

Cada relação é uma linha de lista, em um formato só:

- **Texto da ligação** [Outra entidade](Entity-Outra.md)

- O **texto da ligação** é curto, de até 4 palavras\. Não cita nenhuma das duas entidades: a origem é esta definição e o destino é o link\. Esclarece a relação conceitual e funcional\.
- O link é a primeira citação da outra entidade e leva à definição dela\.
- Não há explicação depois do link\. Se a relação pedir mais do que o texto curto, a regra vai em uma **Regra da Entidade** ou em um fluxo, e a relação só a cita\.

**Uma direção só\.** Cada relação é escrita uma vez, na entidade de onde ela sai pela melhor direção, mesmo que também exista relação no sentido contrário\. A outra entidade não repete a relação\. A melhor direção é aquela em que o texto sai natural e diz mais sobre o negócio, em geral de quem depende para aquilo de que depende, ou de quem dá origem para o que nasce dele\.

Exemplo, na definição de Empréstimo:

- **Retirado por** [Leitor](Entity-Leitor.md)
- **Refere-se a** [Exemplar](Entity-Exemplar.md)
- **Ocorre em** [Biblioteca](Entity-Biblioteca.md)

## Pontos em aberto

Seção usada quando houver algo em aberto na entidade (o mesmo nome dos fluxos, telas e notificações): o que falta decidir, validar ou resolver, como dúvidas, inconsistências entre fontes e itens a validar\. Cada item é escrito como pergunta ou fato a resolver, sem regra inventada\. Quando o projeto mantém um roadmap ou lista de pendências, cada item tem também uma linha lá\.

Item resolvido sai da seção, e a decisão entra nas Regras da Entidade ou nas demais seções\. Pode permanecer riscado, com a data e onde a decisão foi registrada, quando a memória da decisão for útil\.

# Distinção entre Regras da Entidade e Regras de Negócio

As **Regras da Entidade \(RE\)** representam características permanentes do conceito de uma entidade\.

As **Regras de Negócio \(RN\)** representam condições, restrições, políticas, critérios ou comportamentos que governam funcionalidades ou processos de negócio\.

Portanto:

> **RE = regra permanente da entidade\.**

**RN = regra de negócio que governa uma funcionalidade ou processo\.**

Uma mesma regra não deve ser classificada simultaneamente como RE e RN dentro do mesmo contexto documental\.

Quando uma regra permanente da entidade precisar ser considerada por uma funcionalidade, ela deve permanecer como **RE na Definição Funcional da Entidade** e, quando necessário para tornar a História de Usuário autossuficiente, ser reproduzida como **RU na História de Usuário**, com a origem entre parênteses \(ver [Standard para Escrita de Regras de Negócio](Standard-para-Escrita-de-Regras-de-Negocio.md), seção Onde cada regra mora\)\.

A existência da mesma regra em diferentes artefatos não altera sua natureza\.

# Critérios de Qualidade

Uma boa Definição Funcional da Entidade deve ser:

- clara;
- objetiva;
- completa;
- consistente;
- independente da implementação;
- compreensível por pessoas técnicas e não técnicas;
- suficiente para explicar integralmente o conceito de negócio\.

# Papel das Histórias de Usuário

As Histórias de Usuário não substituem a documentação da entidade\.

Seu objetivo é documentar funcionalidades\.

As histórias podem:

- criar;
- consultar;
- alterar;
- excluir;
- apresentar;
- calcular;
- automatizar;
- operacionalizar

as regras definidas na entidade\.

Sempre que uma História de Usuário introduzir uma nova regra permanente do domínio, essa regra deverá ser incorporada posteriormente à Definição Funcional da Entidade como uma **Regra da Entidade \(RE\)**\.

# Processo recomendado para geração pela IA

Ao gerar uma Definição Funcional de Entidade, a IA deverá:

1. Identificar o conceito de negócio representado\.
2. Levantar todas as regras permanentes relacionadas à entidade\.
3. Descartar detalhes de implementação\.
4. Consolidar regras permanentes provenientes das Histórias de Usuário existentes\.
5. Garantir que a documentação seja autossuficiente para explicar completamente a entidade\.
6. Utilizar linguagem funcional e não técnica\.
7. Verificar que todas as seções obrigatórias estejam presentes\.
8. Garantir consistência com as demais entidades do domínio\.
9. Evitar duplicação de regras já pertencentes a outras entidades, referenciando\-as quando apropriado\.
10. Identificar as regras permanentes da entidade utilizando o prefixo **RE**\.
11. Não utilizar o prefixo **RN** para identificar regras que pertençam à entidade\.
12. Atualizar os links, seguindo o [Standard para Ligação entre Artefatos de Definição](Standard-para-Ligacao-entre-Artefatos-de-Definicao.md)\.

# Identificação das Regras da Entidade

As Regras da Entidade devem utilizar identificação sequencial no formato:

**RE001**

**RE002**

**RE003**

A numeração deve ser sequencial dentro da Definição Funcional da Entidade\.

O número tem três dígitos\. Projeto que começou com dois dígitos \(`RE01`\) mantém esse formato e o registra na sua configuração; os documentos existentes não são convertidos, porque as citações já feitas deixariam de corresponder\.

O identificador de uma regra **nunca muda nem é reaproveitado**, porque outros documentos o citam:

- regra retirada tem o texto apagado e permanece somente a marca de retirada, sem texto riscado; por exemplo: **RE007** — Retirada\.
- as regras seguintes mantêm o número;
- regra nova recebe o número seguinte ao maior já utilizado na entidade, contando as retiradas\.

O prefixo **RE** deve ser utilizado exclusivamente para identificar regras permanentes documentadas na entidade\.

O prefixo **RN** deve permanecer reservado para o documento de **Regras de Negócio** do produto, que guarda as regras que não pertencem a uma entidade só\. A entidade pode citar uma RN pelo identificador \(`RN003`\)\. Em projetos em inglês, os prefixos são **ER** \(regra da entidade\) e **BR** \(regra de negócio\)\.

# Princípio Fundamental

> **A Definição Funcional da Entidade deve permitir que qualquer pessoa compreenda completamente o conceito de negócio representado, mesmo que toda a documentação de funcionalidades \(Histórias de Usuário, fluxos, telas e especificações técnicas\) deixe de existir\.**

# A Definição Funcional deve preservar o conhecimento permanente do domínio, enquanto as Histórias de Usuário devem documentar as capacidades funcionais e os comportamentos necessários para operacionalizar esse domínio\.

