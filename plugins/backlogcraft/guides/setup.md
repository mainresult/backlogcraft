# Preparação

Quando usar: não há configuração do projeto (o `README.md` da pasta de delivery com a configuração). Serve para um produto novo e para adotar um projeto que já tem documentação.

## 0. Apresentar

Antes de qualquer pergunta, diga em poucas linhas o que vai acontecer, em linguagem simples. A skill entrega o que um PO entrega, a definição do produto e o backlog, e quem decide é sempre o usuário:

> O objetivo é o backlog. Mas, no BacklogCraft, não existe backlog sem definição: é a única regra que não se negocia. Quando a definição falta, a skill não recusa: escreve a definição antes, com você.
>
> 1. **Organizar:** monta a estrutura de documentação do produto.
> 2. **Escrever a verdade:** antes de qualquer backlog, escreve a definição do produto. Num projeto que já existe, ela vem do que já há: documentos, histórias já escritas e o próprio código. Onde as fontes divergem, quem decide é você.
> 3. **Escrever o backlog:** épicos e histórias derivados da definição, e enviados à ferramenta de gestão.

Diga também que o usuário pode perguntar qualquer coisa que não entender.

## 1. Examinar

1. Veja o que já existe: repositórios, pastas de documentação, discovery (briefing, PRD, entrevistas), definições, protótipo, design, ferramenta de gestão, guia para IAs (`AGENTS.md`).
2. Leia [../reference/configuration.md](../reference/configuration.md) (as perguntas) e [../reference/docs-structure.md](../reference/docs-structure.md) (a estrutura sugerida).
3. Decida o caso:
   - **Produto novo:** não há documentação organizada.
   - **Adoção:** já há documentação, talvez com outra organização ou outros nomes.

## 2. Propor e confirmar

1. **Pergunte só o que o usuário precisa decidir**, em linguagem simples e sem termos técnicos (repositório, identificador, sync). O resto fica no padrão, dito numa frase: "o resto fica no padrão; você pode mudar depois".
2. **O que deduzir do projeto, confirme; nunca suponha.** Por exemplo, uma pasta chamada `jira-export` sugere o Jira, mas a pergunta é "qual ferramenta de gestão vocês usam (por exemplo, Jira)?".
3. **Pergunte em etapas.** Cada pergunta é feita quando a resposta passa a ser necessária, **no máximo três por vez**. Perguntar tudo no início cansa e pede decisões que o usuário ainda não tem como tomar.

   | Quando | O que perguntar |
   |---|---|
   | **Agora**, antes de criar a estrutura | O **nome do produto e o lugar** da documentação, numa pergunta só (abaixo). **Em que pasta** as sessões de IA são abertas, se não for óbvio: o repositório de documentação ou uma pasta acima dele ([conferir antes de recomendar](#pasta-das-sessões)). Na adoção, o que muda nos documentos que já existem (seção 3). |
   | **Produto novo**, antes do primeiro assunto | **Para quem é** e **como será usado ou contratado**: a base do produto ([definição](definition.md)). |
   | Ao **definir ou importar** o primeiro assunto | Se há **código** para consultar, **dizendo por quê**: o código mostra o que o produto faz hoje; a IA compara com documentos e histórias e pergunta onde forem diferentes; só lê, nunca altera. Se há **histórias já escritas** sobre o assunto e o alcance (só as pendentes, também as desenvolvidas, ou daqui em diante). |
   | Antes do **mapa de épicos** | Os **componentes**: as partes do produto que são construídas separadamente (app de celular, site, painel interno) ou nenhuma; e se fazem as mesmas coisas. |
   | Antes do **primeiro envio** | A **ferramenta de gestão** de tarefas, com endereço e projeto, e a forma de envio (seção 5). |

   - O que ficou para depois é registrado na tabela **A definir** da configuração, com o momento de perguntar. O que o projeto já sugere (o endereço do Jira num documento, por exemplo) é anotado ali como "visto em <documento>, a confirmar". Os guias de [definição](definition.md), [importação](import.md) e [delivery](delivery.md) conferem essa tabela.
   - O usuário adiantou uma resposta? Grave e não pergunte de novo. Quer decidir tudo agora? Siga a vontade dele.
   - Diga, numa frase, que as outras perguntas virão quando forem necessárias.

### Nome e lugar

Vale para produto novo e para a adoção em que as definições serão importadas. Definições já organizadas num repositório ficam onde estão: pule esta parte.

1. **Nome do produto:** deduza da pasta aberta ou dos documentos e confirme, porque o nome da pasta pode não ter a grafia certa. Sem pista, pergunte.
2. **Nome da pasta:** `<produto>-product`, em minúsculas, sem acentos e com hífen no lugar de espaço. Não peça um sufixo: mostre o nome pronto, e o usuário muda se quiser.
3. **Lugar:**

   | Pasta aberta | Onde criar |
   |---|---|
   | Vazia, ou com documentos soltos ou vários repositórios | Dentro dela. |
   | É um repositório de código | Ao lado dela, para não misturar os dois. Sobre onde abrir as próximas sessões, veja [Pasta das sessões](#pasta-das-sessões). |
   | Vazia e já com o nome escolhido para a documentação | Ela mesma, sem criar outra dentro. |

4. **Já existe uma pasta com esse nome?** Veja o que há nela antes de propor. Nunca sobrescreva nem misture arquivos.

   | O que há nela | O que fazer |
   |---|---|
   | Nada | Use. |
   | Configuração do BacklogCraft | O projeto já foi preparado: continue nela, sem recriar ([SKILL.md](../SKILL.md)). |
   | Documentação do produto | Pergunte se é ela que deve ser adotada. Com o sim, siga como adoção. |
   | Código ou outra coisa | Não toque. Diga o que encontrou e peça outro nome, sugerindo `<produto>-product-management`. |

5. **Pergunte com o caminho completo:** "O produto se chama **Sala Fácil**? Vou criar a documentação em `<caminho>/sala-facil-product`. Pode ser, ou prefere outro nome ou lugar?" Só crie depois do sim.

### Pasta das sessões

Antes de propor ou aceitar uma pasta acima do repositório de documentação, confira se ela é um repositório git (`git -C <pasta> rev-parse --show-toplevel`). **Se não for**, o `AGENTS.md`, o `CLAUDE.md` e a cópia da skill gravados nela existem só neste computador: quem clonar o projeto não recebe a regra central. Recomende abrir as sessões no repositório de documentação, dizendo isso em linguagem simples. Se o usuário mantiver a pasta de cima, siga a escolha, registre na configuração "regra da pasta das sessões: só neste computador" e grave a regra e a cópia da skill também no repositório de documentação.

### Standards

Standards são o modelo de como escrever cada documento. O BacklogCraft traz um conjunto completo e o usa como padrão: **não pergunte sobre modelo de escrita nem comente o assunto**. A linha da tabela de pastas (abaixo) basta. Antes de ver um documento pronto, o usuário não tem como avaliar um modelo; quando quiser algo diferente, ele diz, e a skill trata ([ajuste](adjust.md#escrever-de-outro-jeito)).

- Copie sempre a pasta [standards/](../templates/docs-repository/standards/) para o repositório de documentação e aponte a configuração para ela. Se já existe lá uma pasta `standards/` com outro conteúdo, não misture nem sobrescreva: copie para `standards-backlogcraft/`.
- **Única exceção:** o guia para IAs do projeto (`AGENTS.md`, `CLAUDE.md`) já manda seguir um padrão de escrita, ou o usuário falou de um. Então vale esse: diga numa frase qual vai seguir, sem perguntar, e grave como em [usar o padrão do usuário](adjust.md#usar-o-padrão-do-usuário).

### Antes de criar

1. **Mostre todas as pastas**, para o usuário conhecer a estrutura e escolher: uma tabela com o nome, para que serve em palavras simples e a situação no projeto. Vale também na adoção, em que o usuário precisa ver o que já tem, o que falta e o que é opcional.

   | Pasta | Para que serve | Situação a mostrar |
   |---|---|---|
   | Discovery | O material de origem: briefing, entrevistas, pesquisas, mocks em teste. Vale menos que as definições. | existe, existe com outro nome (diga qual) ou será criada |
   | Definições | O que vale: entidades, fluxos, telas, notificações (e-mails e avisos) e padrões de interface. | idem, e diga qual desses tipos ainda não tem pasta |
   | Roadmap | O que falta fazer ou decidir, e a fila do que vai virar história. | idem |
   | Delivery | Os épicos e as histórias. | idem |
   | Archive | O que foi parte do produto e saiu. | idem |
   | Standards | O modelo de como escrever cada documento. | será criada |
   | Design | Marca e design system. | opcional: diga para que serve e recomende (sem ela, se ainda não há marca nem padrão visual) |

   Diga em uma frase que pasta vazia não é pendência: fica pronta para quando houver o que guardar.
2. Grave só o que o usuário confirmar ou mudar.

## 3. Criar

**Branch antes de alterar.** Em repositório que já existe (na adoção, o de documentação; na regra central, os outros), confira `git status` e a branch atual e crie uma branch própria **antes do primeiro arquivo alterado**, com o mesmo nome em todos os repositórios da preparação. Havendo alteração sem commit no caminho, pergunte antes como guardá-la. Vale também para repositório compartilhado em que automação escreve. Criar a branch não é pedido de commit.

**Produto novo**

1. Crie a pasta com o nome e no lugar confirmados ([Nome e lugar](#nome-e-lugar)) e inicie o git nela (`git init`), só no computador. O repositório remoto (GitHub ou outro) é perguntado ao concluir (seção 6).
2. Copie [../templates/docs-repository/](../templates/docs-repository/) com a mesma árvore, **menos**:
   - o `README.md` da raiz dos modelos;
   - a ficha e o script da ferramenta (`delivery/tool-jira.md` e `delivery/publish-jira.mjs`), se ela ainda não foi definida: entram quando for.
3. Preencha `<Produto>`, as datas e, no topo de cada processo copiado (os standards já trazem a origem no README da pasta), a linha "Origem: BacklogCraft, versão <versão>, dd/mm/aaaa". A versão é a da primeira entrada do [CHANGELOG](../CHANGELOG.md); ela vai também para a linha **Versão do BacklogCraft** da configuração, que é a usada para saber se o projeto precisa de atualização.
4. **Limpe o que é só do modelo:** a linha "Situação: modelo…" dos processos e da ficha sai (a linha Origem a substitui), e nada de exemplo fica no projeto.
5. Pastas que o usuário não quis (por exemplo, `design/`) não são criadas.

**Adoção**

Combine com o usuário o caminho para as definições:

| Situação | Caminho |
|---|---|
| Definições já organizadas num repositório, com links de fora para elas | **Manter no lugar:** não mova nem renomeie; registre na configuração a organização que o projeto já usa (pastas, prefixos, dígitos das regras, nome do campo da chave). O processo copiado vale com esses ajustes. |
| Definições espalhadas ou informais (documentos soltos, planilhas, conversas, na cabeça do usuário) | Criar o repositório de documentação como em **Produto novo**, acima, e **importar** para `definitions/`, um assunto por vez ([import.md](import.md)). Os documentos originais são copiados, não movidos, a menos que o usuário escolha; o código só é lido. |
| Parte organizada, parte não | Manter o que está organizado e importar o resto aos poucos. |

O **backlog que já existe** (histórias na ferramenta ou em documentos) e o **código** são perguntados na [importação](import.md) do primeiro assunto, não agora. Diga só que histórias sem definição ganharão a delas por ali, no alcance que o usuário escolher.

Em todos os casos, acrescente só o que falta, conforme a tabela mostrada ao usuário:

- a pasta de **delivery** (configuração, processo, `backlog.mjs` com a pasta `lib/` e, com a ferramenta definida, ficha e script);
- o **roadmap** (`pending/`) e o Backlog Pipeline (`pipeline/`), e os processos de definição e do roadmap;
- **discovery** e **archive**, com os guias das pastas, e a pasta de **notificações** dentro das definições, mesmo vazias, a menos que o usuário não queira;
- os **standards** ([como](#standards)); `design/`, só se o usuário quiser.

**Pasta equivalente com outro nome** (por exemplo, uma pasta de itens descartados no papel de archive): não crie outra. Registre na configuração qual pasta cumpre o papel e, se o usuário quiser, acrescente a ela o guia do modelo.

## 4. Configuração e regra central

1. Escreva a configuração no `README.md` da pasta de delivery, com os standards, a tabela **A definir** e, quando a ferramenta estiver definida, o bloco JSON da seção "Configuração do script".
2. **Regra central no guia para IAs.** O modelo de [AGENTS.md](../templates/docs-repository/AGENTS.md) vai para o repositório de documentação. Se as sessões são abertas numa pasta acima dele, crie também ali um `AGENTS.md` curto com a regra central e os caminhos a partir dessa pasta, apontando para o guia do repositório. Se o arquivo já existir, só acrescente a regra. O guia manda abrir a skill em toda conversa sobre o produto, **se ela estiver disponível**, e, sem ela, ler o processo da etapa: assim continua valendo se a skill for removida e em outras IAs. No `AGENTS.md` da pasta acima, inclua também essa instrução.
3. **O Claude Code lê o `CLAUDE.md`, não o `AGENTS.md`.** Na pasta onde as sessões são abertas, crie um `CLAUDE.md` com a linha `@AGENTS.md` (ou acrescente a linha ao que existir), para que a regra seja carregada em toda sessão. Se o repositório de documentação fica numa pasta abaixo, acrescente também `@<pasta-da-documentação>/AGENTS.md`, para que o guia dele, com a tabela "Onde fica cada coisa", também seja carregado.
4. **Aviso das branches ao abrir a sessão.** O modelo traz `.claude/settings.json` com um comando que roda `delivery/backlog.mjs branches --inicio` quando a sessão abre e depois de a conversa ser resumida: só lê, e fica em silêncio quando não há nada em andamento. Diga ao usuário, numa frase, que ele existe. Vai para a pasta **onde as sessões são abertas**; se for uma pasta acima do repositório de documentação, acrescente o nome dele ao caminho (`$CLAUDE_PROJECT_DIR/<pasta-da-documentação>/delivery/backlog.mjs`). Quem tem o plugin instalado não precisa disso na pasta acima: o próprio plugin mostra o aviso ali, sem repetir. Já existe um `settings.json`? Acrescente só esse comando, sem mexer no resto. Vale só para o Claude Code; nas outras ferramentas de IA, o `AGENTS.md` manda rodar à mão.
5. **Regra nos outros repositórios do projeto** (código, protótipo, outros). Trate depois de criada a estrutura, separado das primeiras perguntas. Siga a seção [Outros repositórios](#outros-repositórios) abaixo.
6. Copie esta skill inteira (a pasta dela, sem `.claude-plugin/`, `hooks/` nem `.in_use`, que são do plugin instalado) para `.claude/skills/backlogcraft/` da pasta onde as sessões são abertas, para que qualquer pessoa da equipe a tenha ao clonar, sem instalar o plugin.

### Outros repositórios

Quem programa também usa IA. Sem a regra central no repositório de código, a IA de lá pode mudar o comportamento do produto direto no código: a definição fica desatualizada, deixa de ser a verdade, e o backlog que nasce dela passa a estar errado.

**Nunca escreva em outro repositório sem o consentimento do usuário.** Para cada repositório:

1. **Explique** em linguagem simples o que vai fazer (acrescentar um trecho curto ao guia para IAs daquele repositório) e por quê (o parágrafo acima). **Mostre o texto exato**, a partir do [modelo](../templates/other-repository/AGENTS.md), e **espere o sim**, repositório por repositório.
2. **Com o sim:** acrescente o trecho ao `AGENTS.md` do repositório (crie o arquivo se não existir) e a linha `@AGENTS.md` ao `CLAUDE.md` dele. Siga as regras daquele repositório (branch antes de alterar, pull request); commit só com pedido.
3. **Sem o sim:** explique a consequência **uma vez**, sem insistir: "sem a regra nesse repositório, o BacklogCraft não consegue garantir que a definição continue sendo a verdade; mudanças feitas lá podem não chegar à definição nem ao backlog". Respeite a decisão: registre "recusada em dd/mm" na tabela de repositórios e crie uma pendência em Pontos de atenção do roadmap. Não pergunte de novo. Só volte ao assunto diante de evidência concreta, como uma dúvida do desenvolvimento ou uma importação mostrando que o código mudou sem passar pela definição.
4. **Sem permissão para alterar o repositório** (de outra equipe, por exemplo): grave a regra **no computador do usuário**, para valer nas sessões dele:
   - se as sessões são abertas numa pasta acima do repositório, o `CLAUDE.md` dessa pasta (passo 4.3) já vale para ele, porque o Claude Code lê o `CLAUDE.md` das pastas acima de onde a sessão abre;
   - se o repositório fica em outro lugar, grave o trecho num `CLAUDE.local.md` na raiz dele e garanta que fique fora do git, acrescentando-o ao `.git/info/exclude` (que é local e não vai para o repositório).

   Avise o limite: isso vale só para o Claude Code, no computador do usuário. Quem programa em outro computador, ou usa outra IA, não recebe a regra. Por isso, **entregue também o texto pronto** para o usuário repassar a quem tem acesso. A situação fica "só local".

Registre cada repositório na tabela **Repositórios do projeto** da configuração: repositório, papel (código, protótipo, outro), onde fica e situação da regra (gravada, só local, recusada, com a data). É ela que a verificação do início do trabalho usa.

**Pasta de código sem git** (o código existe, mas não está num repositório): registre também, com "sem git" em Onde fica. Ela não tem guia próprio: a regra central vale pelo `AGENTS.md` da pasta onde as sessões são abertas, se ela estiver abaixo dessa pasta; senão, a situação é "só local".

Avise o usuário: "repositório novo **na pasta onde as sessões são abertas** eu percebo sozinha; repositório **em outro lugar** (outra pasta, outra máquina, só no servidor), me avise quando existir".

## 5. Ferramenta

Feita quando a ferramenta for definida, em geral antes do primeiro envio. Sem ela, a preparação termina e a definição e o backlog podem ser escritos normalmente. Ao definir: grave o endereço e o projeto na configuração, copie a ficha e o script dos [modelos](../templates/docs-repository/delivery/) e tire a linha da tabela **A definir**. Se o repositório de documentação já tem cópia remota, preencha `repositoryUrl` com o endereço dos arquivos na `main` (por exemplo, `https://github.com/<conta>/<repositório>/blob/main`).

1. **Teste primeiro o acesso que já existe**, pela API: `node <pasta da skill>/templates/docs-repository/delivery/publish-jira.mjs acesso --site <endereço> --project <CHAVE>`. O script roda de dentro da skill, antes de qualquer arquivo ser criado no projeto, e só lê. Faça o teste também quando o conector pedir autorização: o acesso pela API pode já estar pronto.
2. Siga a tabela de resultados da [ficha](../templates/docs-repository/delivery/tool-jira.md#acesso): o que fazer sem variáveis, com token recusado ou com uma conta que não vê o projeto, inclusive o **segundo par de variáveis** para outra conta. Nunca peça o token na conversa, nem o grave em arquivo, nem substitua variáveis que já existem.
3. O conector da IA ou o envio manual são escolha do usuário, nunca uma troca silenciosa. Avisos sobre o consumo: ficha, "Quando o usuário escolhe o conector".
4. Na adoção com itens já na ferramenta: os que já estão nos arquivos, atualize a situação com `situacao` (comparar o texto, com `conferir`, só se o usuário quiser); os que só existem lá, veja com `listar` e traga pela [importação](import.md).

5. **Acompanhamento**, perguntado uma vez, antes do primeiro envio: "Depois de enviar as histórias, quer que eu avise, ao começarmos o trabalho, se algo mudou nelas na ferramenta? Se não, eu confiro só quando formos alterar uma história." Grave a resposta na linha **Acompanhamento** da configuração; sem resposta, vale "Até o envio". Só quem usa a API tem o aviso.

## 6. Concluir

1. Resuma o que foi criado e o que ficou com o padrão, incluindo a situação da regra em cada repositório.
2. Pendências da preparação vão para o roadmap. O que está na tabela **A definir** não precisa de pendência lá: será perguntado no momento certo.
3. **Commit só se o usuário pedir**, também no repositório recém-criado; envio ao repositório remoto só com pedido explícito.
   - No primeiro commit, pergunte sobre a [cópia remota](#cópia-remota).
4. Diga que dá para ver e mudar as escolhas quando quiser, pedindo "mostre as configurações".
5. Sugira o próximo passo: em produto novo, as duas perguntas da base do produto; senão, definir o primeiro assunto ([definition.md](definition.md)).

### Cópia remota

Pergunta feita uma vez, no primeiro commit de um repositório de documentação que só existe no computador: "Quer guardar o projeto também no GitHub (ou no serviço que a equipe usa)? Serve de cópia de segurança e permite trabalhar em equipe." O sim autoriza a criação e o envio; diga isso na pergunta.

- **Antes de criar**, confirme a conta ou organização e confira se já existe lá um repositório com o mesmo nome. Se existir, não envie nada para ele: mostre o endereço e pergunte se é o do projeto ou se prefere outro nome.
- Crie sempre **privado**, com a descrição da [estrutura](../reference/docs-structure.md#pastas). Sem acesso pela IA, diga como criar pelo site e ligue o endereço que o usuário passar.
- Grave a resposta na linha **Cópia remota** da configuração: o endereço, ou "só no computador, dd/mm/aaaa". Com endereço e ferramenta de gestão definida, preencha também `repositoryUrl` na "Configuração do script", para as citações de tela e mock virarem link. Com ela gravada, não pergunte de novo. Os envios seguintes continuam só com pedido.
