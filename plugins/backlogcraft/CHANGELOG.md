# Notas de versão do BacklogCraft

A primeira entrada é a **versão atual** da skill. O número é o mesmo do `.claude-plugin/plugin.json`.

Cada projeto anota na configuração (`delivery/README.md`, linha **Versão do BacklogCraft**) a versão com que foi preparado ou atualizado. Quando a da skill é mais nova, a IA lê só as entradas entre as duas, junta o que pedem e oferece a atualização ao usuário ([guia de ajuste](guides/adjust.md)). Cada entrada tem duas partes:

- **Na skill:** o que mudou, em poucas linhas.
- **Num projeto existente:** o que criar ou alterar no repositório de documentação, e o que é opcional. Definições e histórias já escritas não mudam com a versão.

## 0.16.0 — 02/01/2027

**Na skill:**

- **Releases e ambientes** (processo de delivery, seção 9): o status diz se a história está pronta e em que ambiente de teste está; a release diz em que entrega ela sai e se já está em produção. Done quer dizer pronta para produção.
- **Release publicada está fechada:** o envio ao Jira agora recusa história nova em versão Released ou Archived (antes, só avisava). Defeito achado depois é item novo, em outra release.
- **Homologação opcional**, escolhida na configuração, com as colunas `Waiting Deploy HML` e `HML Test` antes de Done.
- **Projeto sem ferramenta de gestão:** releases em `delivery/releases/`, um arquivo por versão, com os campos do Jira. `node delivery/backlog.mjs releases [número]` mostra o avanço por épico e o que contradiz as regras.
- **Texto da loja** em cada release, por idioma, proposto a partir das histórias e validado antes de publicar.

**Num projeto existente:**

1. Trocar `delivery/backlog.mjs`, `delivery/publish-jira.mjs` e a pasta `delivery/lib/` pelas cópias novas.
2. Copiar a seção 9 para o `delivery/process.md` do projeto, com a frase da versão de entrega no fim da seção 0, e, se usa o Jira, a linha de Fix version da ficha.
3. Acrescentar a seção Releases e ambientes ao `delivery/README.md`. Perguntar se há homologação; sem resposta, não há, e nada muda nos status.
4. Opcional, só sem ferramenta: releases em arquivo ([ajuste](guides/adjust.md#mudar)).
5. Gravar `Versão do BacklogCraft: 0.16.0` na configuração.

## 0.15.2 — 30/12/2026

- **Atualização recomendada com firmeza:** a skill diz "Sugiro atualizar agora", com o ganho para o projeto, e só então pergunta se pode começar.
- **Aviso das branches também na pasta de cima:** quem abre as sessões numa pasta acima do repositório de documentação passa a ver, ao abrir, o que está em andamento nas branches. Quem mostra é o plugin (`hooks/show-branches.mjs`), sem criar nada no projeto.
- **Migração sem sobras:** a legenda do Status, que é texto do modelo, e a apresentação de uma lista vazia do roadmap não viram mais arquivo à parte. Texto do projeto continua guardado.

**Num projeto existente:** nada a fazer além da troca da cópia da skill e dos scripts de `delivery/`.

## 0.15.1 — 30/12/2026

- **Versão nova é oferecida como pergunta:** a skill termina com "posso atualizar agora?", em vez de só comentar que existe uma versão mais nova, e não adia por conta própria. No Claude Code, o plugin confere a versão ao abrir a sessão (`hooks/check-version.mjs`): só lê, não usa a internet e fica em silêncio quando está tudo certo. Para desligar num projeto: `**Aviso de versão nova:** desligado` na configuração.
- **Branch em andamento não segura mais a migração dos controles:** é convertida depois do `main`, pelo mesmo comando, e as duas juntam sem perder texto. O passo a passo está no guia de ajustes.

**Num projeto existente:** nada a fazer além da troca da cópia da skill. Projeto que ainda não levou a 0.15.0 leva as duas juntas.

## 0.15.0 — 30/12/2026

**Na skill:**

- **O trabalho inteiro anda numa branch, e um script mostra todas:** cada item do pipeline é um arquivo em `roadmap/pipeline/`, alterado na branch do assunto, da definição às histórias. Ninguém volta ao `main` para atualizar o controle. `node delivery/backlog.mjs branches` lê o `main` e todas as branches e avisa o que o git não avisa: o mesmo documento em duas branches, número repetido, documento alterado depois da conferência, história que cita definição de outra branch, história que ficou com a regra antiga, item que já pode ser fechado. No Claude Code, roda sozinho ao abrir a sessão. Regras na seção 3.1 do `definitions/process.md`.
- **Um arquivo por registro:** pipeline, histórico (etapa Closed), pendências do roadmap, ordem dos épicos e registros de mocks deixam de ser listas num arquivo só. As listas são montadas por `backlog.mjs` (`pipeline`, `roadmap`, `mapa`, `assuntos`, `registros`). Duas equipes deixam de ter conflito nesses arquivos.
- **História nasce de definição aceita, no `main` ou na mesma branch**, e é escrita numa branch. O **envio** à ferramenta só sai do `main` do repositório remoto: o script passa a recusar o que ainda não está lá.
- **Conferência antes do Ready em três passos:** abrir os documentos e também os mocks, gravar cada lacuna na hora e só então mostrar ao usuário. Os mocks entram em `checked_docs`.
- **Antes de juntar uma branch que altera história já enviada**, a situação é consultada na ferramenta, e não no arquivo.
- **Envio repetido:** item novo que já existe na ferramenta com o mesmo título, e cuja chave ainda não chegou aos arquivos, não é criado de novo. O script procura outra vez antes de cada criação e para se outra pessoa estiver enviando.
- **O ok do envio inclui o commit e o push das chaves** gravadas pelo envio, e só delas.
- **Conferência antes do Ready** fica no item, em `checked` (data e hora) e `checked_docs`.
- `proximo-id` conta os números usados nas outras branches; a importação também.
- Sai a "Última Atualização" do topo das definições: o git guarda a data. Mudaram os standards de entidade, fluxo, tela, notificação, ligação e épico (campo `order`).

**Num projeto existente:** as partes dependem umas das outras; leve todas juntas ou nenhuma.

1. Ver as branches abertas e avisar a equipe. As prontas são juntadas antes; as em andamento são [convertidas depois do `main`](guides/adjust.md#branch-aberta-na-migração).
2. [Migrar os controles](guides/adjust.md#migrar-os-controles-para-um-arquivo-por-registro): copiar os scripts, simular e converter, com o sim do usuário.
3. Copiar para o projeto a seção 3.1 e as seções 4, 7 e 9 do `definitions/process.md`; o `roadmap/README.md`; as seções 2, 3, 5 e 7 do `delivery/process.md`; e, no `AGENTS.md`, "Como o trabalho anda nas branches", a tabela "Onde fica cada coisa" e "Regras do repositório". Ajustes próprios do projeto são mantidos.
4. Acrescentar o comando de início ao `.claude/settings.json` da pasta das sessões ([preparação](guides/setup.md#4-configuração-e-regra-central), seção 4, passo 4).
5. Atualizar os standards ([ajuste](guides/adjust.md#atualizar-os-standards)).
6. Quem usa o BacklogCraft Board precisa da versão dele que lê o formato novo.
7. Gravar `Versão do BacklogCraft: 0.15.0` na configuração.

## 0.14.10 — 30/12/2026

**Na skill:**

- **Conferência antes do Ready:** antes de marcar um item como Ready e antes de juntar a branch da definição, a IA relê os documentos do item e procura o que quem for construir teria de inventar: mensagens de erro, estados vazios e limites; textos em todos os idiomas; conceitos sem entidade; o que só está no mock. O Status e "nenhum ponto em aberto" não bastam. As lacunas são mostradas antes da junção, e a coluna Missing guarda a data e os documentos relidos. Juntar a branch não torna mais o item Ready.

**Num projeto existente:**

1. Copiar para o `roadmap/README.md` do projeto o item 7 e a "Conferência antes do Ready" da seção 6.5, a linha **Missing** da tabela 6.2 e o quarto item da seção 6.9.
2. Copiar o item "Valida, depois junta" da seção 3.1 do `definitions/process.md` e a regra do `main` em "Regras do repositório" do `AGENTS.md`.
3. Itens que já estão em Ready: fazer a conferência quando a história for escrita. Não é preciso revisar todos de uma vez.
4. Gravar `Versão do BacklogCraft: 0.14.10` na configuração.

## 0.14.9 — 23/12/2026

**Na skill:**

- **Definição em andamento na branch:** a definição que cria, altera ou retira algo já decidido não é escrita no `main`, que guarda só a verdade validada. Ela vive numa branch por assunto, e o `main` recebe apenas um card no Backlog Pipeline com o link da branch (`definitions/process.md`, seção 3.1, e `roadmap/README.md`, seção 6.9). Validada, a branch entra no `main` inteira e o card passa para Ready. Duas propostas na mesma entidade seguem cada uma na sua branch, e a segunda traz o `main` antes de entrar. Mudança pequena, decidida na conversa e juntada no mesmo dia, dispensa o card. Épico e história só saem do `main`. A Definition of Ready passa a exigir as regras validadas **no `main`**. O card é criado no `main` antes da branch. Na branch da proposta só muda a definição: os controles compartilhados (roadmap, pipeline, delivery) só mudam no `main`, e o envio à ferramenta é feito só a partir do `main` atualizado.

**Num projeto existente:**

1. Copiar a seção 3.1 para o `definitions/process.md` do projeto e a seção 6.9 (e o item 1 da Definition of Ready, 6.5) para o `roadmap/README.md`.
2. Acrescentar a regra do `main` em "Regras do repositório" do `AGENTS.md` do projeto, e a regra do envio só pelo `main` à seção 7 do `delivery/process.md`.
3. Definição que já está numa branch sem card: criar o card no pipeline do `main`, com o link da branch.
4. Gravar `Versão do BacklogCraft: 0.14.9` na configuração.

## 0.14.8 — 22/12/2026

**Na skill:**

- **Fluxo com caminhos, pontos de decisão e diagrama:** a seção de etapas do fluxo separa a etapa (uma ação, com quem faz) do fluxo (o caminho entre as etapas). Traz o catálogo das etapas e, em seguida, o fluxo principal, os fluxos menores (no mesmo documento, quando uma etapa tem outro começo) e as ações a qualquer momento. Cada fluxo tem começo, fim, um diagrama obrigatório em bloco `mermaid` (`flowchart`, ou raias `swimlane-beta` quando o trabalho passa entre atores) e uma tabela dos pontos de decisão (`PD1`…) com os caminhos e a regra. O texto continua sendo a fonte da verdade. Mudou o standard de fluxo.

**Num projeto existente:**

1. Atualizar o standard de fluxo ([ajuste](guides/adjust.md#atualizar-os-standards)). Arquivo não adaptado é substituído pelo novo; arquivo adaptado recebe as mesmas mudanças, mantendo as adaptações.
2. Fluxos já escritos: acrescentar o diagrama e a tabela dos pontos de decisão a cada um, e converter para `mermaid` o desenho feito com caracteres (`──►`). Fluxo com vários caminhos distintos (por exemplo, entrar e sair) separa o fluxo principal dos menores. Sem converter, nada quebra: a regra vale para o fluxo escrito ou alterado, e não é preciso renumerar etapas já citadas.
3. Gravar `Versão do BacklogCraft: 0.14.8` na configuração.

## 0.14.7 — 22/12/2026

**Na skill:**

- **Relacionamentos das entidades em linha curta:** cada relação vira uma linha `- **Texto da ligação** [Outra entidade](Entity-Outra.md)`, com até 4 palavras, sem citar as entidades e sem explicação depois do link. Cada relação é escrita uma vez só, na melhor direção. O que pedir mais que o texto curto vai para uma Regra da Entidade ou um fluxo. Mudaram os standards de entidade e de ligação entre artefatos.

**Num projeto existente:**

1. Atualizar os standards de entidade e de ligação ([ajuste](guides/adjust.md#atualizar-os-standards)). Arquivo não adaptado é substituído pelo novo; arquivo adaptado recebe as mesmas mudanças, mantendo as adaptações.
2. Opcional: converter os relacionamentos das entidades já escritas, entidade por entidade, levando para uma Regra da Entidade o que a explicação dizia e nenhuma regra ainda diz. Sem converter, nada quebra: o formato novo vale para o que for escrito ou alterado.
3. Gravar `Versão do BacklogCraft: 0.14.7` na configuração.

## 0.14.6 — 20/12/2026

**Na skill:**

- **Script do Jira único:** junta melhorias vindas do uso num projeto real.
  - `comentarios IDs` mostra autor, data e texto dos comentários das histórias citadas. Só lê.
  - `mover` passa o card sem responsável para quem roda o comando; com responsável, mantém, a não ser com `--assumir`.
  - `statuses`, na configuração, lista os status do quadro; a conferência avisa quando aparece um fora da lista.
  - O arquivamento de decisões de implementação, ao chegar em Done, só roda no repositório que tem `delivery/dev-decisions/dev-decisions.mjs`. Nos demais, nada muda.

**Num projeto existente:**

1. Trocar `delivery/publish-jira.mjs` pela cópia nova (nada mais é obrigatório). Quem já tem o arquivo alterado à mão compara antes de trocar.
2. Opcional: `statuses` na configuração do script, e `comentarios` e `--assumir` no README de delivery.
3. Gravar `Versão do BacklogCraft: 0.14.6` na configuração.

## 0.14.5 — 19/12/2026

**Na skill:**

- Crédito de autoria na própria linha do copyright, para a licença voltar a ser reconhecida como MIT.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Gravar `Versão do BacklogCraft: 0.14.5` na configuração.

## 0.14.4 — 19/12/2026

**Na skill:**

- Crédito de autoria na licença e no README.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Gravar `Versão do BacklogCraft: 0.14.4` na configuração.

## 0.14.3 — 19/12/2026

**Na skill:**

- **Exemplos dos standards** trocados por exemplos neutros (uma biblioteca).

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Atualizar os standards é opcional: mudaram só os exemplos.
3. Gravar `Versão do BacklogCraft: 0.14.3` na configuração.

## 0.14.2 — 19/12/2026

**Na skill:**

- **Resumo, lista, quadro e situação do backlog** saem sempre do script, sem tabela própria da IA.
- **Regra de tela** (`RT`/`SR`) no `sources` liga à tela, e não a uma entidade de nome parecido.
- `backlog.mjs` sem argumentos mostra o uso sem terminar como erro; singular no resumo.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Copiar `backlog.mjs` e a pasta `lib/` para a pasta de delivery.
3. No `AGENTS.md` do repositório de documentação, acrescentar a frase sobre pedido de resumo (copiar do modelo).
4. Gravar `Versão do BacklogCraft: 0.14.2` na configuração.

## 0.14.1 — 19/12/2026

**Na skill:**

- Atualizar os standards passa a ser **obrigatório** na atualização para a 0.14 (o texto da 0.14.0 fazia o passo parecer opcional).

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Quem atualizou para a 0.14.0 sem atualizar os standards: fazer o passo 6 dela. Conferir também se voltou alguma seção "Onde aparece" ou "Usada em" (`node delivery/backlog.mjs migrar --simular --indices` lista).
3. Gravar `Versão do BacklogCraft: 0.14.1` na configuração.

## 0.14.0 — 19/12/2026

**Na skill:**

- **Mapa só com épicos**, com a coluna **Status** calculada das histórias e gravada só pelo script. Não é o status do épico na ferramenta.
- **Consultas** (`delivery/backlog.mjs`): resumo, quadro Kanban, histórias de um épico, todas as histórias, quem cita uma definição e próximo número livre. O que a IA lê não cresce com o número de histórias.
- **Cabeçalho como única fonte:** o envio não grava mais no mapa. Status novos: `planned` (história prevista, só com o cabeçalho) e `removed` (retirada).
- **`sources` pelo nome do arquivo**, sem `.md` (`Entity-Pedido.RE001`).
- **Sem seções "Onde aparece" e "Usada em":** quem cita um documento é consultado.
- **Ordem das colunas do quadro** lida da ferramenta pelo `situacao`.

**Num projeto existente** (numa branch, e nenhum envio antes de terminar):

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Copiar para a pasta de delivery `backlog.mjs`, a pasta `lib/` e, com ferramenta, `publish-jira.mjs` e `tool-jira.md`.
3. Rodar `node delivery/backlog.mjs migrar --simular --fontes --indices` e mostrar o resultado ao usuário. Divergência entre o mapa e um cabeçalho para a migração: acertar e repetir.
4. Com o sim, rodar sem `--simular`. `--fontes` (reescreve o `sources`) e `--indices` (tira "Onde aparece" e "Usada em") são opcionais; o resto é obrigatório. O que sair como "por aproximação" ou ambíguo é conferido pelos links do texto.
5. Rodar `node delivery/backlog.mjs mapa`, acrescentar ao mapa a legenda do Status (copiar do modelo) e trocar no processo de delivery, no `AGENTS.md` e no README da pasta o que manda ler o mapa, como nos modelos.
6. **Obrigatório:** atualizar os standards do projeto ([ajuste](guides/adjust.md#atualizar-os-standards)), que passam a descrever o formato novo (história, épico, ligação, entidade e tela). Arquivo não adaptado é substituído pelo novo; arquivo adaptado recebe as mesmas mudanças, mantendo as adaptações. Sem este passo, a IA segue o standard antigo e recria o que a migração retirou.
7. Gravar `Versão do BacklogCraft: 0.14.0` na configuração.

## 0.13.0 — 19/12/2026

**Na skill:**

- **Branch na preparação:** em repositório que já existe, a branch é criada antes do primeiro arquivo alterado.
- **Pasta das sessões:** se ela não é um repositório git, a skill avisa que a regra ficaria só no computador e recomenda o repositório de documentação.
- **Commit:** pedir uma branch não é pedir commit.
- **Leitura de fontes grandes:** a skill diz o que leu e o que ficou de fora.
- **Caminhos e riscos:** o caminho diz a partir de que pasta começa; o risco é conferido antes de ser apontado.
- **Prioridade:** proposta ao criar o item no Backlog Pipeline.
- **Links na ferramenta:** com `repositoryUrl` na configuração, as citações de tela, mock, fluxo e entidade viram link.
- **Licença** dentro da pasta do plugin, que acompanha as cópias.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Com ferramenta de gestão: copiar `publish-jira.mjs` e `tool-jira.md` para a pasta de delivery e, se o repositório tem cópia remota, preencher `repositoryUrl` na "Configuração do script". Histórias já enviadas só ganham os links se forem reenviadas (marcar `sync: pending`): é opcional.
3. Em `roadmap/README.md`, na linha **Priority** da tabela do Backlog Pipeline, registrar que a IA propõe a prioridade ao criar o item.
4. Gravar `Versão do BacklogCraft: 0.13.0` na configuração.

## 0.12.2 — 17/12/2026

**Na skill:**

- **Idioma, nos READMEs:** a IA conversa em qualquer idioma; os modelos e os processos, por enquanto, estão em português.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Gravar `Versão do BacklogCraft: 0.12.2` na configuração.

## 0.12.1 — 17/12/2026

**Na skill:**

- **Ícone** do BacklogCraft, para a lista de plugins e o diretório da Anthropic.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Gravar `Versão do BacklogCraft: 0.12.1` na configuração.

## 0.12.0 — 17/12/2026

**Na skill:** primeira versão pública, em beta.

- **Versão do plugin:** a conferência encontra o plugin seja qual for o lugar de onde foi instalado.
- **Origem dos standards:** passa a indicar o BacklogCraft e a data.
- **README do plugin**, com o que ele faz no computador e com as credenciais do Jira.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. No README da pasta `standards/`, trocar a linha **Origem** pela do modelo novo, se os standards não foram adaptados.
3. Gravar `Versão do BacklogCraft: 0.12.0` na configuração.

## 0.11.8 — 17/12/2026

**Na skill:**

- **`atribuir "Nome" IDs`:** o script do Jira muda o responsável das histórias citadas pelo ID completo, só a pedido e com `--simular`. Aceita `eu` e `ninguém` no lugar do nome. Pedido do primeiro desenvolvedor, que precisava abrir o Jira para isso.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Com o Jira já configurado: copiar `delivery/publish-jira.mjs`, levar a linha **Responsável** e a seguinte à de **Comentar** para `delivery/tool-jira.md` (seção Envio) e o comando para a lista de `delivery/README.md`.
3. Gravar `Versão do BacklogCraft: 0.11.8` na configuração.

## 0.11.7 — 17/12/2026

**Na skill:**

- **Aberta em toda conversa sobre o produto:** o guia do projeto listava os casos em que a IA devia abrir a skill, e os que faltavam ficavam de fora, como a dúvida do desenvolvedor. Agora vale para qualquer assunto do produto, menos quando é só programação. Pergunta simples continua com resposta direta.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. No `AGENTS.md` do repositório de documentação e no da pasta onde as sessões são abertas, trocar a seção **Antes de agir** pela do modelo novo (no da pasta acima, com os caminhos a partir dela).
3. Gravar `Versão do BacklogCraft: 0.11.7` na configuração.

## 0.11.6 — 17/12/2026

**Na skill:**

- **Resposta ao desenvolvedor:** o guia da volta do desenvolvimento ainda dizia que o script não envia comentários, o que deixou de ser verdade na 0.11.0. Agora a IA oferece responder na história e publica pelo script.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Gravar `Versão do BacklogCraft: 0.11.6` na configuração.

## 0.11.5 — 17/12/2026

**Na skill:**

- **Envio só dos itens citados:** `publicar E01 E01-H01-M --somente` envia o épico e uma história, sem levar as outras. Serve para a amostra do primeiro envio, que antes exigia mudar a situação das histórias nos arquivos.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Com o Jira já configurado: copiar `delivery/publish-jira.mjs` e levar a linha **Só alguns itens** para `delivery/tool-jira.md` (seção Envio) e o comando para a lista de `delivery/README.md`.
3. Gravar `Versão do BacklogCraft: 0.11.5` na configuração.

## 0.11.4 — 17/12/2026

**Na skill:**

- **Estrela no GitHub:** quando um épico é validado, a IA deixa uma linha com o link do repositório, uma única vez por projeto. O pedido fica anotado na configuração.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Quem não quiser o pedido: gravar `**Pedido de estrela:** dispensado` na configuração.
3. Gravar `Versão do BacklogCraft: 0.11.4` na configuração.

## 0.11.3 — 17/12/2026

**Na skill:**

- **Atualização que não era oferecida:** quando a IA abria a cópia do projeto, e não a do plugin, ela não via que havia versão nova. Agora qualquer uma das duas confere a versão do plugin instalado.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela. Cópia anterior à 0.11.3 pode não oferecer a atualização sozinha: peça uma vez com `/backlogcraft:backlogcraft atualize este projeto para a versão nova`.
2. Gravar `Versão do BacklogCraft: 0.11.3` na configuração.

## 0.11.2 — 17/12/2026

**Na skill:** quatro esquecimentos vistos num teste real viram passos que dá para conferir.

- **Atualização pela metade:** a troca da cópia da skill vira o primeiro passo, e a versão só é gravada depois de conferi-la. A conferência inicial compara também a versão da cópia.
- **Sugestão que se perdia:** a pergunta e a sugestão são escritas no arquivo antes de irem para a resposta.
- **Quem usa o produto:** a base do produto ganha uma tabela em que cada tipo de usuário diz qual é a sua entidade, ou por que não precisa de uma.
- **Cópia remota:** a pergunta sobre guardar o projeto no GitHub passa a ser feita no primeiro commit, e a resposta fica na configuração.

**Num projeto existente:**

1. Trocar a cópia da skill em `.claude/skills/backlogcraft/` e conferir a versão dela.
2. Em `definitions/product.md`, passar a seção **Quem usa** para a tabela do modelo novo e propor a entidade de quem estiver sem.
3. Em `definitions/process.md`, levar as duas frases alteradas (seções 3 e 4).
4. Acrescentar a linha **Cópia remota** a `delivery/README.md`: o endereço, se o repositório já tem um; senão, perguntar.
5. Gravar `Versão do BacklogCraft: 0.11.2` na configuração.

## 0.11.1 — 17/12/2026

**Na skill:** o modelo de escrita deixa de ser assunto do início.

- **Standards do BacklogCraft como padrão:** a preparação os copia e usa sem perguntar. Só segue outro padrão desde o início se o guia do projeto já manda ou se o usuário falar dele.
- **Escrever de outro jeito:** quando o usuário quer um documento diferente, a IA ajusta, pergunta se vale para os próximos e, se valer, muda o standard do projeto. Ele também pode usar os próprios.
- **Sai a cópia "em avaliação"** e o roteiro de comparação.

**Num projeto existente:**

1. No `AGENTS.md` do repositório de documentação, trocar a frase sobre a pasta "Em avaliação" pela do modelo novo.
2. No README da pasta `standards/`, tirar a linha **Situação** e o parágrafo "Em avaliação", e levar o texto novo da seção Adaptar.
3. Só se a pasta estava **em avaliação**: perguntar se o usuário quer usá-la nos documentos que o padrão dele não cobre ou removê-la, e gravar na configuração. Até a resposta, continua valendo só o que a configuração indica.
4. Gravar `Versão do BacklogCraft: 0.11.1` na configuração.

## 0.11.0 — 17/12/2026

**Na skill:** o script do Jira passa a servir também a quem desenvolve. Vinda do primeiro desenvolvedor, que precisou do conector para mover os cards.

- **`mover "Coluna" IDs`:** muda a coluna das histórias citadas, pelas passagens que o fluxo do Jira oferece, e atualiza o `tool_status`. O envio continua sem mexer no status.
- **`comentar ID arquivo.md`:** publica o texto como comentário, sem repetir um que já está lá.
- Os dois só agem a pedido, em histórias citadas pelo ID completo, e aceitam `--simular`.

**Num projeto existente:**

1. Copiar `delivery/publish-jira.mjs`.
2. Atualizar `delivery/tool-jira.md` (seção Envio) e `delivery/process.md` (seção 7, Situação na ferramenta), e acrescentar os dois comandos à lista de `delivery/README.md`.
3. Gravar `Versão do BacklogCraft: 0.11.0` na configuração.

## 0.10.2 — 17/12/2026

**Na skill:**

- **Nome da situação no Jira:** o Jira traduz o nome de algumas colunas conforme o idioma da conta ("Doing", "Sendo feito"), e o `tool_status` mudava conforme quem rodava o script. Agora o nome é pedido sempre em inglês; coluna com nome criado pela equipe continua como ela escreveu.

**Num projeto existente:**

1. Copiar `delivery/publish-jira.mjs` e rodar `situacao`, que acerta os nomes já gravados.
2. Gravar `Versão do BacklogCraft: 0.10.2` na configuração.

## 0.10.1 — 16/12/2026

**Na skill:**

- **Conceito sem definição:** ao definir um assunto, a IA procura os conceitos que as definições citam e que ainda não têm entidade, a começar por quem usa o produto, e propõe os que faltam.
- **Sugestão que se perdia:** antes de responder, a IA confere se toda sugestão da resposta está também no arquivo, inclusive a de criar ou dividir uma definição.

**Num projeto existente:**

1. Atualizar `definitions/process.md` (seções 3 e 4), mantendo os ajustes do projeto, e a cópia da skill em `.claude/skills/backlogcraft/`.
2. Gravar `Versão do BacklogCraft: 0.10.1` na configuração.

## 0.10.0 — 16/12/2026

**Na skill:** a definição amadurece antes das histórias, sem virar um processo de etapas. Vinda do primeiro teste com um produto do zero.

- **História só nasce com a base definida:** o que ela usa e aquilo de que ela depende. Faltou algo, a IA diz o que vem antes e constrói essa definição na conversa. Depender de algo definido e ainda não construído continua normal.
- **Uma confirmação para regra e história** vale só para mudança pequena, com a base já definida.
- **Base do produto** (`definitions/product.md`): documento curto com o que vale para o produto inteiro. Produto novo começa por duas perguntas: para quem é, e como será usado ou contratado.
- **Gravação a cada rodada**, antes da próxima pergunta: a conversa pode parar a qualquer momento sem perder decisão nem sugestão.
- **Backlog Pipeline:** a coluna Missing só diz o que falta, e o item de que outros dependem fica em cima.
- **Retomar o trabalho** aciona a skill, e o `AGENTS.md` do projeto manda usá-la ou, sem ela, ler o processo da etapa. Com duas cópias da skill, vale a do projeto.
- **Histórias:** dúvida escrita no texto da história, definições citadas com link e dependência que aponta para um item que existe. A simulação do envio avisa a que não existe.
- **Resumo para validar** inclui o que a IA deduziu ou acrescentou.
- **Preparação:** a cópia da skill não leva mais o `.in_use`, e o processo de delivery não tem mais link para uma ficha que ainda não existe.

**Num projeto existente:**

1. Criar `definitions/product.md` a partir do modelo, com o que já está decidido e vale para o produto inteiro. Procurar no Backlog Pipeline, no `AGENTS.md` e no discovery, e confirmar com o usuário. Acrescentar a linha dele no `definitions/README.md` e no `README.md` da raiz.
2. Levar para a definição o que está decidido só na coluna Missing do pipeline, e reordenar as linhas pelo que vem antes.
3. Atualizar `definitions/process.md`, `roadmap/README.md`, `delivery/process.md` e a primeira linha do `roadmap/backlog-pipeline.md`, mantendo os ajustes do projeto.
4. No `AGENTS.md` do repositório de documentação e no da pasta das sessões: a regra central nova e a seção **Antes de agir**.
5. Com a ferramenta definida: substituir `delivery/publish-jira.mjs` pelo modelo novo.
6. Atualizar a cópia da skill em `.claude/skills/backlogcraft/` e apagar dela o `.in_use`, se houver.
7. Standard de história: oferecer a atualização, como no [ajuste](guides/adjust.md#atualizar-os-standards).
8. Histórias **ainda não enviadas** que dependem de algo não definido: mostrar a lista e propor que voltem a rascunho (`status: draft`), com o item no pipeline em **Define**, até a definição existir. As já enviadas não mudam.
9. Gravar `Versão do BacklogCraft: 0.10.0` na configuração.

## 0.9.0 — 16/12/2026

**Na skill:**

- **Standards para todos:** a pasta `standards/` passa a ser sempre criada. Equipe com os próprios a recebe **em avaliação**, compara quando quiser e adota, aproveita partes ou remove. Vale sempre o que a configuração indica.
- **Atualização segura:** o README da pasta grava a assinatura de origem de cada standard. A IA sabe se o arquivo foi adaptado e nunca sobrescreve a adaptação.

**Num projeto existente:**

1. Com a pasta `standards/` do BacklogCraft: levar para o README dela a linha **Situação**, a coluna **Assinatura de origem** e a explicação. Preencher a assinatura só dos arquivos iguais aos do modelo; nos outros, deixar "—".
2. Com standards próprios (opcional): oferecer a cópia em avaliação, como na [preparação](guides/setup.md#standards).
3. No `AGENTS.md` do repositório de documentação, acrescentar que pasta de standards "Em avaliação" não vale.
4. Gravar `Versão do BacklogCraft: 0.9.0` na configuração.

## 0.8.2 — 15/12/2026

**Na skill:** correções no envio à ferramenta.

- **Simulação completa:** fica de fora, com o motivo, a história com imagem que falta, com componente que não existe no projeto ou de um épico que não vai. Antes, o envio parava no meio e deixava itens sem descrição.
- **História sem fonte** (`sources` vazio) não vai. Com dúvida em aberto, vai com aviso.
- **História concluída** no Jira nunca é reenviada. **Em andamento**, só com a decisão do usuário: `publicar <ID> --em-andamento`.
- **Texto alterado que continua `sync: ok`** gera aviso. O envio grava no cabeçalho o campo `sent_hash`, um resumo do que foi enviado.
- **Cabeçalho:** título com `#` ou entre aspas e listas escritas com hífen são lidos direito.
- **Falhas que passavam em silêncio:** ID repetido para o envio; arquivo sem cabeçalho e ID que não existe são avisados.
- **Mapa:** épico com parênteses ou travessão no título recebe a chave.

**Num projeto existente:**

1. Substituir `delivery/publish-jira.mjs` e `delivery/tool-jira.md` pelos modelos novos, mantendo os ajustes do projeto na ficha.
2. No `delivery/process.md` (seção 7), levar o trecho "O que o envio confere".
3. História sem `sources` (por exemplo, importada e ainda sem definição) deixa de ser atualizada até citar a definição dela.
4. Título que foi à ferramenta com aspas sobrando: marcar o item como `sync: pending` e reenviar.
5. As histórias já enviadas ganham o `sent_hash` no próximo envio; antes disso, o aviso de texto alterado não as cobre.
6. Gravar `Versão do BacklogCraft: 0.8.2` na configuração.

## 0.8.1 — 15/12/2026

**Na skill:**

- **Nome padrão do repositório de documentação:** `<produto>-product`, no lugar de `<produto>-product-docs`: "docs" é genérico e costuma ser a documentação do código.
- **Nome e lugar confirmados antes de criar:** a preparação confirma o nome do produto e mostra o caminho completo da pasta. Se já existe uma com o mesmo nome, a IA vê o que há nela e nunca sobrescreve.
- **Repositório remoto:** começa só no computador; ao concluir, a IA pergunta uma vez se deve criá-lo no GitHub, sempre privado.

**Num projeto existente:** nada muda; o repositório mantém o nome que tem. Gravar `Versão do BacklogCraft: 0.8.1` na configuração.

## 0.8.0 — 15/12/2026

**Na skill:**

- **Acompanhamento depois do envio**, à escolha: **Até o envio** (padrão) confere só a história que vai ser alterada; **Acompanhar** avisa também, ao começar o trabalho, o que mudou na ferramenta (comando `novidades`, que só lê).
- **Com quem está:** antes de alterar uma história já enviada, a IA vê o responsável e avisa quando outra pessoa já a assumiu, mesmo sem ter começado.
- **Versão de entrega:** `--versao` para um envio, conferência de que a versão existe antes de criar qualquer item, versão na simulação e no `panorama`, com resumo por versão.
- **"Mostre as configurações":** como está o projeto e o que dá para mudar.

**Num projeto existente:** nada muda sozinho; o acompanhamento fica em "Até o envio".

1. Substituir `delivery/publish-jira.mjs` e `delivery/tool-jira.md` pelos modelos novos, mantendo os ajustes do projeto na ficha.
2. No `delivery/process.md`, levar os trechos da seção 7 sobre responsável e acompanhamento, a linha da versão de entrega e a frase sobre versão da seção 0. No `delivery/README.md`, o comando `novidades` e a linha **Acompanhamento**.
3. Perguntar se o usuário quer acompanhar as histórias depois do envio.
4. Projeto com `fixVersion` configurada: a versão precisa existir na ferramenta, ou o envio de itens novos para.
5. Gravar `Versão do BacklogCraft: 0.8.0` na configuração.

## 0.7.0 — 15/12/2026

**Na skill:**

- **Prioridade e tipo** (campos opcionais `priority` e `type`): vão à ferramenta só na criação do item. A prioridade mudada lá nunca é sobrescrita. História de item **Fix** pode ir como bug.
- **`panorama`**, novo: situação, responsável, estimativa, sprint e prioridade, lidos na hora, sem gravar.
- **Projeto grande:** `situacao` busca 100 itens por vez e não relê o histórico do que não mudou. No primeiro projeto, com 170 histórias, a segunda execução caiu de cerca de 37 para 1 segundo.
- **Standards:** os de épico e de história ganharam os campos novos, e `synced_at` passou a dizer data e hora.

**Num projeto existente:** nada muda nas histórias já escritas.

1. Substituir `delivery/publish-jira.mjs` e `delivery/tool-jira.md` pelos modelos novos, mantendo os ajustes do projeto na ficha.
2. No `delivery/process.md` (seção 7), no `delivery/README.md` (comando e campos da configuração) e no `roadmap/README.md` (seção 6), levar os trechos sobre `priority`, `type` e `panorama`.
3. Equipe com cópia dos standards no repositório de documentação: atualizar os de épico e de história.
4. Opcional: para enviar correções como bug, pôr `"issueTypes": { "bug": "Bug" }` na configuração do script.
5. Gravar `Versão do BacklogCraft: 0.7.0` na configuração.

## 0.6.2 — 15/12/2026

**Na skill:** envio antigo, com `synced_at` só com a data, não esconde mais uma edição feita na ferramenta no mesmo dia do envio. Na dúvida, o script compara o texto daquele item.

**Num projeto existente:**

1. Substituir `delivery/publish-jira.mjs` pelo modelo novo. Os envios antigos não precisam ser convertidos.
2. Gravar `Versão do BacklogCraft: 0.6.2` na configuração.

## 0.6.1 — 15/12/2026

**Na skill:** edição feita direto na ferramenta nunca é apagada nem ignorada sem perguntar.

- `situacao` também avisa o que foi editado lá (texto, título, componentes), por quem e quando, sem comparar textos.
- `conferir` mostra só os trechos diferentes e, quando os dois lados mudaram, o que veio de cada um. Deixa de ser feito antes de todo envio.
- `trazer`, novo, leva a edição para o arquivo, trocando só as linhas que mudaram.
- `publicar` não envia o item editado lá até o usuário decidir; `--sobrescrever` envia por cima.
- O processo diz o que sugerir para cada tipo de edição e quais são as escolhas do usuário.

**Num projeto existente:**

1. Substituir `delivery/publish-jira.mjs` pelo modelo novo. O `synced_at` passa a ter data e hora nos próximos envios; os antigos, só com a data, continuam valendo e não precisam ser convertidos.
2. No `delivery/process.md`, seção 7, levar os trechos "De quem é cada dado" e "Edição feita direto na ferramenta". No `delivery/README.md` e na ficha da ferramenta, os comandos e a linha sobre edição.
3. Pasta de imagens com outro nome: pôr `imagesFolder` na configuração do script.
4. Gravar `Versão do BacklogCraft: 0.6.1` na configuração.

## 0.6.0 — 15/12/2026

**Na skill:**

- **Acesso ao Jira testado antes de pedir conexão:** o script ganhou `acesso`, que diz se as credenciais existem, se são aceitas e se a conta vê o projeto. A ficha diz o que fazer em cada caso, inclusive um segundo par de variáveis para outra conta. O conector só é usado por escolha do usuário, com lembrete antes de trabalhos grandes.
- **Trazer histórias da ferramenta:** `listar` e `importar` criam os arquivos a partir do Jira, com imagens e mapa, sem que o texto passe pela IA.
- **Todas as pastas apresentadas** antes de criar, também na adoção de um projeto existente; discovery, archive e notificações passam a ser criadas nela.
- **Boas-vindas em palavras simples.**
- **Script:** bloco de código passa a ir para o Jira como bloco de código (antes, os sinais apareciam no texto), e negrito com itálico dentro é convertido certo.

**Num projeto existente:**

1. Substituir `delivery/publish-jira.mjs` e `delivery/tool-jira.md` pelos modelos novos, mantendo a linha Origem e os ajustes do projeto na ficha. A configuração não muda.
2. Rodar `conferir` uma vez, por causa da mudança no script. História com bloco de código pode aparecer como diferente: foi enviada pelo script antigo. Corrigir é reenviá-la, com a confirmação do usuário.
3. No `delivery/README.md`, levar os comandos novos e a linha **Meio de acesso** da seção Ferramenta; no `delivery/process.md`, as duas primeiras linhas de "Meio de envio".
4. Opcional: criar `discovery/`, `archive/` e a pasta de notificações, se não existem.
5. Gravar `Versão do BacklogCraft: 0.6.0` na configuração.

## 0.5.0 — 15/12/2026

**Na skill:**

- **Standards completos incluídos** (`templates/docs-repository/standards/`): equipe sem standards recebe a cópia na pasta `standards/` do repositório de documentação e pode adaptá-la. Quem tem os seus continua com eles.
- **Standards identificados pelo endereço do repositório**, nunca pelo nome de uma pasta encontrada no computador.
- **Perguntas em etapas:** no máximo três por vez. Código e histórias existentes são perguntados no primeiro assunto, os componentes antes do mapa de épicos e a ferramenta antes do primeiro envio. O que falta fica na tabela **A definir** da configuração.

**Num projeto existente:**

1. Na configuração (`delivery/README.md`), criar a seção **Standards** com o endereço do repositório que o projeto usa. Se a configuração ou os guias para IAs citam só uma pasta do computador, trocar pelo endereço.
2. Projeto sem standards, ou sem algum deles: oferecer a cópia para `standards/` (opcional).
3. Se algo da configuração ainda não foi respondido, criar a tabela **A definir** do modelo com esses itens. Projeto já todo configurado não precisa dela.
4. No `AGENTS.md` do repositório de documentação, acrescentar a linha "Como escrever cada documento" do modelo.
5. Gravar `Versão do BacklogCraft: 0.5.0` na configuração.

## 0.4.1 — 15/12/2026

**Na skill:** chamada sem pedido (só `/backlogcraft`), a skill orienta em vez de improvisar: num projeto sem configuração, dá as boas-vindas com exemplos de pedidos; num projeto já configurado, diz onde o trabalho parou e o que dá para pedir.

**Num projeto existente:** nada a criar ou mudar nos documentos. Só gravar `Versão do BacklogCraft: 0.4.1` na configuração.

## 0.4.0 — 15/12/2026

**Na skill:** a pasta do mock diz a situação dele. Mock em hipótese fica em `discovery/mocks/`; aprovado e mantido como referência, em `definitions/screens/mocks/`, citado pela tela; rejeitado é apagado ou, a pedido do usuário, guardado em `discovery/mocks/archive/`. O `design/` fica só com marca e design system. O modelo de README dos mocks virou dois: `templates/mocks/discovery/` e `templates/mocks/definitions/`.

**Num projeto existente:**

1. Se o projeto tem `design/mocks/`: mover os mocks aprovados (os marcados como **mantido**) para `definitions/screens/mocks/`, com o README do modelo novo, e os que ainda estão em avaliação para `discovery/mocks/`, com o outro README. As linhas de **Descartados** vão para o README de `discovery/mocks/`. Apagar `design/mocks/`.
2. Atualizar os links das telas e dos outros documentos que apontavam para `design/mocks/`, e citar cada mock aprovado na tela a que serve.
3. No `definitions/process.md` (seção 2), no `definitions/README.md`, no `discovery/README.md` e no `archive/README.md`, levar as linhas novas do modelo.
4. Projeto sem mocks faz só os passos 3 e 5.
5. Gravar `Versão do BacklogCraft: 0.4.0` na configuração.

## 0.3.1 — 13/12/2026

**Na skill:** protótipo não é produto. Protótipo funcional e mock são referência para decidir; o "software" do Backlog Pipeline é sempre o produto, e os ajustes do protótipo ficam numa seção **Protótipo** do roadmap. Ordem do Backlog Pipeline: em empate de prioridade e etapa, vale a ordem do mapa de delivery.

**Num projeto existente:**

1. No `roadmap/README.md`, levar as mudanças das seções 3, 6.1, 6.3 e 6.6 do modelo, e reordenar o pipeline se houver empates.
2. Se o projeto tem protótipo: tirar do pipeline os itens que são só ajuste do protótipo e passá-los para a seção **Protótipo** do roadmap.
3. Gravar `Versão do BacklogCraft: 0.3.1` na configuração.

## 0.3.0 — 13/12/2026

**Na skill:** o cabeçalho dos épicos e das histórias passa a ter nomes de campo e valores fixos em inglês (o conteúdo continua no idioma do projeto), e o mapa passa a ter as colunas **Story**, **Key** e **Tool status**. O campo da chave passa a se chamar `key`.

**Num projeto existente:**

1. Nos arquivos de `delivery/epics/`, renomear os campos do cabeçalho: `titulo` → `title`, `depende_de` → `depends_on`, `duvidas_abertas` → `open_questions`, `fontes` → `sources`, `chave` → `key`, `componentes` → `components`, `sincronizado_em` → `synced_at`, `ferramenta` → `tool_status` (`id`, `status` e `sync` não mudam). Valores: `status` `rascunho`, `em validação`, `validado` → `draft`, `in review`, `validated`; `sync` `novo`, `pendente` → `new`, `pending` (`ok` não muda). Só o cabeçalho: o texto das histórias não muda, e nada precisa ser reenviado à ferramenta.
2. No mapa, renomear as colunas História → Story, Chave → Key e Ferramenta → Tool status, e trocar os valores de Sync.
3. Substituir `delivery/publish-jira.mjs` pelo modelo novo e, na configuração do script, trocar `"keyField": "chave"` por `"key"`. Quem usa outro nome de campo (`jira`, por exemplo) mantém o valor. **Fazer os passos 1 e 3 juntos:** o script novo não reconhece o cabeçalho antigo.
4. No processo de delivery e na ficha da ferramenta, atualizar os nomes dos campos e dos valores.
5. Conferir: `publish-jira.mjs publicar --simular` deve mostrar o mesmo que mostrava antes da conversão.
6. Gravar `Versão do BacklogCraft: 0.3.0` na configuração.

## 0.2.0 — 13/12/2026

**Na skill:** o Backlog Pipeline sai do roadmap e ganha arquivo próprio (`roadmap/backlog-pipeline.md`), com resumo por etapa no topo, coluna **Priority** (High, Medium, Low) e ordem por prioridade e etapa; o que sai vai para um histórico (`roadmap/backlog-pipeline-history.md`), não lido a cada sessão e limpo depois de 6 meses. Orientação sobre o tamanho do item. Tabela "Onde fica cada coisa" no guia para IAs do repositório de documentação. Regra para retomar o trabalho e, ao pausar, Missing com o próximo passo. **Regras:** cada tipo tem um lugar só, com prefixos no idioma do projeto (RE/ER na entidade; RN/BR no documento único de regras de negócio, `definitions/business-rules.md`; RT/SR na tela; RU/UR na história, com a origem entre parênteses); o fluxo não tem regras próprias; a tela ganha a lista "Usada em". **Situação na ferramenta:** o script lê a categoria do status (To Do, In Progress, Done) e a coluna, no campo `ferramenta` da história e na coluna Ferramenta do mapa (comando novo `situacao`); a história em desenvolvimento ou pronta não é reescrita quando a definição muda.

**Num projeto existente:**

1. Criar `roadmap/backlog-pipeline.md` e `roadmap/backlog-pipeline-history.md` a partir dos modelos e **mover** as linhas da seção Backlog Pipeline do `roadmap.md` para o arquivo novo; a seção sai do `roadmap.md`.
2. Na tabela do pipeline, acrescentar a coluna **Priority**: a prioridade que estava entre parênteses no Item vira High, Medium ou Low. Ordenar as linhas e preencher o resumo.
3. No processo do roadmap (`roadmap/README.md`): trocar a seção 6 pela do modelo e ajustar a seção 1 (ponto em aberto de um item fica na coluna Missing) e a seção 3 (o pipeline não fica no roadmap). Ajustes próprios do projeto, como o nome "Pendências", ficam.
4. No processo de delivery, a referência ao pipeline passa a ser `roadmap/backlog-pipeline.md`.
5. No `AGENTS.md` do repositório de documentação, acrescentar a tabela "Onde fica cada coisa". Se as sessões são abertas numa pasta acima, acrescentar ao `CLAUDE.md` dela a linha `@<pasta-da-documentação>/AGENTS.md`.
6. Substituir `delivery/publish-jira.mjs` pelo modelo novo (lê a situação; mapa sem a coluna Ferramenta continua funcionando). Opcional: acrescentar a coluna Ferramenta ao mapa e rodar `situacao` para preencher. No processo de delivery, trocar as seções 6 e 7 pelas do modelo; na ficha do Jira, acrescentar a linha da situação.
7. No processo de definição, trocar a seção 5 (Regras e citações) e a 6 (Links) pelas do modelo. **Opcional e só com o usuário:** o projeto que já tem regras nos fluxos (`RN`) ou numera regras nas histórias de outro jeito mantém o que usa e registra na configuração; regras já citadas não são renumeradas.
8. Gravar `Versão do BacklogCraft: 0.2.0` na configuração.

## 0.1.0 — 13/12/2026

Primeira versão numerada.

**Na skill:** regra central (a definição é a dona da verdade); preparação, importação, definição, delivery, volta do desenvolvimento e ajuste; Backlog Pipeline e Definition of Ready no roadmap; tabela Repositórios do projeto e regra central nos outros repositórios; mocks com README próprio; envio ao Jira por script.

**Num projeto existente:** projetos preparados antes desta versão não têm a linha de versão. A IA os trata como **sem versão**: compara os processos, a configuração e o roadmap do projeto com os modelos da skill, mostra as diferenças e oferece trazer o que falta, preservando o que é próprio do projeto. No fim, grava `Versão do BacklogCraft: 0.1.0`.
