# Processo do roadmap

**Última Atualização:** 30/12/2026  
**Situação:** modelo do BacklogCraft. Na preparação, é copiado para o projeto.

O roadmap é a lista de trabalho de quem define o produto: tudo o que falta fazer ou decidir, para nada ser esquecido. Ele acompanha todas as etapas, do discovery ao delivery.

## 1. O que entra

- **(fixa)** Todo ponto em aberto registrado num documento de definição (a seção Pontos em aberto dele) tem uma pendência no roadmap **ou**, se pertence a um item do Backlog Pipeline, aparece no Missing desse item (seção 6).
- **(fixa)** O que surge durante uma definição e fica para depois entra na mesma tarefa, com prioridade, sem esperar pedido.
- **(fixa)** "Anote nas pendências" quer dizer: uma pendência no roadmap. O detalhe pode ficar na seção Pontos em aberto do documento, com a pendência apontando para ele.
- **(padrão)** Pontos vindos do discovery (entrevistas, reuniões, testes) entram na seção própria, com a referência da origem.

## 2. Formato da pendência

**(fixa)** Cada pendência é um arquivo em `roadmap/pending/`, com nome curto (`termos-de-uso.md`). A lista é montada por `node delivery/backlog.mjs roadmap`, e não é gravada: assim, duas pessoas registram pendências ao mesmo tempo sem conflito.

```
---
item: Termos de uso
section: Próximos
priority: High
---

**Missing:** o que precisa ser feito ou decidido, com a data em que surgiu e o que já foi decidido.

**Where defined:** link para o documento e a seção.
```

- **(padrão)** `priority` é High, Medium ou Low; vazia quando não couber.
- **(padrão)** O que já foi feito numa pendência que continua aberta vai em negrito no início do texto, com a data: **Feito em dd/mm/aaaa: …**.
- A pendência é criada e alterada na branch do trabalho em que surgiu.

## 3. Seções

**(fixa)** O que vai virar backlog não fica no roadmap: fica no **Backlog Pipeline** (seção 6).

**(padrão)** Na falta de outra organização, as seções do roadmap (o campo `section`):

1. **Próximos** — o que precisa ser feito ou decidido antes do próximo marco do projeto e não é trabalho no software (por exemplo, criar o projeto na ferramenta de gestão, informar o endereço da ferramenta).
2. **Pendências do discovery** — o que veio de entrevistas, reuniões e testes e ainda não foi tratado.
3. **Pontos de atenção futuros** — riscos e cuidados para mais adiante.
4. **Ideias para evolução do produto** — o que pode entrar depois, sem compromisso.

O projeto pode acrescentar seções próprias (por exemplo, produto definitivo). Projeto com protótipo tem a seção **Protótipo**, com os ajustes que faltam nele (seção 6.1).

## 4. Quando um item termina

- **(padrão)** Pendência feita ou descartada: o arquivo é apagado; o git guarda. Quando a origem for o discovery, a seção de origem registra o que aconteceu (feito, descartado, onde foi definido).
- **(padrão)** Item que precisa de memória (por exemplo, uma decisão que mudou o rumo) fica registrado na definição ou no documento onde a decisão está, antes de o arquivo sair.

## 5. Datas

- **(fixa)** Pendências e itens do pipeline não têm "Última Atualização": o git guarda a data.

## 6. Backlog Pipeline

O **Backlog Pipeline** é a fila do que **vai virar backlog**: tudo o que precisa ser construído, alterado, corrigido ou retirado no software e ainda não virou história. Responde, a qualquer momento: o que foi definido, ou está sendo definido, e ainda não chegou ao backlog, e o que falta para cada item. É **uma fila só**, do que ainda está sendo definido até virar história: as etapas Define, Refine e Ready são da definição. É o elo entre a definição e o delivery.

- **(fixa)** **Cada item é um arquivo** em `roadmap/pipeline/`, alterado na **mesma branch do trabalho** ([processo de definição](../definitions/process.md), seção 3.1). A fila é montada por `node delivery/backlog.mjs pipeline`, com os itens do `main` e de todas as branches. Ninguém volta ao `main` para atualizar o item.
- **(fixa)** **Idioma:** os nomes dos campos e os valores fixos (Priority, Type, Stage) ficam em inglês, como "Backlog". O conteúdo de item, Missing e Where defined fica no idioma do projeto; códigos e regras são citados como estão definidos (por exemplo, `Reserva.RE001`).

### 6.1 O que é um item

- **(fixa)** Um item é uma **capacidade**: algo que a pessoa consegue fazer ou que o produto faz, descrito em uma frase ("Remanejar reservas quando a sala sai de uso"). Não é uma regra solta nem uma tela solta: uma capacidade reúne as regras, telas e notificações de que precisa.
- **(fixa)** Só entra o que exige trabalho no software e vem da definição. Dívida técnica, refatoração e infraestrutura são decisões de quem desenvolve e não entram, a menos que mudem o que o produto faz para o usuário (aí é **Change**).
- **(fixa)** **Software é o produto.** Protótipo e mock não são produto: são referência para decidir e validar a definição (etapa **Refine**). Não entram no pipeline nem viram histórias; o que falta ajustar neles fica no roadmap, em seção própria.
- **(padrão)** **Tamanho:** o tamanho é medido pelo uso, não pela parte técnica. Um item é uma capacidade que alguém consegue usar sozinha; em geral vira um épico ou parte de um. Correções e ajustes pontuais viram uma ou poucas histórias.
  - **Dividir** em dois ou mais itens quando as partes podem ser entregues e usadas separadamente, estão em etapas diferentes (uma Ready, outra em Define) ou só uma delas depende de outra coisa.
  - **Juntar** quando o item sozinho não serve a ninguém (uma regra solta, uma tela solta).
  - Vários itens podem formar um épico, e um item pode gerar histórias num épico que já existe.

### 6.2 O arquivo do item

Em `roadmap/pipeline/<nome-curto>.md`:

```
---
item: Definir metas mensais
priority: High
type: New
stage: Ready
checked: 2026-01-15 14:20
checked_docs: [Entity-Meta, Flow-Definir-Meta, Screen-Metas]
stories:
---

**Missing:** nada.

**Where defined:** [Meta](../../definitions/entities/Entity-Meta.md), [Definir meta](../../definitions/flows/Flow-Definir-Meta.md), [Metas](../../definitions/screens/Screen-Metas.md)
```

| Campo | O que é |
|---|---|
| `item` | A capacidade, em uma frase. |
| `priority` | High, Medium ou Low. A IA propõe ao criar o item, e o usuário confirma ou muda; vazia só se ele preferir. Vai para a história escrita (campo `priority`), e dela para a ferramenta só na criação. |
| `type` | New, Change, Fix ou Removal (6.3). |
| `stage` | Define, Refine, Ready, In Backlog ou Closed (6.4). |
| `checked` | Data **e hora** da conferência antes do Ready (6.5), no formato `aaaa-mm-dd hh:mm`. Vazio: a conferência não foi feita. |
| `checked_docs` | Os documentos relidos nela, pelo nome do arquivo. O script avisa se um deles mudou depois. |
| `stories` | As histórias que o item gerou (`[E05-H03, E05-H04]`), a partir de In Backlog. |
| `after` | Opcional: o nome do arquivo dos itens que precisam vir antes (`[cadastrar-salas]`). |
| `closed` | A data em que o item foi encerrado (`aaaa-mm-dd`), em Closed. |
| **Missing** | Só o que falta para a próxima etapa, com link para cada ponto em aberto. O que já foi decidido fica na definição, nunca aqui: o item sai da fila, e a decisão sairia com ele. |
| **Where defined** | Links para as definições do item (entidade e regras, fluxo, telas, notificações). |

### 6.3 Type: o que acontece com o software

Para escolher, compare o software de hoje (o produto, nunca o protótipo) com a definição. Cada item tem exatamente um tipo. Produto que ainda não existe tem só itens **New**, ou **Change** quando a definição muda depois de a história ser escrita.

| Type | Software hoje | A definição | Exemplo |
|---|---|---|---|
| **New** | Não tem a capacidade. | Descreve algo novo. | Cadastrar salas. |
| **Change** | Tem a capacidade. | Mudou: evolução, ajuste, regra nova ou alterada, texto, configuração, dados a migrar. | Prazo de cancelamento passa a ser por sala. |
| **Fix** | Tem a capacidade, mas faz diferente. | Não mudou: o software está errado em relação a ela. | O app aceita 3 horas; a regra é 4. |
| **Removal** | Tem a capacidade. | Retirou a capacidade (registro em `archive/`). | Deixar de oferecer um tipo de reserva. |

- Na dúvida entre **Change** e **Fix**, pergunte ao usuário se a definição mudou (Change) ou se o software está errado (Fix). É a mesma pergunta da importação.
- A história de um item **Fix** pode ir à ferramenta como bug (campo `type`, conforme a configuração do delivery).
- **Fix** de algo que nenhuma definição descreve não existe: primeiro escreve-se a definição, e o item passa a ser **Change** ou **New**.

### 6.4 Stage: etapas até o backlog

| Stage | Significa | Entra quando | Sai quando |
|---|---|---|---|
| **Define** | Falta definir algo: regra, fluxo, tela, notificação ou decisão. | O usuário diz que vai trabalhar numa capacidade ("vamos definir…"), ou uma decisão cria a necessidade de construir, mudar ou retirar algo. | Tudo o que o item precisa está escrito na definição. |
| **Refine** | Está escrito, mas falta validar: mock, protótipo, decisão a confirmar, divergência a resolver. | Há algo escrito que ainda não foi validado. | Tudo validado. |
| **Ready** | Atende à **Definition of Ready (DoR)** do projeto (6.5): pronto para virar história. | A DoR está atendida. | A história é escrita. |
| **In Backlog** | Virou história, ainda em validação. | A história é escrita (`status: in review`). | As histórias são validadas. |
| **Closed** | Saiu da fila: virou histórias validadas. É o histórico. | As histórias do item estão validadas. | Depois de 6 meses, o arquivo pode ser apagado (6.8). |

- Um item pode pular etapas: um **Fix** costuma nascer em **Ready**, porque a definição já está validada.
- Um item pode voltar: se, ao escrever a história, aparecer algo que falta, ele volta para **Define** ou **Refine**.

### 6.5 Definition of Ready (DoR)

**(padrão)** Um item está **Ready** quando:

1. As regras que ele usa estão validadas na definição (entidade e, quando houver jornada, fluxo), no `main` ou na própria branch do item.
2. Se tem interface, as telas estão definidas; se o projeto usa protótipo ou mock, eles estão validados.
3. As notificações envolvidas estão definidas.
4. Nenhum ponto em aberto **bloqueia** o item. Ponto em aberto que não bloqueia pode seguir, citado na história.
5. Aquilo de que ele depende está definido (não precisa estar construído) e identificado.
6. Por tipo: **Fix** descreve o que o software faz e o que a definição diz; **Removal** tem o registro em `archive/` e a decisão sobre os dados existentes.
7. A **conferência antes do Ready** (abaixo) foi feita e não deixou lacuna que bloqueia.

**(fixa)** **Conferência antes do Ready.** Antes de marcar um item como Ready, e antes de juntar ao `main` a branch com a definição dele, a IA **relê os documentos do item** (entidades, fluxos, telas, notificações e mocks) e responde: **quem for construir isto teria de inventar algo?** O Status do documento e "Pontos em aberto: Nenhum" não respondem: dizem só que ninguém registrou uma dúvida. Procurar em especial:

- mensagens de erro, estados vazios e limites (tamanho, quantidade, prazo, tentativas);
- textos em todos os idiomas do produto;
- conceitos citados sem entidade e telas citadas sem documento;
- o que só aparece no mock e não está escrito na definição.

Nesta ordem:

1. **Abrir todos os documentos do item e todo arquivo de mock que eles citam**, e comparar cada texto, campo e limite do mock com a definição. Ler só a tela não basta: a regra esquecida costuma estar no mock.
2. **Gravar cada lacuna na hora**, sem esperar a resposta: ponto em aberto no documento, com a sugestão da IA, e o Missing do item atualizado. Lacuna que fica só na conversa se perde.
3. **Mostrar as lacunas ao usuário**, antes da junção.

Com lacuna que bloqueia, o item não passa para Ready. Feita a conferência, o item registra a data com a hora em `checked` e os documentos relidos em `checked_docs`, com os mocks. Sem esse registro, a conferência não foi feita. Se um desses documentos mudar depois, ela é refeita, com data e hora novas; o script avisa.

O projeto pode mudar a DoR na configuração (`delivery/README.md`).

### 6.6 Ordem

A ordem e a contagem por etapa são calculadas por `node delivery/backlog.mjs pipeline`; ninguém as escreve:

- **O que vem antes fica em cima:** item citado em `after` por outro vem antes dele, seja qual for a prioridade.
- No mais, pela prioridade (High, Medium, Low, vazia) e, dentro dela, pela etapa mais perto do backlog (In Backlog, Ready, Refine, Define).

### 6.7 Quando a IA mexe no pipeline

- **(fixa)** **Cria o item já na intenção:** quando o usuário diz que vai definir uma capacidade, ou quando uma decisão, uma importação ou uma dúvida do desenvolvimento revela algo a construir, mudar, corrigir ou retirar. Não espera a definição ficar pronta. Antes, roda `node delivery/backlog.mjs branches`, para ver se alguém já está no assunto.
- **(fixa)** **Atualiza a etapa e o Missing** a cada rodada da definição, na própria branch, antes da próxima pergunta, sem esperar uma pausa: Missing sempre diz o **próximo passo concreto**, para uma sessão nova retomar sem depender da conversa.
- **(fixa)** **Move para In Backlog** quando escreve a história, preenchendo `stories`; quando todas são validadas, move para **Closed**, com a data em `closed`.
- **(fixa)** Ponto em aberto que pertence a um item do pipeline fica no **Missing** do item, e não numa pendência do roadmap.
- **(fixa)** **Confere com a cobertura** no início do delivery de cada assunto e quando o usuário pedir: cruza as regras, telas e notificações das definições com o que as histórias citam (`sources` e links). O que estiver definido, sem história e fora do pipeline, a IA propõe incluir.
- **(padrão)** Quanto do pipeline mostrar ao usuário é decisão da IA, conforme o trabalho.

### 6.8 Histórico

- **(fixa)** O histórico é a etapa **Closed**: o arquivo do item fica onde está, e a fila o esconde (`pipeline --tudo` mostra).
- **(fixa)** Os itens em Closed **não são lidos** a cada sessão: só a pedido do usuário ou quando um item volta.
- **(padrão)** **Limpeza:** item em Closed há mais de **6 meses** pode ser apagado; o script lembra, e o git guarda o que saiu.
- **(fixa)** Item **descartado** não vai para Closed: o arquivo é apagado, e o que valer a pena guardar vai para `archive/`.
- **(fixa)** O pipeline acompanha a construção do backlog, não a execução: o item sai quando a história é validada, não quando é desenvolvida.
