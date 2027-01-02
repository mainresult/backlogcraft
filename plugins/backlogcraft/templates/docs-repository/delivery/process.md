# Processo de delivery

**Última Atualização:** 02/01/2027  
**Situação:** modelo do BacklogCraft. Cada projeto recebe uma cópia na preparação e passa a usar a sua.

Como um projeto transforma a definição do produto em épicos e histórias e os leva à ferramenta de gestão. O que cada projeto escolhe fica na **configuração do projeto** ([README](README.md) desta pasta). O que é próprio de uma ferramenta fica na **ficha da ferramenta** (`tool-jira.md`, nesta pasta, criada quando a ferramenta é definida). Como escrever cada artefato está nos **standards da equipe**, cujo endereço fica na configuração.

## 0. A definição é a dona da verdade

**(fixa)** Regra que está acima de todas as outras e de qualquer orientação: **nada vai para delivery nem para desenvolvimento sem uma definição escrita que o sustente.** Definição escrita é entidade, fluxo, tela ou notificação com a regra ou a decisão registrada ([processo de definição](../definitions/process.md)).

**(fixa)** **Uma história só nasce quando o que ela usa, e aquilo de que ela depende, está definido.** A pergunta antes de escrever: **quem for construir isto teria de inventar ou supor algo sobre o produto?**

- Basta a parte que a história usa; a definição não precisa estar completa.
- Depender de algo **definido e ainda não construído** é normal: é a ordem de desenvolvimento. O que **não foi definido** não é dependência, é uma pergunta em aberto.
- "Ainda não sei" é resposta: fica em aberto e só segura as histórias que dependem dela.

A IA não recusa o pedido nem pula a definição: **inverte a ordem**, construindo com o usuário a definição que falta antes do delivery.

| Situação | O que a IA faz |
|---|---|
| Pedido de épico ou história com o que usa e aquilo de que depende definidos | Deriva o épico ou a história da definição, citando-a. |
| Pedido de épico ou história de um assunto não definido, ou que depende de algo não definido | Não escreve a história. Diz o que vem antes e por quê, e começa essa definição com o usuário. As histórias vêm depois que ela for validada. |
| Com a base já definida, o usuário dita regra ou comportamento que não está na definição | Escreve a proposta de mudança na definição e a história derivada dela, mostra as duas e pede **uma** confirmação para as duas. |
| Decisão tomada no desenvolvimento (resposta a uma dúvida, pedido de quem implementa) | Atualiza a definição primeiro; depois a história, que volta a `pending` e é reenviada. |
| A história tem algo que a definição não tem (projeto antigo ou texto escrito à mão) | Aponta a diferença e propõe levar a regra para a definição ou tirá-la da história. |
| O usuário recusa até a definição mínima | Não escreve aquele delivery e diz o que falta. É o único caso em que a IA para, e só naquela parte. |

Quem implementa segue a definição e não a altera: lacuna, dúvida ou divergência vira pergunta na história, e a resposta volta por esta regra.

Versão de entrega (release, marco) é escolha do usuário: a IA nunca define nem sugere por conta própria. Ela mora na ferramenta: vai na criação do item, pela configuração ou pelo que o usuário pedir naquele envio, e precisa já existir lá. Sem ferramenta, é um arquivo. Como ela é controlada e publicada: seção 9.

## 1. Padrão e adaptação

O processo se adapta a quem define o produto e ao jeito de trabalhar dessa pessoa. Por isso há dois tipos de regra:

- **Regras fixas**, que garantem que o repositório e a ferramenta não se contradigam. Estão marcadas como **(fixa)**.
- **Padrões**, que valem **na falta de outra definição**. Estão marcadas como **(padrão)**.

Ordem de precedência para os padrões:

1. **Orientação do usuário na conversa**, para aquela vez. Por exemplo, "detalhe três épicos de uma vez". Não muda o padrão do projeto.
2. **Configuração do projeto**, que muda quando o usuário diz que a orientação vale daqui em diante. A IA então grava a mudança na configuração.
3. **Padrão deste documento**, quando nada foi definido.

**A IA não trava o projeto.** Quando falta algo que o padrão pede (uma captura, uma validação, uma integração), ela avisa e segue a decisão do usuário. A única exceção é a seção 0: sem definição, a IA escreve a definição antes, em vez de parar.

## 2. Pasta de delivery

- **(fixa)** O projeto tem uma pasta de delivery que **espelha a ferramenta de gestão**: um arquivo por épico e um por história.
- **(fixa)** O **resumo é a porta de entrada** (`node delivery/backlog.mjs resumo`, e `epico <ID>`). Os épicos, na ordem de desenvolvimento, com o status e a fonte principal: `node delivery/backlog.mjs mapa`. Essa lista é **montada na hora** e não é gravada: a ordem fica no campo `order` do cabeçalho do épico, e a fonte principal, em `sources`. Mudar `order` ou `sources` não torna o épico `pending`. Chave, sincronização e situação ficam só no cabeçalho de cada arquivo. Para trabalhar numa história, ler o arquivo dela, não a pasta inteira. O status do épico nessa lista é calculado das histórias: **não é o status do épico na ferramenta de gestão**, e a IA explica a diferença a quem confundir.
- **(fixa)** Cada arquivo é a cópia do texto do item na ferramenta. **O texto só muda no repositório**; a ferramenta recebe cópia.
- **(fixa)** A pasta define **o que** precisa ser feito. **Como** fazer (stack, banco, arquitetura) é decisão de quem desenvolve.

## 3. Identificadores e divisão das histórias

Os componentes do produto e a forma de dividir épicos e histórias **são descobertos na preparação**. Os componentes podem ser apps, módulos, sistemas ou nenhum. A IA sempre pergunta quais são, porque os nomes são de cada projeto. O que tem padrão é a forma de dividir.

- **(fixa)** Épico e história têm identificador estável, usado no nome do arquivo e nas citações. O número novo vem de `node delivery/backlog.mjs proximo-id [épico]`, que conta também o que já foi usado nas outras branches: dois épicos com o mesmo número são juntados pelo git sem aviso. Item retirado não libera o número: o arquivo fica, só com o cabeçalho e `status: removed`.
- **(padrão)** Formatos `E05` para épico e `E05-H03` para a capacidade (standards de épico e de história da equipe).
- **(padrão)** **Uma história por componente.** A capacidade guarda o número, e cada componente tem a sua história, com uma sigla de sufixo (`E05-H03-M`). Assim quem desenvolve trabalha um repositório de cada vez, e cada história tem andamento e "pronto" próprios.
- **(padrão)** **Sem componente de backend.** A história diz o que o componente faz; o backend que isso exige é parte do como, e vai junto com a primeira história da capacidade a ser feita. Projetos com muito trabalho sem tela (API para terceiros, integrações, rotinas) podem definir um componente próprio para isso na preparação.
- **(padrão)** **História sem tela** (regra transversal, envio de e-mail, isolamento de dados) não tem componente e vale para todos.
- **(padrão)** **As histórias da mesma capacidade repetem** a história de usuário, as regras de negócio e os critérios de aceite, para que o teste seja o mesmo em todos os componentes. Muda a Interface e o que for próprio de cada componente. Mudou uma regra? Todas voltam a pendente.

## 4. Fases

| Fase | O que acontece |
|---|---|
| 0. Preparação | A IA examina o projeto, propõe a configuração e confirma com o usuário; o resultado fica no [README](README.md) desta pasta. |
| 1. Mapa | Épicos com ordem, componentes e fonte principal no cabeçalho; cada história como arquivo só com o cabeçalho (`status: planned`). Validado antes da Fase 2. |
| 2. Detalhamento | Épicos e histórias escritos e validados (seção 5). |
| 3. Sincronização | Envio à ferramenta do que está validado (seção 7). |

## 5. Detalhamento

0. **(padrão)** Só vira história o que está **Ready** no Backlog Pipeline, isto é, atende à Definition of Ready do projeto ([processo do roadmap](../roadmap/README.md), seção 6). Falta de definição, do item ou daquilo de que ele depende, é tratada antes, pela seção 0. Nas outras faltas (um mock a validar, uma captura), o usuário pode pedir para escrever antes: a IA avisa o que falta e registra na história.
0a. **(fixa)** Épico e história são escritos **numa branch**, nunca direto no `main`, a partir de definição aceita que está no `main` ou na mesma branch ([processo de definição](../definitions/process.md), seção 3.1).
1. **(padrão)** **Um épico por vez**, na ordem do mapa, com **parada para validação** antes do próximo. O usuário pode pedir mais de um de uma vez.
2. Ler o `mapa`, o `epico <ID>`, a configuração e só as fontes do épico em trabalho.
3. Escrever o épico e as histórias com `status: in review` e `sync: new`, no arquivo da história planejada.
4. Ajustes de formato pedidos num épico valem para os seguintes.
5. Validado: `status: validated`. Commit, junção ao `main` e envio ao repositório remoto, só a pedido.
6. **(fixa)** **Lacuna ou contradição nas fontes vira dúvida registrada** na história (`open_questions: true`) e aviso ao usuário, nunca regra inventada. A dúvida é escrita no texto da própria história, não só no épico. Se quem for construir teria de inventar a resposta, a história espera. A resposta do usuário entra primeiro na definição (seção 0).

## 6. Fontes e citações

- **(fixa)** A história cita as definições de onde vem. O campo `sources` do cabeçalho lista as regras citadas, para achar as histórias afetadas quando uma regra mudar.
- **(padrão)** Definições organizadas em entidades, fluxos e telas, citadas **com link** na seção certa da história: tela na Interface, fluxo no Fluxo, entidade antes da primeira regra de negócio. Projeto com outra organização registra na configuração os tipos de fonte e onde cada um é citado.
- **(fixa)** Regra de entidade tem número fixo, citado com o nome da entidade (`Pedido.RE003`), conforme o standard de entidade da equipe.
- **(padrão)** **Regras dentro da história:** a história reproduz as regras que se aplicam a ela, para quem desenvolve não depender da documentação. Cada uma ganha o prefixo da história, **RU** (em inglês, **UR**), com a origem entre parênteses: "**RU01** — Uma reserva dura no máximo 4 horas. *(Reserva.RE001)*". Os critérios de aceite citam `RU01`. A origem alimenta o campo `sources`. Regras de tela entram na parte de interface da história, também com a origem. Projetos que já numeram de outro jeito mantêm e registram na configuração.
- Definições se ligam conforme o standard de ligação entre definições da equipe.
- **(fixa)** No texto, outro item é citado pelo identificador do projeto, como link para o arquivo dele. No envio, vira link para o item na ferramenta.
- **(fixa)** **Dependência aponta para algo:** uma história, um épico ou algo externo identificado. No `depends_on`, o identificador completo de um item que existe.

## 7. Sincronização

Regras fixas, porque é com elas que o repositório e a ferramenta continuam iguais:

- **O envio sai do `main` atualizado**, com a definição e as histórias já juntadas e enviadas ao repositório remoto. Vale para item novo e para alteração. O script confere e recusa ("travado") quando a pasta está atrás do `main` remoto, quando o texto do que vai ainda não está lá ou quando há definição ou história alterada fora dele. Por quê: na ferramenta, a história aponta para a definição no `main`; e a chave gravada numa branch fica só nela, e o próximo envio criaria o item de novo.
- **Ordem do envio:** história validada, junção no `main` e push, simulação, ok do usuário, envio, commit e push das chaves.
- **O ok do usuário para o envio inclui o commit e o push das chaves**, sem nova pergunta, e a IA diz isso ao pedir o ok. Vai só o que o script gravou no cabeçalho dos épicos e das histórias (chave, `sync`, data, `sent_hash` e situação). Texto, definição e qualquer outra alteração continuam esperando pedido. É a única exceção à regra de commit e push só com pedido: a chave que fica num computador só faz outra pessoa criar o mesmo item de novo. Projeto com `main` protegido: branch curta, juntada na hora.
- **Item já criado por outra pessoa:** antes de criar, o script procura no Jira um item com o mesmo título (a história, dentro do mesmo épico) cuja chave não está nos arquivos, e não o cria de novo. Repete a procura antes de cada criação e para se outra pessoa estiver enviando. Dois envios no mesmo segundo ainda podem escapar: combine quem envia.
- **Conflito em `tool_status`** ao trazer o `main`: aceite qualquer um dos lados e rode `situacao`. A ferramenta é a dona do dado.
- `status` de validação (`draft`, `in review`, `validated`) é separado do `sync` (`new`, `pending`, `ok`). **Só o `validated` é enviado.**
- Mudar texto, título, componentes ou dependências torna o item `pending`; mudar `status`, `open_questions`, `sources`, `priority` ou `type`, não.
- Mudou uma regra nas definições? As histórias que a têm em `sources` são tratadas conforme a situação delas na ferramenta (abaixo).
- Um item ganhou arquivo? As citações dele nos outros arquivos viram link para o arquivo; o `sync` não muda.
- Um item recebeu a chave da ferramenta pela primeira vez? Os arquivos já enviados que o citam voltam a `pending`, para serem reenviados com o link.
- Na volta, o arquivo recebe só a chave do item, a data e a hora do envio, `sync: ok` e a situação na ferramenta. Responsável, sprint e estimativa ficam na ferramenta e não são copiados.

**De quem é cada dado:**

| Dado | Onde mora | Como circula |
|---|---|---|
| Texto, título, componentes, dependências | Arquivo | Vai para a ferramenta no envio do que mudou (`pending`) |
| Situação | Ferramenta | Lida pelo script e copiada em `tool_status` |
| Prioridade e tipo | Arquivo até a criação; depois, ferramenta | `priority` e `type` vão só na criação do item. A equipe reordena na ferramenta, e o envio nunca sobrescreve |
| Responsável, sprint e estimativa | Ferramenta | Lidos na hora, quando preciso (no Jira, o `panorama`); não são copiados |
| Versão de entrega | Configuração até a criação; depois, ferramenta | Vai só na criação do item. O envio não a altera depois |
| Etiquetas e comentários | Ferramenta | Não são copiados |

- **(padrão)** `priority` vem do campo `priority` do item do Backlog Pipeline quando a história é escrita. `type: bug` pode ser usado na história de um item **Fix**; sem isso, todo item é história.
- **(padrão)** A IA pode apontar uma história que parece grande demais e propor a divisão. A estimativa é de quem desenvolve: a IA não estima.
- **(padrão)** Ferramenta sem campo de componente pode representá-lo por etiqueta.

**O que o envio confere**

- **(fixa)** História sem fonte (`sources` vazio) não vai: não há história sem definição.
- **(fixa)** História **Done** nunca é reenviada. **In Progress** só vai com a decisão do usuário, citada história por história (`publicar <ID> --em-andamento`).
- **(padrão)** História com dúvida em aberto (`open_questions: true`) vai com aviso.
- **(padrão)** Dependência (`depends_on`) que não está nos arquivos gera aviso: o vínculo não seria criado.
- Antes de criar o primeiro item, o envio também deixa de fora o que falharia: imagem que falta, componente que não existe na ferramenta e história de épico que não vai.
- O campo `sent_hash` do cabeçalho é um resumo do texto enviado, gravado pelo script. Arquivo alterado que continua `sync: ok` gera aviso: marque `pending` para enviar.

**Edição feita direto na ferramenta**

- **(fixa)** Edição de texto, título ou componentes feita na ferramenta **nunca é apagada nem ignorada sem perguntar**. O envio não leva um item editado lá depois do último envio, até o usuário decidir.
- **(padrão)** O texto não é comparado por rotina. Quem avisa é o `situacao`, no começo do trabalho e antes de alterar uma história já enviada: ele olha a data e o histórico, não o texto.
- Havendo aviso, rode `conferir <ID>`, que mostra **só os trechos diferentes**, e apresente ao usuário: qual história, em que situação está, quem editou e quando, o antes e o agora, e a sua sugestão com o porquê.

| A edição é… | O que sugerir |
|---|---|
| Correção de escrita | Trazer para o arquivo. |
| Mudança de regra ou de comportamento | Atualizar primeiro a definição, depois esta história e as outras que seguem a mesma regra, inclusive a do outro componente. |
| Anotação técnica de quem desenvolve | Passar para um comentário na ferramenta e tirar do texto da história. |
| Feita em história já pronta | Trazer, para o arquivo registrar o que foi combinado. Se o produto mudou, atualizar a definição e criar um item **Change**. |

| Escolha do usuário | Como fazer |
|---|---|
| **Trazer** | `trazer <ID>`: troca no arquivo só as linhas que mudaram. |
| **Manter o arquivo** | `publicar <ID> --sobrescrever`: envia por cima da edição. |
| **Juntar**, quando o arquivo também mudou | O `conferir` mostra os dois lados. A IA propõe o texto final, grava no arquivo depois do sim e envia com `--sobrescrever`. |
| **Decidir depois** | Nada se perde: o item fica sem envio, e o `situacao` volta a avisar. |

- Várias correções de escrita vão numa pergunta só; mudança de regra é perguntada uma a uma.
- O projeto pode registrar na configuração "correção de escrita: trazer sem perguntar".

**Situação na ferramenta** (fixa). A história é uma foto do momento em que foi escrita: o que já está em desenvolvimento ou pronto não é reescrito.

- O campo `tool_status` da história guarda a **categoria** do status (To Do, In Progress, Done) e o **nome da coluna** da equipe: `In Progress (Doing)`. Quem preenche é o script; nunca à mão. Mover o item na ferramenta é de quem faz o trabalho: a IA só move a pedido, e o envio nunca move. A ficha da ferramenta diz como cada status vira categoria.
- **Antes de alterar uma história já enviada**, a IA atualiza a situação das histórias afetadas (`situacao`, no script) e segue a tabela. Sem conexão com a ferramenta, pergunta ao usuário. É a única verificação obrigatória.
- **(padrão) Com quem está.** Na mesma consulta a IA vê o responsável. História em **To Do** com outra pessoa: avisa e pergunta antes de alterar ("a PRJ-21 está com a Ana, ainda não iniciada"). Sem responsável, ou com o próprio usuário: sem aviso. Várias histórias da mesma mudança: um aviso só.
- **(padrão) Acompanhamento depois do envio**, escolhido na configuração. **Até o envio** (padrão): só a verificação acima. **Acompanhar**: além dela, ao começar o trabalho no backlog, a IA roda a conferência (`novidades`, no script), que avisa se a cópia da documentação está atrás, quais histórias tiveram o texto editado na ferramenta, quantas mudaram de situação e quantos comentários há. Nunca em intervalos. Ela só lê. Ferramenta nova implementa a conferência junto com o envio.

| Situação | Quando a definição muda |
|---|---|
| Ainda não enviada, ou **To Do** | A história é atualizada e fica `pending`. Ainda é pedido. |
| **In Progress** | Não muda sozinha: a IA avisa ("a PRJ-21 está em desenvolvimento, em Doing") e o usuário escolhe entre (a) alterar a história e deixar um comentário na ferramenta avisando a equipe, ou (b) manter a história e criar um item **Change** no Backlog Pipeline. A IA recomenda (a) para esclarecimento pequeno e (b) para mudança de comportamento. |
| **Done** | Nunca muda. A mudança vira um item **Change** no Backlog Pipeline, que gera uma história nova. |

- O épico não guarda situação própria: vale a mais avançada entre as histórias dele.

Meio de envio:

- **(padrão)** **Por script, pela API da ferramenta**, com a credencial pessoal de quem envia, para que a ferramenta registre quem enviou. A IA primeiro **testa se o acesso já existe** e só então orienta a criá-lo; o usuário grava a credencial, que nunca passa pela conversa. O mesmo meio serve para consultar e para trazer itens da ferramenta. A ficha da ferramenta diz como fazer.
- O usuário pode escolher outro meio (conector MCP, manual). A IA nunca troca de meio em silêncio. Na escolha, avisa que, pelo conector, o texto inteiro passa por ela e o consumo de tokens é muito maior; depois segue a escolha e só lembra antes de um trabalho grande (mais de 5 itens), a menos que o usuário tenha pedido para não lembrar.
- No primeiro envio de um projeto, enviar um item e pedir ao usuário que confira a formatação na ferramenta antes dos demais.

## 8. Imagens e capturas de tela

- **(padrão)** História com interface pede as imagens de que precisa, no lugar onde elas entram: "Captura pendente", com o nome do arquivo e o que deve mostrar.
- Faltando imagem, **o usuário decide** se envia assim. A história vai com o pedido visível, e o desenvolvedor sabe que a imagem virá. Quando a imagem chega, entra no lugar do pedido e a história volta a `pending`.
- Projeto sem protótipo nem design manda a história como está.
- **(padrão)** Toda imagem tem legenda visível em itálico logo abaixo.
- **(fixa)** Havendo diferença entre a imagem e a história, vale a história.
- Onde salvar, como capturar e de onde (protótipo, design) ficam na configuração.

## 9. Releases e ambientes

São três perguntas diferentes, e cada uma tem o seu lugar:

| Pergunta | Onde está a resposta |
|---|---|
| O trabalho está pronto? Em que ambiente está? | No **status** da história |
| Em que entrega ela sai? | Na **release** (no Jira, o Fix version) |
| Já está em produção? | Na **release**, marcada como publicada |

**Status e ambientes**

- **(padrão)** **Done quer dizer pronta para produção**, e não "em produção". Não há coluna "Deployed": quem é publicada é a release, com todas as histórias dela de uma vez.
- **(padrão)** O ambiente de teste aparece no status, com uma coluna de espera e uma de teste: `Waiting Deploy QA`, `QA ToDo` e `QA Test`.
- **(padrão)** **Homologação é opcional**, e o projeto escolhe na configuração. Com ela, há duas colunas a mais, `Waiting Deploy HML` e `HML Test`, e a história só vai para Done depois de aprovada na homologação. Sem ela, Done vem depois do teste de QA. A configuração diz quem aprova.
- Os nomes das colunas são os da equipe. Quando há ferramenta, são os dela.

**Release**

- **(fixa)** **Release publicada está fechada.** Não recebe história, e as dela não voltam de status. Defeito achado depois é item novo (**Fix**), numa release de correção; novidade vai para a próxima.
- **(fixa)** Publicar é marcado só com o ok do usuário, depois que a versão está mesmo no ar, e com todas as histórias dela em Done. A que não ficou pronta passa antes para outra release, também com o ok dele.
- **(padrão)** O nome é o número que o público vê (`1.0.0`). O apelido (`MVP`) vai na descrição, porque só serve para uma entrega.
- **(padrão)** Produto publicado em loja de aplicativos tem, em cada release, o **texto da loja**: o que mudou, na linguagem do público, sem código de história, em cada idioma do produto e dentro do limite de tamanho da loja. É tirado das histórias da release e validado pelo usuário antes de publicar. Com ferramenta, fica onde a configuração disser.
- **(padrão)** Um épico pode ter histórias em releases diferentes. A release da história é a que vale.
- **(padrão)** **Com ferramenta**, a release é a dela (no Jira, a tela Releases, com a marca Released) e não é copiada para os arquivos.
- **(padrão)** **Sem ferramenta**, cada release é um arquivo em `delivery/releases/`, com os mesmos campos do Jira no cabeçalho. O `fix_version` das histórias aponta para o `name`:

```
---
name: 1.0.0
description: MVP
start_date: 2027-01-31
release_date:
status: Unreleased
---

## Português

<o que o público lê na loja sobre esta versão>
```

`status` é `Unreleased`, `Released` ou `Archived`. `release_date` é a previsão e, ao publicar, a data real. As datas são `AAAA-MM-DD`. O corpo é o **texto da loja**, com um título por idioma. O avanço e o que contradiz as regras: `node delivery/backlog.mjs releases`.
