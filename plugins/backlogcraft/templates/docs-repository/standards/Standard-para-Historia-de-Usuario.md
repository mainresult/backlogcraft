# Standard para Historia de Usuario

**Última Atualização:** 16/12/2026

# Objetivo

Este documento define o padrão para elaboração de Histórias de Usuário<br>\(User Stories\), estabelecendo uma estrutura única, consistente e<br>reutilizável para especificação de requisitos funcionais\.

Seu objetivo é garantir que todas as Histórias de Usuário sejam escritas<br>de forma clara, objetiva, suficientemente completa e padronizada,<br>facilitando o entendimento entre as áreas de Produto, Negócio,<br>Desenvolvimento, Qualidade e demais stakeholders\.

O objetivo não é produzir a História de Usuário mais detalhada possível,<br>mas sim a menor especificação capaz de eliminar ambiguidades relevantes,<br>permitir o entendimento da necessidade, orientar o desenvolvimento e<br>possibilitar sua validação\.

Este padrão também serve como referência para utilização por<br>Inteligências Artificiais \(IA\), assegurando que a geração automática de<br>Histórias de Usuário siga os mesmos critérios de qualidade, estrutura e<br>linguagem adotados pela organização\.

# Regras Gerais de Geração

## Hierarquia Markdown

As seções principais da História de Usuário devem utilizar<br>obrigatoriamente o nível **H1**, representado por `\\\\\\\\\\\\\\\#` no Markdown\.

Subseções internas devem utilizar **H2 \(`\\\\\\\\\\\\\\\#\\\\\\\\\\\\\\\#`\)**, **H3 \(`\\\\\\\\\\\\\\\#\\\\\\\\\\\\\\\#\\\\\\\\\\\\\\\#`\)** ou<br>níveis inferiores somente quando necessário para organizar o conteúdo\.

Na seção **Interface \(UI/UX\)** da História de Usuário, as subseções que organizam os elementos da interface devem utilizar obrigatoriamente o nível **H2**\.

Exemplo correto:

```javascript
---

# Objetivo

## Diretrizes para geração

## Restrições

### Exemplo
```

Exemplo incorreto:

```javascript
## Título

### Diretrizes para geração
```

As seções principais da História de Usuário não devem utilizar H2 ou<br>níveis inferiores\.

## Numeração das Seções

Os títulos das seções da História de Usuário **nunca devem sernumerados**\.

A IA não deve utilizar formatos como:

```javascript
---

# 1. Título

---

# 2. Objetivo

---

# 3. Contexto
```

O formato correto é:

```javascript
---

# Objetivo

---

# Contexto
```

A numeração deve ser utilizada somente quando possuir finalidade própria<br>dentro do conteúdo, como na identificação das Regras da História \(`RU01`\),<br>Dependências \(`DEP01`\), Impactos \(`IMP01`\) e Critérios de Aceite<br>\(`CA01`\)\.

## Seções Opcionais

As seções marcadas como **Opcional** na estrutura do standard somente<br>devem ser incluídas quando houver **alto grau de necessidade** de sua<br>presença\.

Uma seção opcional deve ser incluída somente quando sua ausência causar<br>perda relevante de entendimento, ambiguidade funcional, risco de<br>interpretação, dificuldade significativa de implementação ou dificuldade<br>relevante de validação da História de Usuário\.

A simples existência de alguma informação relacionada à seção **não ésuficiente para justificar sua inclusão**\.

A seção opcional não deve ser utilizada:

- para preencher o template;
- para aumentar artificialmente o nível de detalhamento;
- para repetir informações já apresentadas;
- para registrar informações apenas complementares;
- para registrar informações que possam ser compreendidas sem a seção;
- para apresentar suposições ou informações não fornecidas\.

Quando houver dúvida sobre a necessidade de uma seção opcional, a seção<br>deverá ser **omitida**\.

Se uma seção opcional não for necessária, ela **não deve ser apresentadavazia** na História de Usuário final\.

## Princípio de Não Invenção

A IA não deve inventar, presumir ou completar informações que não<br>estejam presentes na solicitação, no contexto fornecido, em documentação<br>explicitamente referenciada ou em informações disponibilizadas para a<br>História de Usuário\.

A IA não deve transformar uma suposição em requisito, regra de negócio,<br>comportamento, dependência, impacto, decisão técnica ou especificação de<br>interface\.

Quando uma informação necessária não estiver disponível, a IA deverá<br>sinalizar a lacuna ou solicitar esclarecimento, em vez de criar uma<br>definição\.

## Nível de Detalhamento

A História de Usuário deve conter informações suficientes para:

- compreender a necessidade;
- compreender o valor esperado;
- identificar o comportamento funcional;
- implementar a funcionalidade;
- validar o resultado esperado\.

Informações que não contribuam diretamente para esses objetivos devem<br>ser omitidas\.

A IA deve evitar detalhamento excessivo, repetição e informações que<br>pertençam a outras documentações, especialmente documentação técnica,<br>arquitetura, código, planos de implementação ou Definition of Done\.

## Título da História

A História tem um título curto, que a identifica em listas, quadros e índices\. Ele não é uma seção do texto \(a primeira seção continua sendo Objetivo\): fica no campo `titulo` do cabeçalho, no arquivo do repositório, ou no campo próprio da ferramenta de gestão, quando a História é criada diretamente nela\.

Diretrizes:

1. Preferir **verbo no infinitivo e objeto**, que dizem a capacidade que o usuário ganha \(por exemplo, "Cadastrar pedido", "Cancelar reserva"\)\.
2. Admitir **substantivo** quando a História é uma tela, uma consulta ou um requisito que vale para todo o sistema, e um verbo soaria forçado \(por exemplo, "Detalhe do pedido", "Isolamento dos dados por cliente"\)\.
3. Ser curto: até cerca de **60 caracteres**, para não ser cortado em listas e quadros\. O que explica o escopo vai no Objetivo, não no título\.
4. Dizer o que a História entrega, em linguagem de negócio\. Não usar tarefa técnica \("Montar pipeline"\), o nome de uma entidade sozinho \("Pedido"\) nem listas entre parênteses\.
5. Ser único no projeto e representar uma só capacidade, como a História\.
6. Não conter o identificador da História nem a chave da ferramenta\.

## Referências a Artefatos Existentes

O projeto pode ter artefatos que mostram o assunto da História de forma mais concreta que o texto, como protótipos, telas, fluxos, mocks ou documentação funcional\. A História pode referenciá\-los para ajudar o desenvolvedor, e a IA que o apoia, a entender e implementar a funcionalidade\.

### Quando referenciar

**Definições funcionais** \(de entidade, fluxo, tela ou outra\) são referenciadas sempre que o assunto delas for o foco da História ou se relacionar fortemente com ela\. Elas dão ao desenvolvedor o contexto completo e mostram de onde vêm as regras\. Uma definição que só toca o assunto de passagem não é referenciada\.

Os **demais artefatos** \(protótipos, mocks, código\) são referenciados somente quando ajudarem de forma relevante a entender ou implementar **aquela** História\. A simples existência de um artefato sobre o mesmo assunto não justifica a referência\. Na dúvida, não referenciar\.

### O que pode ser referenciado

Pode ser referenciado o artefato que esteja em um **repositório** ou **publicado em ambiente compartilhado**, com endereço estável e acesso controlado\. Não são referenciados arquivos locais, anexos de conversa ou pastas pessoais: nunca se usa caminho do disco \(por exemplo, `C:\\...`\), e sim o endereço do repositório ou do ambiente compartilhado\.

### Onde a referência entra

A referência entra na seção que corresponde ao que o artefato mostra:

| O que o artefato mostra | Seção da História |
|---|---|
| Aparência e interação | Interface \(UI/UX\) |
| Sequência de etapas e decisões | Fluxo |
| Código, lógica, integração ou arquitetura | Referências Técnicas |
| Conceitos e regras do negócio \(definição de entidade\) | Regras de Negócio, em uma linha antes da primeira regra |

As seções opcionais continuam opcionais, mas uma referência que atende ao critério de **Quando referenciar** justifica a seção, mesmo que ela contenha só a referência\.

### Como referenciar

1. Usar o endereço completo, que funcione de onde a História é lida \(por exemplo, na ferramenta de gestão\)\. Caminhos relativos ao repositório não funcionam fora dele\.
2. Apontar para o trecho mais específico possível \(a seção do documento, a tela do protótipo ou o caminho de navegação até ela\)\.
3. Dizer em poucas palavras o que o desenvolvedor encontra ali\.
4. Quando o artefato existe só na máquina local, ou a versão do repositório ainda não tem o conteúdo a referenciar \(arquivo novo ou alterado, ainda não enviado\), a IA **não escreve a referência**: avisa que o artefato ainda não está no repositório e **pergunta se o usuário quer enviá\-lo agora**. Só referencia depois que o artefato estiver no repositório, com o endereço que funcione\. A IA não envia ao repositório por conta própria\.

### Limites

- A referência **complementa e nunca substitui** o texto: toda regra de negócio e todo critério de aceite continuam escritos na História\.
- Havendo diferença entre a História e o artefato referenciado, **vale a História**, e a diferença deve ser comunicada a quem a escreveu\.
- Código referenciado mostra comportamento, não impõe arquitetura ou implementação\.

## Referências a outras Histórias e Épicos

Uma História pode citar outra História ou um Épico, por exemplo para indicar onde um assunto é tratado\. A citação segue estas regras:

1. No arquivo do repositório, a citação usa sempre o **identificador do projeto** \(por exemplo, `E19-H04`\), nunca a chave de uma ferramenta \(como `PRJ-123`\)\. Assim o arquivo não depende da ferramenta e continua sendo a fonte\. Quando o item citado já tem arquivo no repositório, o identificador é um **link para esse arquivo**, com caminho relativo \(por exemplo, `[E19-H04](../E19-publicacao/E19-H04-publicacao-nas-lojas.md)`\); sem arquivo, é citado como texto\.
2. Quando a frase não deixar claro do que se trata, o identificador vem com o nome curto do item \(por exemplo, "E19-H04 \(Publicação nas lojas\)"\), para que a citação seja compreensível em qualquer lugar, mesmo sem link\.
3. Todo identificador citado deve existir no índice do projeto, ainda que o item não esteja detalhado\.
4. A citação **complementa e nunca substitui** o texto: a História continua completa por si mesma, sem exigir que o leitor abra o item citado para conhecer uma regra ou um critério de aceite\.
5. Quando a citação expressa uma dependência real \(esta História só pode ser feita depois da outra\), a relação é declarada também no cabeçalho \(`depende_de`\), e não só no texto\.
6. Ao levar a História para uma ferramenta de gestão, cada identificador citado no texto é **traduzido para o identificador do item na ferramenta** \(no Jira, a chave, como `PRJ-123`, com link para o item\), e as relações do cabeçalho viram os vínculos nativos da ferramenta\. Cada projeto define, na documentação da pasta das Histórias, como faz essa tradução\.
7. A chave da ferramenta nunca é escrita à mão no texto: ela resulta da tradução no envio\.

# Estrutura da História

Toda História de Usuário deverá seguir a seguinte estrutura conceitual:

- Cabeçalho *\(Opcional; somente em arquivos Markdown mantidos em repositório\)*
- Objetivo
- Contexto *\(Opcional\)*
- História de Usuário
- Interface \(UI/UX\) *\(Opcional\)*
- Fluxo *\(Opcional\)*
- Regras de Negócio
- Dependências *\(Opcional\)*
- Impactos *\(Opcional\)*
- Referências Técnicas *\(Opcional\)*
- Critérios de Aceite

A ordem das seções deve ser preservada quando elas forem utilizadas\.

Cada seção principal utilizada na História de Usuário deve ser separada da próxima por uma linha horizontal Markdown \(`\-\-\-`\)\. A primeira seção deve ser `\# Objetivo`, sem título antes dela\.

As seções opcionais somente devem aparecer quando atenderem aos<br>critérios definidos em **Seções Opcionais**\.

# Cabeçalho

## Objetivo

Guardar os metadados que permitem ao arquivo da História de Usuário interagir com outras aplicações e processos, como a sincronização com uma ferramenta de gestão\.

## Diretrizes

1. O cabeçalho existe **somente em arquivos Markdown mantidos em repositório**\. Ele não faz parte do texto da História: não é copiado para a descrição quando a História é enviada a outra ferramenta e **não é escrito quando a História é criada diretamente nela** \(Jira, GitLab ou outra\)\. Nesse caso, as informações correspondentes ficam nos campos próprios da ferramenta, como a chave do item, o épico pai e os componentes\.
2. É escrito no formato *front matter* YAML, no início do arquivo, entre duas linhas `---`, antes da seção Objetivo\. Não é uma seção da História e não conta como a primeira seção\.
3. **Os campos variam conforme o uso da História\.** Cada projeto define, na documentação da pasta onde as Histórias ficam \(por exemplo, um `README.md`\), quais campos utiliza, o que cada um significa e quais valores aceita\.
4. O conjunto de campos evolui com o tempo: quando a História passar a interagir com outra aplicação ou processo, os campos necessários são acrescentados; quando uma integração deixar de existir, seus campos são retirados\.
5. Quando a História não interage com nenhuma aplicação ou processo, **o cabeçalho é omitido**\.
6. Os campos são os mesmos das Histórias e dos Épicos do projeto \(ver o [Standard para Escrita de Épico](Standard-para-Escrita-de-Epico.md)\), salvo quando o projeto definir diferente\. As regras sobre relações, formato dos valores e informações de outras ferramentas também são as do Standard para Escrita de Épico\.

## Campos em uso: sincronização com a ferramenta de gestão

Este é o conjunto adotado quando a História é sincronizada com uma ferramenta de gestão \(Jira, GitLab ou outra\), para manter o arquivo do repositório e o item da ferramenta iguais, com o texto alterado somente no repositório\. Os nomes dos campos e os valores fixos são em inglês em qualquer projeto, porque quem os lê são os scripts e a IA; o conteúdo (título, fontes, nomes de componentes) fica no idioma do projeto. Projeto que já usa outro nome para um campo \(por exemplo, `jira` no lugar de `key`\) mantém o nome e o registra na sua configuração\.

```
---
id: E05-H03-M
title: Editar pedido
depends_on: [E05-H01]
status: in review
open_questions: false
sources: [Pedido.RE004, Fluxo de Pedido §5]
priority: Medium
key: PRJ-123
components: [App Mobile]
sync: new
synced_at:
---
```

| Campo | Função | Valores |
|---|---|---|
| `id` | Identificador estável da História no projeto, formado pelo identificador do Épico e o número da História\. Usado nos nomes de arquivo, nos índices e nas citações\. Não muda e não é reaproveitado quando a História é retirada\. | Identificador do Épico, hífen, `H` e dois dígitos, por exemplo `E05-H03`\. Quando o projeto tem uma História por componente, acrescenta o sufixo do componente: `E05-H03-M`\. |
| `title` | Nome da História\. É o título do item na ferramenta \(no Jira, *Summary*\)\. | Texto curto, conforme a seção Título da História\. |
| `depends_on` | Histórias ou Épicos que precisam estar concluídos antes desta\. Na ferramenta, vira o vínculo de dependência \(no Jira, "is blocked by"\)\. Dependências externas \(serviços, integrações, decisões\) continuam na seção Dependências do texto\. | Lista de identificadores\. |
| `status` | Situação da escrita do texto\. Só o que está `validated` é enviado à ferramenta\. Não vai para a ferramenta\. | `planned` \(prevista, só com o cabeçalho\), `draft`, `in review`, `validated` ou `removed` \(retirada: fica o cabeçalho, para o número não ser reaproveitado\)\. |
| `open_questions` | Indica que a História tem dúvida em aberto registrada no texto\. Não vai para a ferramenta\. | `true` ou `false`\. |
| `sources` | Regras e documentos de onde vêm as regras da História, para localizar as Histórias afetadas quando uma regra mudar\. Não vai para a ferramenta\. | Lista de citações pelo nome do arquivo, sem `.md`, por exemplo `Entity-Organizacao.RE010` ou `interface-patterns §7`\. |
| `priority` | Prioridade de criação do item na ferramenta\. Opcional\. Vem da fila do que vai virar backlog, quando o projeto tem uma\. Depois de criado o item, vale a prioridade da ferramenta, e o arquivo não a sobrescreve\. Mudar não torna o item `pending`\. | `High`, `Medium` ou `Low`; omitido quando não definida\. |
| `type` | Tipo do item na ferramenta\. Opcional\. Usado só na criação\. Serve para a História que corrige um defeito ir como bug\. Mudar não torna o item `pending`\. | `story` \(padrão, omitido\) ou `bug`\. |
| `key` | Identificador do item correspondente na ferramenta, que liga o arquivo ao item\. Preenchido na volta do primeiro envio\. | Vazio até o item ser criado; depois, a chave, por exemplo `PRJ-123`\. |
| `components` | Componente em que a História é feita, com o mesmo nome cadastrado na ferramenta\. A divisão é do projeto; quando cada componente tem a sua História, a lista tem um item só\. História que vale para todos os componentes \(por exemplo, uma regra sem tela\) não tem componente\. | Lista definida pelo projeto\. |
| `sync` | Situação da sincronização entre o arquivo e a ferramenta\. Mudar o texto, o `title`, os `components` ou o `depends_on` torna o item `pending`; mudar `status`, `open_questions` ou `sources`, não\. | `new`: ainda não enviada\. `pending`: mudou depois do último envio\. `ok`: igual à ferramenta\. |
| `synced_at` | Data e hora do último envio à ferramenta\. | Vazio até o primeiro envio; depois, a data e a hora com o fuso, por exemplo `2026-01-31T14:05:00-03:00`\. |
| `tool_status` | Situação da História na ferramenta: a categoria do status e o nome da coluna da equipe\. Preenchido só pelo envio ou pela consulta à ferramenta, nunca à mão\. Decide o que acontece quando a definição muda: História em desenvolvimento ou pronta não é reescrita \(é a foto do momento\)\. | Vazio até o primeiro envio; depois, `To Do`, `In Progress` ou `Done` com a coluna, por exemplo `In Progress (Doing)`\. |

O Épico pai não é um campo do cabeçalho: já está no identificador \(`E05-H03-M` pertence a `E05`\) e, na ferramenta, vai para o campo de vínculo com o épico \(no Jira, *parent*\)\.

# Objetivo

## Objetivo

Descrever de forma clara e objetiva a finalidade da funcionalidade,<br>evidenciando o problema de negócio que ela resolve ou o valor que<br>entrega aos usuários e à organização\.

O Objetivo deve permitir que qualquer leitor compreenda a razão da<br>existência da História de Usuário antes de conhecer seus detalhes<br>funcionais\.

## Diretrizes para geração

1. Deve ser escrito em linguagem de negócio\.
2. Deve descrever a finalidade da funcionalidade, e não sua<br>implementação\.
3. Deve responder, de forma implícita ou explícita:
    - Qual problema esta funcionalidade resolve?
    - Qual valor ela entrega?
4. Deve ser claro, objetivo e conciso\.
5. Deve possuir, preferencialmente, entre **1 e 2 parágrafos**\.
6. Deve apresentar apenas as informações necessárias para compreender a<br>finalidade da funcionalidade\.
7. Deve manter coerência com a História de Usuário\.
8. Deve explicar a finalidade em nível de negócio, sem simplesmente<br>repetir o campo **Para** da História de Usuário\.

## Restrições

O Objetivo **não deve**:

- descrever regras de negócio;
- descrever o fluxo da funcionalidade;
- antecipar critérios de aceite;
- conter detalhes de implementação técnica;
- mencionar APIs, banco de dados, frameworks ou tecnologias, exceto<br>quando fizerem parte do domínio do negócio;
- repetir informações que serão descritas nas demais seções da<br>História\.

## Exemplo

### Correto

Permitir que o gestor adicione novos livros ao catálogo, possibilitando sua<br>disponibilização para empréstimo aos leitores\. A funcionalidade visa<br>centralizar o gerenciamento dos livros do acervo,<br>garantindo maior controle operacional e reduzindo atividades manuais\.

### Incorreto

Esta tela terá um botão **Adicionar**, que abrirá um formulário contendo<br>os campos Título, Autor e ISBN\. Após clicar em Salvar, será<br>chamada a API de cadastro do livro\.

# Contexto

## Objetivo

Fornecer ao leitor o conhecimento de negócio necessário para compreender<br>a História de Usuário, descrevendo conceitos, processos, cenários ou<br>características do domínio do cliente que sejam relevantes para o<br>entendimento da funcionalidade\.

O Contexto deve apresentar o ambiente de negócio onde a funcionalidade<br>está inserida\.

## Diretrizes para geração

1. A seção é opcional\.
2. Deve ser utilizada somente quando o leitor, sem conhecimento prévio<br>específico do domínio, não conseguir compreender adequadamente a<br>necessidade descrita na História\.
3. Deve descrever o domínio de negócio e não a funcionalidade que será<br>implementada\.
4. Pode apresentar conceitos, processos, cenários ou características do<br>negócio relevantes para o entendimento da História\.
5. Deve utilizar linguagem de negócio, evitando termos técnicos sempre<br>que possível\.
6. Deve ser claro, objetivo e conciso\.
7. Deve conter apenas as informações necessárias para contextualizar a<br>funcionalidade\.
8. Deve manter coerência com o Objetivo da História\.

## Restrições

O Contexto **não deve**:

- descrever a funcionalidade que será implementada;
- definir regras de negócio;
- descrever fluxos de utilização;
- antecipar critérios de aceite;
- conter detalhes de implementação técnica;
- repetir informações já descritas no Objetivo;
- conter decisões ou comportamentos específicos da funcionalidade;
- ser incluído apenas porque o domínio possui conceitos complexos\.

## Exemplos

### Correto

O sistema permite que bibliotecas disponibilizem livros aos seus<br>leitores\. Cada biblioteca mantém um catálogo próprio de livros, utilizado<br>nas operações de empréstimo, devolução, reserva e consulta de<br>disponibilidade\.

### Correto

As bibliotecas organizam o acervo em coleções\. Cada coleção reúne livros<br>de um mesmo tema e tem regras próprias de empréstimo, como o prazo de<br>devolução, a quantidade por leitor e a possibilidade de reserva\.

### Incorreto

Ao selecionar a opção **Adicionar Livro**, o sistema deverá abrir uma<br>tela para cadastro do livro\.

> Motivo: descreve a funcionalidade\.

### Incorreto

Somente gestores poderão cadastrar livros\.

> Motivo: define uma regra de negócio\.

### Incorreto

O sistema deverá consultar a API de catálogo para validar o ISBN\.

> Motivo: descreve uma implementação técnica\.

# História de Usuário

## Objetivo

Descrever, de forma concisa, a necessidade do usuário por meio do padrão<br>clássico de História de Usuário, evidenciando quem necessita da<br>funcionalidade, o que deseja realizar e qual valor espera obter\.

O User Story Statement deve representar a necessidade de negócio que<br>motivou a criação da História de Usuário\.

## Diretrizes para geração

1. A seção é obrigatória\.
2. Deve seguir obrigatoriamente a estrutura:
    - **Como**…
    - **Quero**…
    - **Para**…
3. O campo **Como** deve identificar o ator ou perfil de usuário que<br>possui a necessidade\.
4. O campo **Quero** deve descrever a capacidade funcional desejada\.
5. O campo **Para** deve descrever o benefício ou valor esperado com a<br>funcionalidade\.
6. Deve utilizar linguagem de negócio\.
7. Deve ser clara, objetiva e concisa\.
8. Deve representar uma única necessidade\.
9. Deve manter coerência com o Objetivo da História\.
10. O campo **Para** deve expressar o benefício de forma objetiva, sem<br>simplesmente repetir o Objetivo\.

## Restrições

O User Story Statement **não deve**:

- descrever regras de negócio;
- descrever fluxos;
- conter critérios de aceite;
- conter detalhes de implementação técnica;
- mencionar APIs, banco de dados, frameworks ou tecnologias, exceto<br>quando fizerem parte do domínio do negócio;
- conter mais de uma necessidade na mesma declaração\.

## Exemplo

### Correto

**Como** gestor da biblioteca`&amp;amp;lt;br&amp;amp;gt;`\{=html\}**Quero**<br>adicionar novos livros ao catálogo da biblioteca`&amp;amp;lt;br&amp;amp;gt;`\{=html\}**Para**<br>disponibilizá\-los para empréstimo aos leitores\.

### Incorreto

**Como** gestor`&amp;amp;lt;br&amp;amp;gt;`\{=html\}**Quero** adicionar, editar e remover<br>livros`&amp;amp;lt;br&amp;amp;gt;`\{=html\}**Para** administrar o sistema\.

> Motivo: descreve múltiplas capacidades funcionais\.

### Incorreto

**Como** gestor`&amp;amp;lt;br&amp;amp;gt;`\{=html\}**Quero** cadastrar um livro chamando a API<br>de cadastro`&amp;amp;lt;br&amp;amp;gt;`\{=html\}**Para** gravar os dados no banco\.

> Motivo: descreve implementação técnica\.

# Interface \(UI/UX\)

## Objetivo

Apresentar as especificações da interface da funcionalidade, incluindo<br>referências visuais, orientações de experiência do usuário \(UX\), layout,<br>comportamento dos componentes e demais informações relacionadas à<br>interação do usuário com a funcionalidade\.

A seção pode conter imagens, links para protótipos, descrições textuais<br>e especificações dos componentes da interface que auxiliem na<br>compreensão da funcionalidade e orientem sua implementação\.

## Diretrizes para geração

1. A seção é opcional\.
2. Deve ser incluída somente quando houver necessidade relevante de<br>especificar ou complementar a interface da funcionalidade\.
3. Pode conter imagens, links para protótipos ou descrições textuais\.
4. Quando houver wireframes, mockups ou protótipos, suas referências<br>devem ser apresentadas nesta seção\.
5. Quando necessário, podem ser descritas orientações de layout,<br>usabilidade ou design que não estejam evidentes na representação<br>visual\.
6. Podem ser especificadas características e comportamentos doscomponentes da interface, tais como:
    - obrigatoriedade;
    - valores padrão;
    - formato de entrada;
    - tamanho mínimo ou máximo;
    - máscaras;
    - transformações automáticas;
    - validações funcionais;
    - estados dos componentes;
    - mensagens apresentadas ao usuário;
    - comportamento de botões, tabelas, listas, abas e demais<br>elementos da interface\.
7. As especificações dos componentes devem ser organizadas por elemento<br>da interface sempre que aplicável\.
8. As descrições devem ser claras, objetivas e restritas aos aspectos<br>de apresentação e interação\.
9. As orientações descritas devem complementar, e não substituir, o<br>wireframe ou protótipo\.
10. Regra de tela \(RT\) aplicável é descrita aqui com a origem entre parênteses, por exemplo *\(Cadastro-Contrato.RT02\)*\. Quando uma especificação de interface representar uma condição ou<br>restrição de negócio, a regra deverá ser registrada também em<br>**Regras de Negócio**, como RU\.

## Restrições

A seção **não deve**:

- descrever regras de negócio como se fossem apenas especificações de<br>interface;
- descrever fluxos da funcionalidade;
- conter critérios de aceite;
- descrever detalhes de implementação técnica;
- repetir informações já descritas em outras seções;
- descrever decisões ou políticas de negócio que não estejam<br>relacionadas ao comportamento da interface\.

## Orientação para geração por IA

Quando a IA não possuir acesso a wireframes, imagens ou protótipos<br>fornecidos pelo usuário, ela **não deve criar, imaginar ou interpretarelementos visuais não informados**\.

Quando existirem informações suficientes na História de Usuário, a IA<br>poderá especificar componentes da interface e seus comportamentos<br>funcionais\.

Na ausência de informações suficientes para justificar a inclusão da<br>seção, a seção deverá ser omitida\.

## Exemplos

### Correto

Campo **Nome** centralizado horizontalmente na página\.

O botão **Salvar** deve permanecer fixo no rodapé da tela\.

O gráfico deve ocupar toda a largura disponível da área de conteúdo\.

Exibir o saldo em destaque utilizando fonte maior que as demais<br>informações\.

### Correto

#### Campo Nome

- Obrigatório\.
- Máximo de 120 caracteres\.
- Converter automaticamente todas as letras para maiúsculas\.
- Não permitir acentuação\.
- Não permitir o caractere "ç"\.

### Correto

#### Campo Data de Nascimento

- Obrigatório\.
- Formato DD/MM/AAAA\.
- Não permitir datas futuras\.

### Incorreto

Somente gestores poderão visualizar o botão **Salvar**\.

> Motivo: regra de negócio\.

### Incorreto

Ao clicar em **Salvar**, deverá chamar a API `/books`\.

> Motivo: implementação técnica\.

# Fluxo

## Objetivo

Apresentar o fluxo da funcionalidade, descrevendo a sequência de<br>interações, etapas e decisões relevantes para facilitar a compreensão do<br>comportamento esperado\.

O Fluxo pode ser representado por diagramas, imagens, links para<br>ferramentas de documentação ou descrições textuais\.

## Diretrizes para geração

1. A seção é opcional\.
2. Deve ser incluída somente quando a sequência de etapas, decisões,<br>caminhos alternativos ou exceções for relevante para o entendimento<br>da funcionalidade\.
3. Pode conter imagens, diagramas, fluxogramas, BPMN, UML, links para<br>ferramentas de documentação ou descrições textuais\.
4. Quando houver um diagrama ou fluxo documentado externamente, sua<br>referência deve ser apresentada nesta seção\.
5. Quando necessário, pode ser descrita a sequência lógica das etapas<br>da funcionalidade\.
6. Pode representar fluxo principal, fluxos alternativos e cenários de<br>exceção\.
7. A descrição do fluxo deve utilizar linguagem de negócio e ser de<br>fácil compreensão\.
8. O fluxo deve representar sequência de ações e decisões, sem detalhar<br>regras de negócio ou implementação técnica\.
9. Deve complementar as demais seções da História de Usuário\.

## Restrições

A seção **não deve**:

- definir regras de negócio;
- conter critérios de aceite;
- descrever detalhes de implementação técnica;
- repetir integralmente o conteúdo das Regras de Negócio;
- descrever elementos de interface que pertençam à seção Interface<br>\(UI/UX\)\.

## Orientação para geração por IA

Quando a IA não possuir acesso a diagramas, imagens ou referências<br>externas fornecidas pelo usuário, ela **não deve criar ou imaginarfluxos visuais**\.

Quando solicitado pelo usuário, a IA poderá descrever o fluxo em formato<br>textual, desde que existam informações suficientes para isso\.

Na ausência de informações suficientes para justificar a inclusão da<br>seção, a seção deverá ser omitida\.

## Exemplos

### Correto

1. O gestor acessa o catálogo de livros\.
2. Seleciona a opção para adicionar um novo livro\.
3. Informa os dados do livro\.
4. Confirma a operação\.
5. O livro passa a integrar o catálogo da biblioteca\.

### Correto

Fluxograma disponível em:

\[Referência ao fluxo\]

### Incorreto

O usuário somente poderá cadastrar livros caso possua o perfil Gestor\.

> Motivo: regra de negócio\.

### Incorreto

Ao confirmar a operação, o sistema deverá chamar a API `/books` e<br>persistir os dados no banco\.

> Motivo: implementação técnica\.

# Regras de Negócio

## Objetivo

Documentar, de forma objetiva e estruturada, as regras de negócio que<br>governam o comportamento da funcionalidade\.

Cada regra deve representar uma decisão, restrição, condição ou política<br>do negócio relevante para a capacidade funcional especificada,<br>permitindo sua identificação, implementação e validação de forma<br>independente\.

## Abrangência das Regras de Negócio

Toda História de Usuário deve conter as **Regras de Negócio que tenhamaplicação direta à capacidade funcional especificada**,<br>independentemente da origem da regra\.

Ao elaborar uma História de Usuário, a IA deverá levantar as regras<br>aplicáveis nas diferentes fontes de conhecimento do projeto, incluindo,<br>quando disponíveis:

- Definições Funcionais de Entidades;
- PRD;
- Requisitos Funcionais;
- outras Histórias de Usuário relacionadas;
- documentos de Regras de Negócio;
- especificações funcionais;
- decisões de negócio formalmente documentadas;
- referências de UI/UX, quando evidenciarem uma regra de negócio\.

A IA deverá **levantar amplamente as regras nas fontes disponíveis, masselecionar restritamente as regras que devem ser incorporadas àHistória**\.

A existência de uma regra em uma dessas fontes **não significa, por sisó, que ela deva ser incluída na História**\.

A regra deverá ser incluída somente quando possuir **efeito direto sobrea capacidade funcional especificada**\.

### Aplicação Direta da Regra

Uma Regra de Negócio possui aplicação direta quando sua existência<br>influencia pelo menos uma das seguintes características da<br>funcionalidade:

- possibilidade de execução da funcionalidade;
- condições para sua execução;
- comportamento da funcionalidade;
- resultado produzido pela funcionalidade;
- dados que devem ser apresentados ou considerados;
- estado ou classificação que a funcionalidade deve apresentar;
- validações necessárias para sua execução;
- critérios necessários para sua compreensão ou validação\.

Uma regra que não produza nenhum desses efeitos **não deve ser incluídana História**, mesmo que esteja relacionada à mesma entidade, processo<br>ou domínio de negócio\.

### Regras de Outras Funcionalidades

Não devem ser incluídas na História regras que:

- governem outra funcionalidade;
- governem outro processo de negócio;
- representem uma consequência posterior à execução da funcionalidade;
- sejam aplicáveis somente ao cadastro, edição, exclusão, encerramento<br>ou acesso quando a História não tratar dessas capacidades;
- estejam relacionadas ao mesmo domínio, mas não alterem o<br>comportamento da funcionalidade especificada\.

Por exemplo, uma História de Usuário para **Consultar Contratos** não<br>deve incorporar regras que governem cadastro, edição ou encerramento de<br>Contratos, nem regras de bloqueio de acesso da Empresa Contratante ou de<br>seus Usuários, salvo quando essas regras tiverem efeito direto sobre a<br>capacidade de consulta\.

### Autossuficiência da História

A seção **Regras de Negócio** deve reunir as regras de negócio<br>diretamente aplicáveis à funcionalidade de forma suficiente para que a<br>História possa ser compreendida, implementada e validada sem que o<br>leitor precise consultar outras fontes para descobrir regras que<br>governam aquela funcionalidade\.

A autossuficiência da História **não significa reproduzir todas asregras do domínio ou das entidades envolvidas**\.

A História deve ser autossuficiente em relação às regras que possuem<br>aplicação direta à capacidade funcional especificada\.

### Relação com as Fontes Originais

A inclusão de uma regra na História de Usuário **não implica sua remoçãoda fonte original**\.

Quando uma regra for permanente de uma Entidade, ela deve continuar<br>documentada na Definição Funcional da Entidade\.

Quando uma regra estiver definida no PRD ou em outro artefato de<br>negócio, ela deve continuar documentada em sua fonte de origem\.

A História de Usuário deve reproduzir as regras diretamente aplicáveis à<br>funcionalidade, preservando simultaneamente as fontes originais de<br>conhecimento do negócio\.

Essa duplicação é **intencional e funcional** quando necessária para<br>tornar a História autossuficiente em relação à sua capacidade funcional\.

### Identificação das Regras Aplicáveis

Antes de gerar a seção **Regras de Negócio**, a IA deverá:

1. identificar as entidades, processos e conceitos envolvidos na<br>funcionalidade;
2. levantar as regras existentes nas fontes disponíveis;
3. avaliar a relação de cada regra com a capacidade funcional<br>especificada;
4. incluir somente as regras que possuam aplicação direta à<br>funcionalidade;
5. excluir regras que apenas estejam relacionadas ao mesmo domínio,<br>entidade ou processo, mas governem outra capacidade\.

### Critério de Aplicabilidade

Antes de incluir uma Regra de Negócio na História, a IA deverá<br>responder:

> **Esta regra altera diretamente o que esta funcionalidade permitefazer, como ela se comporta, o que ela apresenta, o resultado queproduz ou as condições necessárias para sua execução e validação?**

Se a resposta for **sim**, a regra deverá ser incluída\.

Se a resposta for **não**, a regra não deverá ser incluída apenas por<br>estar relacionada à entidade, ao processo ou ao domínio da<br>funcionalidade\.

### Consolidação de Regras

Quando a mesma regra estiver presente em mais de uma fonte, a IA deverá:

1. identificar que se trata da mesma regra;
2. representá\-la uma única vez na História;
3. utilizar uma formulação clara e consistente;
4. preservar a regra nas fontes originais correspondentes;
5. sinalizar eventual conflito entre fontes, em vez de escolher uma<br>versão por suposição\.

### Conflito entre Fontes

Quando duas ou mais fontes apresentarem regras conflitantes aplicáveis à<br>funcionalidade, a IA não deverá escolher uma versão por inferência ou<br>preferência\.

O conflito deverá ser sinalizado para decisão de negócio antes da<br>finalização da História\.

### Regra Fundamental

> **A IA deve levantar amplamente as regras nas fontes disponíveis eselecionar somente as regras que tenham aplicação direta à capacidadefuncional da História\.**

**A fonte original preserva o conhecimento do negócio; a História deUsuário reúne as regras diretamente aplicáveis à sua funcionalidade\.**

## Diretrizes para geração

1. A seção é obrigatória\.
2. Todas as regras devem ser identificadas por um código sequencial da História no<br>formato **RU01**, **RU02**, **RU03**… \(em projetos em inglês, **UR01**\), e terminar com a origem entre parênteses: a regra da definição que reproduzem, por exemplo *\(Contrato.RE003\)*, *\(RN002\)* ou *\(Cadastro-Contrato.RT01\)*\. O prefixo próprio evita confundir a regra da História com as regras da definição; a origem alimenta o campo `fontes`\. Projetos que já numeram de outro jeito \(por exemplo, `RN001`\) mantêm e registram na sua configuração\.
3. Cada regra deve iniciar obrigatoriamente pelo seu identificador,<br>seguido de hífen \(`\\\\\\\-`\)\.
4. Cada regra deve representar apenas uma única regra de negócio\.
5. As regras devem ser escritas em linguagem de negócio\.
6. Devem ser claras, objetivas e concisas\.
7. Cada regra deve conter apenas as informações necessárias para sua<br>compreensão\.
8. Sempre que possível, cada regra deve ser composta por uma única<br>frase\.
9. Quando necessário, poderá ser utilizada mais de uma frase, desde que<br>represente uma única regra de negócio\.
10. As regras devem ser apresentadas uma abaixo da outra, respeitando<br>sua numeração sequencial\.
11. Devem ser incluídas somente as regras que tenham aplicação direta à<br>capacidade funcional especificada\.

## Restrições

As Regras de Negócio **não devem**:

- descrever fluxos da funcionalidade;
- conter critérios de aceite;
- descrever detalhes de implementação técnica;
- mencionar APIs, banco de dados, frameworks ou tecnologias, exceto<br>quando fizerem parte do domínio do negócio;
- conter múltiplas decisões de negócio em uma única regra;
- repetir informações já descritas em outras regras;
- ser incluídas apenas porque pertencem à mesma entidade, processo ou<br>domínio da funcionalidade;
- descrever regras que governem exclusivamente outra capacidade<br>funcional\.

## Exemplos

### Corretos

RU01 \- Apenas gestores poderão cadastrar livros\. *\(Livro.RE001\)*

RU02 \- O livro deverá pertencer a uma categoria aceita pela<br>biblioteca\. *\(RN004\)*

RU03 \- Cada livro poderá ser cadastrado apenas uma única vez na<br>biblioteca\. *\(Livro.RE002\)*

RU04 \- Um livro em restauração não poderá ser disponibilizado para empréstimo\. *\(Livro.RE005\)*

### Exemplo de seleção de regras

Para uma História **Consultar Contratos**:

**Incluir:**

RU01 \- Uma Empresa Contratante pode possuir diferentes Contratos ao<br>longo de sua relação comercial com a empresa\. *\(Contrato.RE005\)*

RU02 \- Um Contrato é considerado vigente quando a data atual estiver<br>dentro do seu período de vigência\. *\(Contrato.RE006\)*

**Não incluir:**

- regras sobre sobreposição de Contratos;
- regras sobre quantidade mínima de licenças;
- regras sobre encerramento de Contrato;
- regras sobre bloqueio de acesso da Empresa Contratante\.

As regras não incluídas continuam válidas em suas respectivas fontes,<br>mas governam outras capacidades e não possuem aplicação direta à<br>consulta\.

### Incorreto

RU01 \- Apenas gestores poderão cadastrar livros e o livro deverá possuir<br>exemplar físico e também deverá ser gravado no banco de dados\.

> Motivo: reúne múltiplas regras de negócio e um detalhe de<br>implementação na mesma regra\.

### Incorreto

RU01 \- Ao confirmar o cadastro, o sistema deverá chamar a API `/books`\.

> Motivo: descreve implementação técnica\.

### Incorreto

RU01 \- O usuário clica em Adicionar, informa os dados e confirma o<br>cadastro\.

> Motivo: descreve um fluxo da funcionalidade\.

# Dependências

## Objetivo

Documentar as dependências necessárias para o desenvolvimento,<br>implantação ou funcionamento da História de Usuário\.

As dependências podem envolver outras funcionalidades, histórias,<br>épicos, sistemas, serviços, integrações, componentes ou decisões que<br>precisem existir previamente ou em conjunto\.

## Diretrizes para geração

1. A seção é opcional\.
2. Deve ser incluída somente quando uma dependência relevante afetar a<br>implementação ou funcionamento da História\.
3. Devem ser descritas apenas dependências relevantes\.
4. Cada dependência aponta para algo identificado: uma História, um Épico ou algo externo \(sistema, serviço, integração\)\. O que será construído antes é citado pela História ou pelo Épico correspondente\.
5. As dependências devem ser objetivas e descritas em formato de lista\.
6. Cada dependência deve representar um único item\.
7. A IA deve registrar somente dependências explicitamente informadas<br>ou claramente identificáveis a partir do contexto disponível\.
8. A IA não deve presumir ou criar dependências\.
9. **Falta de definição não é dependência\.** Se a História depende de algo que o produto ainda não definiu, a definição vem primeiro, e a História espera\. Depender de algo já definido e ainda não construído é normal\.

## Restrições

A seção **não deve**:

- descrever regras de negócio;
- descrever fluxo da funcionalidade;
- conter critérios de aceite;
- descrever atividades do plano de implementação;
- listar tarefas técnicas;
- descrever riscos ou impactos\.

## Exemplos

### Corretos

DEP01 \- O Token Token\-2022 deve estar criado\.

DEP02 \- O Permission Registry deve estar implantado\.

DEP03 \- A História US\-021 deve estar concluída\.

DEP04 \- A integração com a API do Banco deve estar disponível\.

### Incorreto

DEP01 \- O cadastro de leitores precisa existir\.

> Motivo: não aponta para nada\. Se o cadastro está definido, cite a História ou o Épico dele; se não está, defina\-o antes de escrever a História\.

### Incorreto

DEP01 \- Apenas gestores poderão cadastrar livros\.

> Motivo: regra de negócio\.

### Incorreto

DEP01 \- O usuário acessa a tela e informa os dados\.

> Motivo: fluxo da funcionalidade\.

### Incorreto

DEP01 \- Desenvolver endpoint para cadastro de livros\.

> Motivo: tarefa de implementação\.

# Impactos

## Objetivo

Documentar os impactos que a implementação da História de Usuário poderá<br>causar em funcionalidades, módulos, processos, sistemas, integrações,<br>usuários ou documentação existente\.

A identificação dos impactos auxilia no planejamento e na avaliação dos<br>efeitos da mudança sobre o produto\.

## Diretrizes para geração

1. A seção é opcional\.
2. Deve ser incluída somente quando houver impacto relevante conhecido<br>ou claramente identificável\.
3. Devem ser registrados apenas impactos conhecidos ou claramente<br>identificáveis\.
4. Os impactos devem ser apresentados em formato de lista\.
5. Cada impacto deve representar uma única alteração ou consequência da<br>implementação\.
6. Sempre que possível, deve ser indicada a funcionalidade, módulo,<br>sistema ou artefato impactado\.
7. A IA não deve presumir impactos que não estejam explicitamente<br>informados ou que não possam ser inferidos de forma consistente\.

## Restrições

A seção **não deve**:

- descrever regras de negócio;
- descrever fluxos da funcionalidade;
- conter critérios de aceite;
- listar dependências;
- descrever tarefas de implementação ainda não relacionadas a um<br>impacto;
- registrar riscos ou decisões técnicas\.

## Exemplos

### Corretos

IMP01 \- Atualizar a tela de Cadastro de Livros\.

IMP02 \- Ajustar a listagem de livros para exibir o novo campo\.

IMP03 \- Atualizar a documentação funcional da operação\.

IMP04 \- Revisar os testes automatizados relacionados ao cadastro de<br>livros\.

### Incorreto

IMP01 \- O livro deverá possuir um ISBN único\.

> Motivo: regra de negócio\.

### Incorreto

IMP01 \- A funcionalidade depende da API do Banco\.

> Motivo: dependência\.

### Incorreto

IMP01 \- O usuário informa os dados e confirma o cadastro\.

> Motivo: fluxo da funcionalidade\.

# Referências Técnicas

## Objetivo

Registrar referências, orientações e informações técnicas relevantes que<br>auxiliem na implementação da História de Usuário, complementando sua<br>especificação funcional sem substituir a documentação técnica do<br>projeto\.

As Referências Técnicas destinam\-se a direcionar o desenvolvedor para<br>documentações, padrões, APIs, arquiteturas, bibliotecas, especificações<br>ou outras informações técnicas relacionadas à funcionalidade\.

## Diretrizes para geração

1. A seção é opcional\.
2. Deve ser incluída somente quando houver referência técnica relevante<br>para a implementação da História\.
3. Devem ser registradas apenas referências ou orientações técnicas<br>relevantes\.
4. As referências devem ser apresentadas em formato de lista\.
5. Cada item deve representar uma única referência ou orientação<br>técnica\.
6. Sempre que possível, devem ser informados links, identificadores ou<br>nomes dos documentos técnicos relacionados\.
7. A IA deverá registrar apenas referências técnicas explicitamente<br>informadas ou claramente identificáveis a partir do contexto<br>disponível\.
8. A IA não deve criar referências técnicas que não tenham sido<br>fornecidas ou identificadas\.

## Restrições

A seção **não deve**:

- descrever regras de negócio;
- descrever fluxos da funcionalidade;
- conter critérios de aceite;
- especificar tarefas de desenvolvimento;
- substituir a documentação técnica detalhada;
- conter decisões de negócio\.

## Exemplos

### Corretos

REF01 \- Utilizar o programa Token\-2022 da Solana\.

REF02 \- Consultar a ADR\-015 \- Estratégia de Cache\.

REF03 \- API RPC: Helius\.

REF04 \- Documentação OpenAPI Partner API v2\.

REF05 \- Fluxo técnico disponível no Miro: Arquitetura do catálogo\.

### Incorreto

REF01 \- Apenas gestores poderão cadastrar livros\.

> Motivo: regra de negócio\.

### Incorreto

REF01 \- O usuário informa os dados e confirma o cadastro\.

> Motivo: fluxo da funcionalidade\.

### Incorreto

REF01 \- O campo Nome é obrigatório\.

> Motivo: especificação da interface\.

### Incorreto

REF01 \- Desenvolver o endpoint de cadastro de livros\.

> Motivo: tarefa de implementação\.

# Critérios de Aceite

## Objetivo

Definir as condições que deverão ser atendidas para que a História de Usuário seja considerada implementada e aceita\.

Os Critérios de Aceite estabelecem os comportamentos e resultados esperados da funcionalidade, servindo como base para validação funcional, homologação e elaboração de casos de teste\.

## Diretrizes para geração

1. A seção é obrigatória\.
2. Todos os critérios devem ser identificados por um código sequencial no formato **CA01**, **CA02**, **CA03**…
3. Cada critério deve ser apresentado como um título de nível **H3**, no formato **CA01 — Título do critério**\.
4. O título do critério deve resumir de forma clara e objetiva a condição ou comportamento que será validado\.
5. Cada critério deve obrigatoriamente utilizar a estrutura:
    - **Dado** — condição ou contexto inicial necessário para a validação;
    - **Quando** — ação, evento ou condição que desencadeia o comportamento;
    - **Então** — comportamento ou resultado esperado do sistema\.
6. Os termos **Dado**, **Quando** e **Então** devem ser apresentados em negrito\.
7. Cada elemento \(**Dado**, **Quando** e **Então**\) deve ser apresentado em uma linha separada\.
8. Cada critério deve representar uma única condição de aceite\.
9. Os critérios devem ser escritos em linguagem clara, objetiva e verificável\.
10. O **Então** deve descrever um comportamento ou resultado observável que permita determinar objetivamente se a condição foi atendida\.
11. Quando necessário, poderão ser utilizados elementos adicionais, como **E** ou **Mas**, desde que permaneçam vinculados à mesma condição de aceite\.
12. Os critérios devem ser apresentados em sequência numérica\.
13. Os Critérios de Aceite podem validar regras de negócio, comportamento de interface, fluxos, validações, resultados esperados e demais condições relevantes da História\.

## Restrições

Os Critérios de Aceite **não devem**:

- apenas repetir uma regra de negócio sem transformá\-la em condição verificável;
- especificar detalhes de implementação técnica;
- descrever tarefas de desenvolvimento;
- repetir integralmente outras seções da História;
- definir padrões gerais de qualidade aplicáveis a todas as histórias;
- substituir a Definition of Done da equipe;
- combinar condições de aceite independentes em um único critério\.

## Definition of Done

Os Critérios de Aceite são específicos da História de Usuário\.

Eles não devem incluir requisitos gerais de qualidade ou processo aplicáveis a todas as entregas, tais como:

- realização de Code Review;
- execução de testes unitários;
- cobertura mínima de testes;
- aprovação de deploy;
- publicação em determinado ambiente;
- padrões gerais de código;
- documentação técnica obrigatória para todas as histórias\.

Esses requisitos devem ser tratados pela **Definition of Done \(DoD\)** ou pelos processos e padrões gerais da equipe\.

## Orientação para geração por IA

A IA deverá gerar os Critérios de Aceite a partir das Regras de Negócio, da Interface \(UI/UX\), dos Fluxos e das demais informações disponíveis na História de Usuário\.

Os critérios deverão ser objetivos, independentes e verificáveis, permitindo validar que a funcionalidade atende ao comportamento esperado\.

A IA deve evitar transformar cada detalhe da História em um critério de aceite\. Somente condições relevantes para determinar se a funcionalidade foi corretamente implementada devem ser convertidas em critérios\.

Cada critério deve ser expresso utilizando a estrutura **Dado / Quando / Então**, mantendo o contexto, o evento ou condição e o resultado esperado claramente separados\.

## Exemplos

### CA01 — Permitir cadastro por gestor

**Dado** que o usuário possui o perfil Gestor<br>**Quando** solicitar o cadastro de um livro<br>**Então** o sistema deve permitir o cadastro do livro\.

### CA02 — Impedir cadastro de nome duplicado

**Dado** que já existe um livro cadastrado com o mesmo ISBN<br>**Quando** o usuário tentar cadastrar um novo livro com esse ISBN<br>**Então** o sistema deve impedir o cadastro e exibir uma mensagem informando que o ISBN já está cadastrado\.

### CA03 — Validar limite de caracteres

**Dado** que o campo Nome possui mais de 120 caracteres<br>**Quando** o usuário tentar salvar o cadastro<br>**Então** o sistema deve impedir o salvamento\.

### CA04 — Registrar conclusão

**Dado** que a Ação foi concluída<br>**Quando** a conclusão for registrada<br>**Então** o sistema deve gerar uma atividade específica de conclusão\.

### Incorreto

CA01 \- Apenas gestores poderão cadastrar livros\.

> Motivo: descreve apenas uma regra de negócio, sem estabelecer claramente o contexto, o evento e o resultado verificável\.

### Incorreto

### CA01 — Cadastrar livro via API

**Dado** que o usuário possui o perfil Gestor<br>**Quando** solicitar o cadastro<br>**Então** o sistema deverá chamar a API `/books` utilizando o método POST\.

> Motivo: contém implementação técnica, que não deve fazer parte do Critério de Aceite\.

### Incorreto

### CA01 — Desenvolver endpoint

**Dado** que o cadastro de livros foi solicitado<br>**Quando** a implementação for iniciada<br>**Então** deve ser desenvolvido um endpoint para cadastro de livros\.

> Motivo: descreve uma tarefa de desenvolvimento, e não uma condição funcional de aceite\.

# Avaliação de Qualidade da História

Antes de considerar uma História de Usuário concluída, a IA deverá<br>avaliar sua qualidade segundo os princípios abaixo\.

## Independent

A História deve representar uma capacidade que possa ser desenvolvida e<br>entregue de forma suficientemente independente, considerando as<br>dependências conhecidas\.

Dependências inevitáveis não tornam automaticamente uma História<br>inadequada, mas devem ser identificadas quando forem relevantes\.

## Negotiable

A História deve descrever o resultado funcional esperado sem impor<br>desnecessariamente uma solução técnica ou uma forma específica de<br>implementação\.

As regras e comportamentos de negócio necessários devem ser definidos; o<br>que deve ser evitado é prescrever como tecnicamente o resultado será<br>construído quando isso não for necessário para o requisito\.

## Valuable

A História deve entregar valor identificável para um usuário, negócio ou<br>stakeholder\.

O benefício deve ser compreensível a partir do Objetivo e/ou do campo<br>**Para** da História de Usuário\.

## Estimable

As informações disponíveis devem ser suficientes para que a equipe<br>consiga compreender a necessidade e estimar o esforço necessário para<br>sua implementação\.

Quando houver lacunas que impeçam entendimento ou estimativa adequada,<br>elas deverão ser identificadas em vez de serem preenchidas por<br>suposição\.

## Small

A História deve representar uma capacidade suficientemente pequena para<br>ser planejada, desenvolvida e validada como uma unidade de entrega\.

Se uma História contiver múltiplas capacidades independentes, deverá ser<br>avaliada a necessidade de dividi\-la em Histórias menores\.

## Testable

A História deve possuir condições objetivas que permitam determinar se a<br>funcionalidade foi implementada corretamente\.

Os Critérios de Aceite devem possibilitar validação funcional e<br>homologação sem depender de interpretação subjetiva\.

# Princípios de Qualidade

Além do INVEST, a História de Usuário deve observar os princípios dos<br>**3Cs**:

## Card

A História deve possuir uma representação concisa da necessidade,<br>materializada pelo Objetivo e pelo User Story Statement\.

## Conversation

A História deve conter informação suficiente para orientar o<br>entendimento, mas não deve tentar substituir todas as conversas,<br>decisões e conhecimentos necessários ao refinamento da funcionalidade\.

A documentação deve registrar as decisões relevantes, evitando<br>transformar a História em uma especificação excessivamente extensa\.

## Confirmation

Os Critérios de Aceite devem fornecer a confirmação objetiva de que a<br>necessidade representada pela História foi atendida\.

# Regras de Consistência

A IA deverá verificar, antes de finalizar uma História de Usuário:

- se o Objetivo representa claramente a finalidade da funcionalidade;
- se a primeira seção da História é Objetivo;
- se o Objetivo está alinhado ao User Story Statement;
- se o User Story Statement representa uma única necessidade;
- se o campo **Para** expressa valor ou benefício;
- se as Regras de Negócio representam somente decisões, restrições,<br>condições ou políticas de negócio;
- se os Critérios de Aceite são verificáveis;
- se não existem detalhes técnicos indevidos nas seções funcionais;
- se não existem informações inventadas ou presumidas;
- se cada referência a artefato existente é necessária, está em repositório ou ambiente compartilhado \(nunca caminho local\), já foi enviado a ele, usa endereço completo e não substitui regras ou critérios de aceite;
- se outras Histórias e Épicos são citados pelo identificador do projeto \(nunca pela chave de uma ferramenta\), com nome curto quando necessário, e se cada identificador citado existe;
- se as seções opcionais realmente possuem alto grau de necessidade;
- se nenhuma seção opcional foi incluída apenas para preencher o<br>template;
- se não existem informações duplicadas desnecessariamente;
- se os códigos RU, DEP, IMP, REF e CA estão sequenciais e<br>consistentes, e se cada RU traz a origem;
- se a primeira seção é Objetivo e não há seção de Título;
- se o título da História segue a seção Título da História \(verbo e objeto ou substantivo justificado, curto, sem lista entre parênteses\);
- se o cabeçalho, quando existir, está somente no arquivo do repositório e usa somente os campos definidos pelo projeto;
- se as relações do cabeçalho não repetem o que o identificador ou a organização dos arquivos já mostram, e se todo identificador citado existe;
- se cada seção principal está separada por um divisor Markdown \(`\\\-\\\-\\\-`\);
- se os Critérios de Aceite utilizam títulos H3 no formato `CAxx — Título`;
- se cada Critério de Aceite utiliza a estrutura **Dado / Quando / Então**;
- se os Critérios de Aceite seguem a formatação definida nos exemplos, com os termos em negrito e cada elemento em sua própria linha;
- se os títulos das seções principais não possuem numeração;
- se as seções principais estão separadas por `\-\-\-`;
- se a História é suficientemente pequena para representar uma unidade<br>de entrega;
- se a História possui valor identificável;
- se a História pode ser estimada;
- se a História pode ser testada;
- se os Critérios de Aceite não estão sendo utilizados como<br>substitutos da Definition of Done\.

# Regra Final para Geração por IA

Ao gerar uma História de Usuário utilizando este standard, a IA deverá<br>priorizar, nesta ordem:

1. **Clareza da necessidade**
2. **Valor para o usuário ou negócio**
3. **Ausência de ambiguidades relevantes**
4. **Comportamento funcional verificável**
5. **Separação entre negócio e implementação**
6. **Objetividade**
7. **Suficiência das informações**
8. **Ausência de informações inventadas**
9. **Inclusão somente das seções realmente necessárias**
10. **Conformidade com a estrutura e formatação deste standard**
11. **Utilização de H1 nas seções principais e divisores entre seções**
12. **Utilização de Critérios de Aceite no padrão Dado / Quando / Então**

A IA **não deve adicionar conteúdo apenas porque o template possui umaseção para ele**\.

# Uma História de Usuário de alta qualidade é aquela que contém **todas as informações necessárias e somente as informações necessárias** para compreender, implementar e validar a capacidade funcional desejada\.

