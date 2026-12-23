# Processo do roadmap

**Última Atualização:** 23/12/2026  
**Situação:** modelo do BacklogCraft. Na preparação, é copiado para o projeto, junto com o [roadmap.md inicial](roadmap.md).

O roadmap é a lista de trabalho de quem define o produto: tudo o que falta fazer ou decidir, para nada ser esquecido. Ele acompanha todas as etapas, do discovery ao delivery.

## 1. O que entra

- **(fixa)** Todo ponto em aberto registrado num documento de definição (a seção Pontos em aberto dele) tem uma linha no roadmap **ou**, se pertence a um item do Backlog Pipeline, aparece na coluna Missing desse item (seção 6).
- **(fixa)** O que surge durante uma definição e fica para depois entra na mesma tarefa, com prioridade, sem esperar pedido.
- **(fixa)** "Anote nas pendências" quer dizer: uma linha no roadmap. O detalhe pode ficar na seção Pontos em aberto do documento, com a linha apontando para ele.
- **(padrão)** Pontos vindos do discovery (entrevistas, reuniões, testes) entram na seção própria, com a referência da origem.

## 2. Formato da linha

| Item | O que falta | Onde está definido |
|---|---|---|
| **Nome curto** (prioridade alta, média ou baixa) | O que precisa ser feito ou decidido, com a data em que surgiu e o que já foi decidido. | Link para o documento e a seção. |

- **(padrão)** Prioridade entre parênteses, no item. Sem prioridade quando não couber.
- **(padrão)** O que já foi feito numa linha que continua aberta vai em negrito no início do texto, com a data: **Feito em dd/mm/aaaa: …**.

## 3. Seções

**(fixa)** O que vai virar backlog não fica no roadmap: fica no **Backlog Pipeline**, em arquivo próprio (seção 6).

**(padrão)** Na falta de outra organização, as seções do roadmap:

1. **Próximos** — o que precisa ser feito ou decidido antes do próximo marco do projeto e não é trabalho no software (por exemplo, criar o projeto na ferramenta de gestão, informar o endereço da ferramenta).
2. **Pendências do discovery** — o que veio de entrevistas, reuniões e testes e ainda não foi tratado.
3. **Pontos de atenção futuros** — riscos e cuidados para mais adiante.
4. **Ideias para evolução do produto** — o que pode entrar depois, sem compromisso.

O projeto pode acrescentar seções próprias (por exemplo, produto definitivo). Projeto com protótipo tem a seção **Protótipo**, com os ajustes que faltam nele (seção 6.1).

## 4. Quando um item termina

- **(padrão)** Item feito ou descartado sai da lista. Quando a origem for o discovery, a seção de origem registra o que aconteceu (feito, descartado, onde foi definido).
- **(padrão)** Item que precisa de memória (por exemplo, uma decisão que mudou o rumo) pode ficar riscado, com a data e onde a decisão foi registrada.

## 5. Última Atualização

- **(fixa)** O roadmap tem **Última Atualização**, que muda a cada alteração.

## 6. Backlog Pipeline

O **Backlog Pipeline** ([backlog-pipeline.md](backlog-pipeline.md)) é a fila do que **vai virar backlog**: tudo o que precisa ser construído, alterado, corrigido ou retirado no software e ainda não virou história. Responde, a qualquer momento: o que foi definido, ou está sendo definido, e ainda não chegou ao backlog, e o que falta para cada item. É **uma fila só**, do que ainda está sendo definido até virar história: as etapas Define, Refine e Ready são da definição. É o elo entre a definição e o delivery, e fica em arquivo próprio para poder ficar aberto no editor.

- **(fixa)** **Idioma:** os nomes das colunas e os valores fixos (Priority, Type, Stage) ficam em inglês, como "Backlog". O conteúdo de Item, Missing e Where defined fica no idioma do projeto; códigos e regras são citados como estão definidos (por exemplo, `Reserva.RE001`).

### 6.1 O que é um item

- **(fixa)** Um item é uma **capacidade**: algo que a pessoa consegue fazer ou que o produto faz, descrito em uma frase ("Remanejar reservas quando a sala sai de uso"). Não é uma regra solta nem uma tela solta: uma capacidade reúne as regras, telas e notificações de que precisa.
- **(fixa)** Só entra o que exige trabalho no software e vem da definição. Dívida técnica, refatoração e infraestrutura são decisões de quem desenvolve e não entram, a menos que mudem o que o produto faz para o usuário (aí é **Change**).
- **(fixa)** **Software é o produto.** Protótipo e mock não são produto: são referência para decidir e validar a definição (etapa **Refine**). Não entram no pipeline nem viram histórias; o que falta ajustar neles fica no roadmap, em seção própria.
- **(padrão)** **Tamanho:** o tamanho é medido pelo uso, não pela parte técnica. Um item é uma capacidade que alguém consegue usar sozinha; em geral vira um épico ou parte de um. Correções e ajustes pontuais viram uma ou poucas histórias.
  - **Dividir** em duas ou mais linhas quando as partes podem ser entregues e usadas separadamente, estão em etapas diferentes (uma Ready, outra em Define) ou só uma delas depende de outra coisa.
  - **Juntar** quando a linha sozinha não serve a ninguém (uma regra solta, uma tela solta).
  - Vários itens podem formar um épico, e um item pode gerar histórias num épico que já existe.

### 6.2 Colunas

| Coluna | O que é |
|---|---|
| **Item** | A capacidade, em uma frase. |
| **Priority** | High, Medium ou Low. A IA propõe ao criar a linha, e o usuário confirma ou muda; vazia só se ele preferir. Vai para a história escrita (campo `priority`), e dela para a ferramenta só na criação. |
| **Type** | New, Change, Fix ou Removal (6.3). |
| **Stage** | Define, Refine, Ready ou In Backlog (6.4). |
| **Missing** | Só o que falta para a próxima etapa, com link para cada ponto em aberto, e o item que precisa vir antes. O que já foi decidido fica na definição, nunca aqui: a linha sai da fila, e a decisão sairia com ela. Em **Ready**, "nada". Em **In Backlog**, o identificador das histórias (`E05-H03`). |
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
| **In Backlog** | Virou história, ainda em validação. | A história é escrita (`status: in review`). | A história é validada: a linha **sai** do pipeline. |

- Um item pode pular etapas: um **Fix** costuma nascer em **Ready**, porque a definição já está validada.
- Um item pode voltar: se, ao escrever a história, aparecer algo que falta, ele volta para **Define** ou **Refine**.

### 6.5 Definition of Ready (DoR)

**(padrão)** Um item está **Ready** quando:

1. As regras que ele usa estão validadas na definição, **no `main`** (entidade e, quando houver jornada, fluxo). Definição só numa branch não conta (6.9).
2. Se tem interface, as telas estão definidas; se o projeto usa protótipo ou mock, eles estão validados.
3. As notificações envolvidas estão definidas.
4. Nenhum ponto em aberto **bloqueia** o item. Ponto em aberto que não bloqueia pode seguir, citado na história.
5. Aquilo de que ele depende está definido (não precisa estar construído) e identificado.
6. Por tipo: **Fix** descreve o que o software faz e o que a definição diz; **Removal** tem o registro em `archive/` e a decisão sobre os dados existentes.

O projeto pode mudar a DoR na configuração (`delivery/README.md`).

### 6.6 Ordem e resumo

- **(padrão)** **O que vem antes fica em cima:** item de que outros dependem vem antes deles, seja qual for a prioridade.
- **(padrão)** No mais, as linhas ficam ordenadas pela **Priority** (High, Medium, Low, vazia), dentro dela pela etapa mais perto do backlog (In Backlog, Ready, Refine, Define) e, em empate, pela **ordem do mapa de delivery** (o épico de número menor vem antes; itens sem épico no mapa ficam depois dos que têm). O que vai virar história em seguida fica no alto.
- **(fixa)** O topo do arquivo tem uma linha de **resumo**: quantos itens em cada etapa. Muda a cada alteração, com a **Última Atualização**.

### 6.7 Quando a IA mexe no pipeline

- **(fixa)** **Cria a linha já na intenção:** quando o usuário diz que vai definir uma capacidade, ou quando uma decisão, uma importação ou uma dúvida do desenvolvimento revela algo a construir, mudar, corrigir ou retirar. Não espera a definição ficar pronta.
- **(fixa)** **Atualiza a etapa e a coluna Missing** a cada rodada da definição, antes da próxima pergunta, sem esperar uma pausa: Missing sempre diz o **próximo passo concreto** de cada item mexido, para uma sessão nova retomar sem depender da conversa.
- **(fixa)** **Move para In Backlog** quando escreve a história; quando a história é validada, a linha **sai** do pipeline e vai para o histórico (6.8).
- **(fixa)** Ponto em aberto que pertence a um item do pipeline fica na coluna **Missing** do item, e não numa linha do roadmap.
- **(fixa)** **Confere com a cobertura** no início do delivery de cada assunto e quando o usuário pedir: cruza as regras, telas e notificações das definições com o que as histórias citam (`sources` e links). O que estiver definido, sem história e fora do pipeline, a IA propõe incluir.
- **(padrão)** Quanto do pipeline mostrar ao usuário é decisão da IA, conforme o trabalho; ela pode lembrar que o arquivo pode ficar aberto no editor.

### 6.8 Histórico

- **(fixa)** O que sai do pipeline vai para [backlog-pipeline-history.md](backlog-pipeline-history.md): uma linha por item, com o tipo, a data e as histórias que gerou.
- **(fixa)** O histórico **não é lido** a cada sessão: a IA só escreve nele quando um item sai, e só o lê a pedido do usuário ou quando um item volta.
- **(padrão)** **Limpeza:** ao escrever no histórico, a IA remove as linhas com mais de **6 meses**. O git guarda o que saiu. O projeto pode mudar o prazo na configuração.
- **(fixa)** O pipeline acompanha a construção do backlog, não a execução: o item sai quando a história é validada, não quando é desenvolvida.

### 6.9 Item cuja definição está numa branch

Quando a definição do item é uma proposta numa branch ([processo de definição](../definitions/process.md), seção 3.1), o `main` ainda não a tem, e o card é o único aviso de que ela existe.

- **(padrão)** O card vai para o pipeline do `main`, com o **Type** que o software pede (6.3) e a **Stage** do momento (em geral **Refine**, quando já está escrita e falta validar).
- **(padrão)** **Missing** começa com o **link da branch** e diz quem precisa validar e o que falta. **Where defined** aponta para a branch e, quando útil, para a comparação com o `main`.
- **(fixa)** Vale a Definition of Ready (6.5): ela exige as regras **validadas na definição**, e isso quer dizer **no `main`**. Item com a definição ainda só na branch não passa de **Refine**.
- **(padrão)** Com a branch juntada ao `main`, o card passa para **Ready**, e o link da branch sai de Missing ("nada").
- **(padrão)** Se a proposta é descartada, o card sai do pipeline; o que valer a pena guardar vai para `archive/`, e a branch é apagada.
