# Standard para Escrita de Épico

**Owner:** Product Management<br>**Language:** pt-BR<br>**Última Atualização:** 30/12/2026

# Objetivo

Este documento define o padrão para a escrita de **Épicos**, garantindo que todo épico apresente de forma clara, curta e estável a capacidade de negócio que reúne, o que fica fora dele e as dúvidas que ainda precisam de decisão.

O épico é o agrupador de Histórias de Usuário relacionadas a um mesmo resultado de negócio. Ele explica **por que** aquele conjunto de histórias existe. O detalhamento funcional fica nas histórias, que seguem o [Standard para História de Usuário](Standard-para-Historia-de-Usuario.md).

Este padrão também serve de referência para a geração de épicos por Inteligência Artificial (IA).

# Regras Gerais de Geração

## Hierarquia Markdown

As seções principais do épico utilizam o nível **H1** (`#`). Subseções, quando necessárias, utilizam H2 ou níveis inferiores.

Os títulos das seções não são numerados.

Cada seção principal é separada da próxima por uma linha horizontal Markdown (`---`). A primeira seção do texto é `# Objetivo`, sem título antes dela.

## Texto estável

O texto do épico deve continuar válido enquanto suas histórias são criadas, renomeadas, divididas ou retiradas. Por isso, o épico **não lista suas histórias**.

O vínculo entre o épico e suas histórias é mantido pela organização em que eles vivem: a estrutura de pastas do repositório, o campo de vínculo da ferramenta de gestão (por exemplo, o campo *parent* do Jira) ou um índice próprio do projeto. Uma lista dentro do épico duplicaria esse vínculo e obrigaria a alterar o épico a cada mudança em uma história.

## Citação de outros itens

Quando o épico cita outro épico ou uma história (por exemplo, em **Fora deste épico**), segue as regras de [Referências a outras Histórias e Épicos](Standard-para-Historia-de-Usuario.md#referências-a-outras-histórias-e-épicos) do Standard para História de Usuário: no arquivo, sempre o identificador do projeto; na ferramenta de gestão, o identificador dela, traduzido no envio.

## Princípio de Não Invenção

A IA não deve inventar, presumir ou completar informações que não estejam na solicitação, no contexto fornecido ou na documentação referenciada. Quando uma informação necessária não estiver disponível, ela deve ser registrada em **Pontos em aberto**, e não transformada em definição.

## Seções Opcionais

As seções marcadas como **Opcional** somente são incluídas quando sua ausência causar perda relevante de entendimento ou risco de interpretação. Uma seção opcional sem conteúdo não é apresentada vazia.

# Estrutura do Épico

- Cabeçalho *(Opcional; somente em arquivos Markdown mantidos em repositório)*
- Objetivo
- Fora deste épico *(Opcional)*
- Pontos em aberto *(Opcional)*

A ordem das seções deve ser preservada quando elas forem utilizadas.

# Cabeçalho

## Objetivo

Guardar os metadados que permitem ao arquivo do épico interagir com outras aplicações e processos, como a sincronização com uma ferramenta de gestão.

## Diretrizes

1. O cabeçalho existe **somente em arquivos Markdown mantidos em repositório**. Ele não faz parte do texto do épico: não é copiado para a descrição quando o épico é enviado a outra ferramenta e **não é escrito quando o épico é criado diretamente nela** (Jira, GitLab ou outra). Nesse caso, as informações correspondentes ficam nos campos próprios da ferramenta, como a chave do item e os componentes.
2. É escrito no formato *front matter* YAML, no início do arquivo, entre duas linhas `---`.
3. **Os campos variam conforme o uso do épico.** Cada projeto define, na documentação da pasta onde os épicos ficam (por exemplo, um `README.md`), quais campos utiliza, o que cada um significa e quais valores aceita.
4. O conjunto de campos evolui com o tempo: quando o épico passar a interagir com outra aplicação ou processo, os campos necessários são acrescentados; quando uma integração deixar de existir, seus campos são retirados.
5. Quando o épico não interage com nenhuma aplicação ou processo, **o cabeçalho é omitido**.
6. Os campos são os mesmos para o épico e para as histórias do projeto, salvo quando o projeto definir diferente.
7. **Relações** com outros itens (pai, filhos, dependências) só entram no cabeçalho quando **não puderem ser deduzidas** do identificador ou da organização dos arquivos. Por exemplo, quando o identificador da história já contém o do épico (`E01-H03`), o pai e os filhos não são escritos. Uma relação é declarada em um lado só (por exemplo, em quem depende); o lado inverso é calculado quando necessário.
8. O **formato do valor** de uma relação segue a ferramenta que vai lê-la. Por padrão, identificadores simples (`E01-H01`). Quando o projeto adotar um organizador que reconhece links no cabeçalho, como o Obsidian, os valores passam ao formato de link dessa ferramenta (por exemplo, `"[[E01-H01]]"`).
9. Todo identificador citado no cabeçalho deve existir no projeto.
10. O cabeçalho guarda o que o repositório controla. Informações que pertencem a outra ferramenta e mudam no dia a dia (andamento, responsável, sprint, estimativa) não são copiadas para ele: são consultadas na própria ferramenta.
11. Campos de lista sem valor são omitidos.

## Campos em uso: sincronização com a ferramenta de gestão

Este é o conjunto adotado quando o épico é sincronizado com uma ferramenta de gestão (Jira, GitLab ou outra), para manter o arquivo do repositório e o item da ferramenta iguais, com o texto alterado somente no repositório. Os nomes dos campos e os valores fixos são em inglês em qualquer projeto, porque quem os lê são os scripts e a IA; o conteúdo (título, fontes, nomes de componentes) fica no idioma do projeto. Projeto que já usa outro nome para um campo (por exemplo, `jira` no lugar de `key`) mantém o nome e o registra na sua configuração.

```
---
id: E01
title: Fundação
status: in review
open_questions: true
priority: High
key: PRJ-1
components: [App Mobile, App WEB]
sync: new
synced_at:
---
```

| Campo | Função | Valores |
|---|---|---|
| `id` | Identificador estável do épico no projeto, usado nos nomes de arquivo, nos índices e nas citações. Não muda e não é reaproveitado quando o épico é retirado. | Prefixo `E` e dois dígitos, por exemplo `E01`. |
| `title` | Nome do épico. É o título do item na ferramenta (no Jira, *Summary*). | Texto curto. |
| `depends_on` | Épicos que precisam estar concluídos antes deste. Na ferramenta, vira o vínculo de dependência (no Jira, "is blocked by"). | Lista de identificadores, por exemplo `[E10]`. |
| `status` | Situação da escrita do texto. Só o que está `validated` é enviado à ferramenta. Não vai para a ferramenta. | `planned` (previsto, só com o cabeçalho), `draft`, `in review`, `validated` ou `removed` (retirado: fica o cabeçalho). |
| `open_questions` | Indica que há Pontos em aberto sem decisão. Não vai para a ferramenta. | `true` ou `false`. |
| `priority` | Prioridade de criação do item na ferramenta. Opcional. Vem da fila do que vai virar backlog, quando o projeto tem uma. Depois de criado o item, vale a prioridade da ferramenta, e o arquivo não a sobrescreve. Mudar não torna o item `pending`. | `High`, `Medium` ou `Low`; omitido quando não definida. |
| `order` | Posição do épico na ordem sugerida de desenvolvimento. Não vai para a ferramenta. | Número: `1`, `2`, `3`…; omitido quando o épico não tem ordem. |
| `sources` | A definição principal de onde o épico vem. Não vai para a ferramenta. | Lista de documentos, por exemplo `[Flow-Pedido]`. |
| `key` | Identificador do item correspondente na ferramenta, que liga o arquivo ao item. Preenchido na volta do primeiro envio. | Vazio até o item ser criado; depois, a chave, por exemplo `PRJ-1`. |
| `components` | Partes do produto que as histórias do épico tocam, com os mesmos nomes dos componentes cadastrados na ferramenta. | Lista definida pelo projeto. |
| `sync` | Situação da sincronização entre o arquivo e a ferramenta. Mudar o texto, o `title`, os `components` ou o `depends_on` torna o item `pending`; mudar `status` ou `open_questions`, não. | `new`: ainda não enviado. `pending`: mudou depois do último envio. `ok`: igual à ferramenta. |
| `synced_at` | Data e hora do último envio à ferramenta. | Vazio até o primeiro envio; depois, a data e a hora com o fuso, por exemplo `2026-01-31T14:05:00-03:00`. |

# Objetivo

## Objetivo

Descrever a capacidade de negócio que o épico entrega e o valor que ela gera para os usuários e para a organização.

## Diretrizes

1. A seção é obrigatória.
2. Deve ser escrita em linguagem de negócio.
3. Deve responder: qual resultado o conjunto de histórias entrega e por que ele importa.
4. Deve ter, preferencialmente, entre **1 e 2 parágrafos**.
5. Pode indicar o alcance do épico em termos gerais (por exemplo, "os requisitos que valem para o sistema todo"), sem enumerar as histórias.

## Restrições

O Objetivo **não deve**:

- listar as histórias do épico;
- descrever regras de negócio, fluxos ou critérios de aceite, que pertencem às histórias;
- conter detalhes de implementação técnica;
- mencionar tecnologias, exceto quando fizerem parte do domínio do negócio.

## Exemplo

### Correto

Colocar no ar, desde o início, o esqueleto do produto funcionando de ponta a ponta: os aplicativos e o backend, em ambiente de teste e de produção, com as regras que valem para o sistema todo. Assim, cada épico seguinte entrega capacidades de negócio sobre uma base já publicada, validável por quem testa e por quem usa.

### Incorreto

Este épico contém as histórias H01 Esqueleto publicado, H02 Isolamento dos dados e H03 Autoria dos registros.

> Motivo: lista as histórias, em vez de descrever o resultado de negócio.

# Fora deste épico

## Objetivo

Deixar explícito o que poderia parecer parte do épico, mas é tratado em outro épico ou não é decisão do produto, evitando que o escopo cresça por interpretação.

## Diretrizes

1. A seção é opcional.
2. Deve ser incluída somente quando houver um limite de escopo que gere dúvida real.
3. Cada item é um tópico curto. Quando o assunto é tratado em outro épico ou história, o item indica onde.

## Exemplo

- Entrar no aplicativo (E02).
- Escolha de tecnologia, hospedagem e arquitetura: é decisão do desenvolvedor.
- Publicação do aplicativo nas lojas (E19).

# Pontos em aberto

## Objetivo

Registrar as lacunas e contradições encontradas nas fontes durante a escrita do épico ou de suas histórias, para que sejam decididas e não preenchidas por suposição.

## Diretrizes

1. A seção é opcional.
2. Cada ponto indica, quando houver, a história afetada, e descreve o que falta decidir, sem propor a regra como se já estivesse definida.
3. Quando o ponto for decidido, a decisão é registrada na fonte de origem e na história afetada, e o ponto sai desta seção.

## Exemplo

- **E01-H05:** não está definido se o ambiente de teste pode enviar e-mail a pessoas reais.

# Regras de Consistência

Antes de finalizar um épico, verificar:

- se a primeira seção do texto é Objetivo;
- se o épico não lista suas histórias;
- se o Objetivo descreve resultado de negócio, sem regras, fluxos ou detalhes técnicos;
- se as seções principais usam H1, sem numeração, separadas por `---`;
- se as seções opcionais só aparecem com conteúdo necessário;
- se o cabeçalho, quando existir, usa somente os campos definidos pelo projeto;
- se as relações do cabeçalho não repetem o que o identificador ou a organização dos arquivos já mostram, e se todo identificador citado existe;
- se outros épicos e histórias são citados no texto pelo identificador do projeto, nunca pela chave de uma ferramenta;
- se não há informações inventadas ou presumidas.
