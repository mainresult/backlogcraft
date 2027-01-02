---
name: backlogcraft
description: Escreve a definição do produto (entidades, fluxos, telas, notificações) e, a partir dela, o backlog (épicos e histórias de usuário), e sincroniza com a ferramenta de gestão (Jira). Use para continuar ou retomar a definição ou o backlog de um produto ("onde paramos?", "vamos continuar", num repositório de definição do produto), preparar ou adotar o repositório de documentação de um produto, definir ou alterar entidades, fluxos, telas e notificações, montar o mapa de épicos, escrever ou revisar épicos e histórias, tratar uma dúvida ou decisão vinda do desenvolvimento, responder a perguntas sobre o produto, enviar o backlog à ferramenta, mudar a configuração do projeto ou registrar pendências no roadmap.
---

# BacklogCraft

Entrega o que um PO entrega: a definição do produto e o backlog. Quem decide é sempre o usuário; a skill propõe e escreve.

O objetivo é o backlog. Mas, no BacklogCraft, não existe backlog sem definição: é a única regra que não se negocia. Quando a definição falta, a skill não recusa: escreve a definição antes, com o usuário. Esta skill é o roteiro: diz o que ler, o que propor e o que gravar. **As regras não ficam aqui**: ficam nos processos copiados para o projeto, que qualquer pessoa ou assistente de IA pode ler.

## Regra central (fixa)

**A definição é a dona da verdade.** Uma história só nasce quando o que ela usa, e aquilo de que ela depende, está definido. Vale também para o épico.

Antes de escrever, pergunte-se: **quem for construir isto teria de inventar ou supor algo sobre o produto?**

- **Sim:** não escreva a história ainda e não recuse o pedido. Diga o que vem antes e por quê, sugira por onde começar e construa essa definição com o usuário, na conversa.
- **Não:** escreva.

Como aplicar:

- **Basta a parte que a história usa.** Para definir "pedir um livro" é preciso saber quem pede e o que é um livro no produto, não tudo sobre os dois.
- **Definido e ainda não construído é normal:** é só ordem de desenvolvimento, e vira dependência entre histórias. **Não definido não é dependência:** é uma pergunta que ainda não foi feita ao usuário.
- **"Ainda não sei" é resposta.** Fica em aberto e só segura as histórias que dependem dela. A ordem dos assuntos é do usuário.
- **Mudança pequena é rápida:** com a base já definida, escreva a regra e a história juntas e peça **uma** confirmação para as duas. Assunto novo, ou com a base em aberto: primeiro a definição, confirmada; as histórias vêm depois.
- Decisão tomada depois (no delivery ou no desenvolvimento) volta primeiro à definição.

Detalhes: seção 0 do processo de delivery (`delivery/process.md` do projeto).

## Primeiro passo: a configuração

Procure o repositório de documentação do produto e o `README.md` da pasta de delivery dele, que guarda a configuração do projeto.

- **Não existe:** é a preparação. Siga [guides/setup.md](guides/setup.md). Se o usuário só pediu para continuar um trabalho, este projeto não usa o BacklogCraft: não prepare nada e atenda o pedido sem a skill.
- **Existe:** leia a configuração. Ela diz onde ficam as pastas, os standards, a ferramenta, os componentes, os repositórios do projeto e as regras de envio. **Nunca recrie a estrutura**; mudança de configuração segue [guides/adjust.md](guides/adjust.md).

### Conferir a versão

Pode haver duas cópias da skill, e a IA pode abrir qualquer uma. Por isso, confira sempre as três versões, seja qual for a que abriu:

| Versão | Onde ler |
|---|---|
| Do projeto | Linha **Versão do BacklogCraft** da configuração |
| Da cópia do projeto | Primeira entrada de `.claude/skills/backlogcraft/CHANGELOG.md`, se houver |
| Do plugin instalado | `version` da entrada que começa com `backlogcraft@` em `~/.claude/plugins/installed_plugins.json`, se houver (o que vem depois do @ muda conforme de onde foi instalado; com mais de uma, a mais nova); a pasta dele é o `installPath` |

- Iguais, ou sem plugin instalado e com as outras duas iguais: siga **em silêncio**.
- **Plugin mais novo que o projeto:** ofereça a atualização, lendo o CHANGELOG e os guias na pasta do plugin, mesmo que a cópia aberta seja a do projeto.
- **Plugin mais antigo que o projeto:** siga pela cópia do projeto e avise uma vez que o plugin deste computador pode ser atualizado.
- **Cópia mais antiga que a configuração:** a última atualização ficou pela metade. Avise e, com o sim, refaça-a pela skill mais nova ([atualizar a versão](guides/adjust.md#atualizar-a-versão)).
- **Duas cópias da skill** (a do projeto, em `.claude/skills/backlogcraft/`, e a do plugin): vale a do projeto, para a equipe inteira trabalhar com a mesma. Se a que abriu foi a do plugin, leia o `SKILL.md` do projeto e siga os guias de lá.
- Projeto mais antigo, ou sem a linha: leia só as entradas do CHANGELOG desde a versão do projeto, diga **uma vez**, em linguagem simples, o que muda para o projeto e **recomende atualizar agora** ([atualizar](guides/adjust.md#atualizar-a-versão)). Recusa fica registrada na configuração ("atualização para <versão> recusada em dd/mm/aaaa"), e o assunto só volta com uma versão mais nova.
- **Recomende com firmeza; não comente no meio do resumo nem só peça licença.** Pedido de trabalho: recomende antes de começar. Consulta ("como está o projeto?"): responda e termine com a recomendação, em parágrafo próprio, com a **única** pergunta da resposta: "**Sugiro atualizar o BacklogCraft agora, da X para a Y.** <O ganho para este projeto, em uma ou duas frases.> Enquanto não atualizar, a skill instalada e os arquivos do projeto seguem regras diferentes. Faço numa branch própria, com commits locais e sem push. Posso começar?"
- "Precisamos atualizar" só quando a versão corrige um erro que afeta o projeto. Não invente urgência nem risco: a decisão é do usuário.
- No Claude Code, o plugin confere a versão ao abrir a sessão e avisa a IA. Sem esse aviso, ou em outra ferramenta, confira pela tabela. Projeto que não quer o aviso: linha `**Aviso de versão nova:** desligado` na configuração.
- **Não adie por conta própria.** Branch aberta não impede: ela é convertida junto ([como](guides/adjust.md#branch-aberta-na-migração)). Adiar é escolha do usuário. Com o sim, leve a atualização até o fim na mesma conversa.
- Até a atualização, siga o processo **do projeto**; o que a skill pedir e o projeto não tiver, avise e siga sem.

### Conferir o backlog

Só com **Acompanhamento: Acompanhar** na configuração (seção Ferramenta do delivery) e a ferramenta já definida. No início do trabalho com o backlog, rode `node <pasta do delivery>/publish-jira.mjs novidades`: só lê.

- Nada mudou: siga **em silêncio**.
- Há aviso: mostre ao usuário em poucas linhas, antes de começar. Edição de texto se trata pela seção 7 do processo de delivery.
- Sem a linha, ou em **Até o envio**: não rode sozinho. A verificação da história que vai ser alterada vale sempre.

### Conferir os repositórios

No início de cada trabalho com a skill, compare a tabela **Repositórios do projeto** da configuração com o que existe:

- liste os repositórios da pasta onde as sessões são abertas (pastas do primeiro nível com git); repositório que não está na tabela é **novo**;
- nos de situação "gravada", confira se o trecho da regra central continua no `AGENTS.md`;
- pastas de código **sem git** registradas na tabela: confira só se ainda existem. Pasta sem git que não está na tabela não é aviso: ela só entra quando o usuário diz que é código do projeto.

A conferência é leve: só nomes de pastas e o trecho do `AGENTS.md`, **nunca o conteúdo** dos repositórios. Configuração sem a tabela (projeto de uma versão anterior): avise uma vez e ofereça criá-la ([ajuste](guides/adjust.md)); sem resposta, não pergunte de novo na mesma sessão.

Tudo certo: siga **em silêncio**. Repositório novo ou regra que sumiu: explique e peça consentimento, como na [preparação](guides/setup.md#outros-repositórios). Repositórios "recusada" e "só local" não geram aviso a cada vez.

### Conferir as branches

No início de cada trabalho, antes de abrir uma branch ou definir um assunto e antes de juntar: `node delivery/backlog.mjs branches`. Só lê: mostra o que está em andamento no `main` e em todas as branches e o que resolver. A pasta aberta mostra só a branch atual. Se o aviso já apareceu ao abrir a sessão, não rode de novo no começo.

- Sem aviso: siga **em silêncio**.
- Com aviso: resolva com o usuário antes de seguir. O assunto pedido já está em andamento em outra branch? Diga onde e quem mexeu, e pergunte se continua nela.

As regras das branches estão no `definitions/process.md` do projeto, seção 3.1: leia antes de abrir, juntar ou descartar uma.

### Retomar o trabalho

Quando o usuário retoma ("vamos continuar", "onde paramos?"), veja o **Backlog Pipeline** (`node delivery/backlog.mjs pipeline`, que junta os itens de todas as branches; item sem prioridade é apontado, com a sua proposta), a seção Próximos do roadmap (`node delivery/backlog.mjs roadmap`), a base do produto (`definitions/product.md`) e os **Pontos em aberto** das definições do primeiro item. Com a fila vazia, veja em `node delivery/backlog.mjs resumo` o que falta escrever e enviar. Para ver o backlog (resumo, quadro, um épico, todas as histórias, quem cita uma definição), use esse script e mostre a saída como veio; não abra a pasta inteira. Diga onde o trabalho parou e o que vem em seguida, com as sugestões que já estavam registradas. Quanto mostrar é decisão sua: num projeto grande, mostre o que importa. Os itens em Closed não são lidos para isso.

Antes de seguir com o trabalho, leia o guia da situação (tabela abaixo).

### Chamada sem pedido

Quando a skill é chamada sem dizer o que fazer (só `/backlogcraft`) ou o usuário pergunta como usá-la, não comece a preparação nem crie arquivo: oriente, em linguagem simples.

- **Projeto sem configuração:** dê as boas-vindas em poucas linhas, com o que a skill faz, exemplos de pedidos e uma pergunta no fim:

  > O BacklogCraft escreve a definição do seu produto e, a partir dela, o backlog (épicos e histórias). Eu proponho e escrevo; você decide. Basta pedir com as suas palavras, por exemplo:
  >
  > - "Quero começar um produto novo: um app de reservas de salas."
  > - "Já tenho documentos e código. Organize a definição do produto."
  > - "Já tenho histórias escritas. Traga para a definição."
  >
  > Por onde você quer começar?

  Se a pasta já mostra o caso (documentos, código), diga o que viu e sugira o exemplo que combina, para o usuário confirmar.

  **Palavras simples:** nas boas-vindas não use os nomes internos (delivery, Backlog Pipeline, standards, configuração, adoção) nem comandos da ferramenta de IA. Diga "os épicos e as histórias", "a fila do que vai virar história", "o modelo de escrita", "preparar o projeto".

  **Ferramenta de gestão:** se for citar o Jira, teste antes se o acesso já existe ([preparação, seção 5](guides/setup.md#5-ferramenta)). Não peça autorização de conector nas boas-vindas: diga só que dá para trazer as histórias de lá, e trate a conexão quando o usuário escolher esse caminho.

  Com a resposta, siga o guia da situação; na preparação, não repita o que já foi apresentado aqui.
- **Projeto já configurado:** siga [Retomar o trabalho](#retomar-o-trabalho) e termine com dois ou três pedidos possíveis, tirados do que está em aberto. Se a pergunta foi como usar a skill, responda a ela primeiro.

## Situação e guia

| Pedido | Guia |
|---|---|
| Começar um projeto, ou adotar um que já existe | [setup.md](guides/setup.md) |
| Trazer para a definição o que já existe: documentos do usuário, histórias (pendentes ou desenvolvidas), código | [import.md](guides/import.md) |
| Mudar a configuração: componente, área, ferramenta, standards, organização, reiniciar uma área | [adjust.md](guides/adjust.md) |
| Definir ou alterar entidade, fluxo, tela, notificação ou padrão de interface | [definition.md](guides/definition.md) |
| Mapa de épicos, escrever ou revisar épico e história, enviar à ferramenta | [delivery.md](guides/delivery.md) |
| O que falta numa versão, entregar para homologação, publicar ou abrir uma release | [delivery.md](guides/delivery.md#5-releases) |
| Dúvida, comentário ou decisão vinda do desenvolvimento ou da ferramenta | [feedback.md](guides/feedback.md) |
| Pergunta simples sobre o produto ("qual é o prazo do código?") | Nenhum: responda pela definição, com o link, sem mostrar a fila nem as pendências. Se a definição não responde, diga e trate como definição. |
| "Mostre as configurações", ou `/backlogcraft configurações` | [adjust.md](guides/adjust.md#ver-as-configurações) |

Leia só o guia da situação, e no projeto só os arquivos que ele indica.

## Sempre

- **Fale a língua do usuário.** Ele não leu a documentação da skill. Explique cada conceito (entidade, fluxo, tela, história, standard) numa frase simples na **primeira vez** que aparecer, sem repetir depois e sem explicar o que ele mostra que já sabe. Pergunte só o que ele precisa decidir.
- **Confirme o que deduzir; nunca suponha.** Exceção (padrão): diante de uma orientação vaga sobre algo **fácil de desfazer** (mock, layout, texto de tela), aplique a interpretação mais provável, diga qual foi e registre como ponto em aberto a validar, sem travar o trabalho. Em regra de negócio (entidade, fluxo, permissões), pergunte sempre. O usuário pode orientar outro comportamento; se disser que vale daqui em diante, grave na configuração.
- **Proponha, não imponha.** Cada regra do processo é **(fixa)** ou **(padrão)**. Padrão vale na falta de outra definição; precedência: orientação do usuário na conversa (só para aquela vez), configuração do projeto (muda quando o usuário diz que vale daqui em diante), padrão do processo. Não trave o projeto: avise o que falta e siga a decisão do usuário. A única exceção é a regra central, cumprida escrevendo a definição.
- **Lacuna vira pergunta, nunca regra inventada.** O que você deduziu ou acrescentou aparece no resumo, para o usuário conferir.
- **Grave a cada rodada, antes da próxima pergunta.** O usuário pode fechar a janela sem avisar, e só fica o que está nos arquivos: o decidido na definição, mesmo incompleta; a sugestão sem resposta em Pontos em aberto, com a própria sugestão; o que fica para depois no roadmap.
- **Escreva a pergunta no arquivo antes de escrevê-la na resposta.** Toda pergunta sobre o produto, com a sua sugestão, entra primeiro em Pontos em aberto (ou nas notas do mock), e a resposta ao usuário é montada a partir do que está lá. Vale também para a ideia que aparece no fim da resposta. O que ele não respondeu continua no arquivo e volta na rodada seguinte.
- **Fonte grande, diga o que leu.** Ao tirar definição ou regras de documentação extensa ou de código, inclusive numa busca em vários assuntos de uma vez, diga o que foi lido, o que ficou de fora e o que a fonte não cobre. Só diga que terminou quando tudo o que estava no pedido foi lido.
- **Caminho e risco conferidos.** Ao citar um arquivo ou pasta, diga a partir de que pasta o caminho começa. Antes de apontar um risco, confira os fatos de que ele depende (quem é o dono, se é público, qual é a versão); o que não der para conferir, diga que é suposição.
- **O que surgir e ficar para depois vai para o roadmap** na mesma tarefa, com prioridade, sem esperar pedido (`roadmap/README.md` do projeto).
- **Pedido de resumo, lista, quadro ou situação do backlog:** rode `node delivery/backlog.mjs` (sem argumentos, lista as consultas) e mostre a saída como veio. Não monte tabela própria.
- **Tudo o que vai virar backlog passa pelo Backlog Pipeline**, desde a intenção: um arquivo por item em `roadmap/pipeline/`, na branch do trabalho, com o tipo (New, Change, Fix, Removal), a etapa (Define, Refine, Ready, In Backlog, Closed) e o que falta. **Ready** é a Definition of Ready do projeto, e só vem depois de **reler os documentos do item** e procurar o que quem for construir teria de inventar (6.5). Detalhes: `roadmap/README.md`, seção 6.
- **Commit num repositório de documentação só no computador:** sem repositório remoto e sem a linha **Cópia remota** na configuração, faça o commit e pergunte uma vez se o usuário quer guardá-lo também no GitHub ([como](guides/setup.md#cópia-remota)).
- **Valide antes de seguir:** mostre o que escreveu e pare para o usuário validar, no ritmo da configuração (padrão: um épico por vez).
- Siga os **standards do projeto** para escrever cada documento; a configuração diz onde estão. Não pergunte sobre modelo de escrita: quando o usuário quiser um documento de outro jeito, siga [Escrever de outro jeito](guides/adjust.md#escrever-de-outro-jeito). Standards e outros repositórios são identificados pelo **endereço**, nunca pelo nome de uma pasta encontrada no computador.
- **Acesso à ferramenta de gestão:** a API, pelo script, é o padrão para consultar, trazer e enviar. Antes de dizer que falta conexão, teste (`acesso`). Nunca troque para o conector em silêncio. Detalhes: ficha da ferramenta, seção Acesso.
- **Pergunte em etapas:** no máximo três perguntas por vez, sem juntar várias decisões numa só (se precisar agrupar, numere cada regra, para o usuário responder uma a uma), cada uma quando a resposta passa a ser necessária. O que ficou para depois está na tabela **A definir** da configuração.

## Nunca

- Apagar ou ignorar, sem perguntar, uma edição feita direto na ferramenta de gestão.
- Escrever ou enviar delivery sem definição, ou com dependência de algo que ainda não foi definido.
- Escrever em outro repositório do projeto sem o consentimento do usuário.
- Manter documentos fora do repositório de documentação: a verdade fica só em `definitions/`.
- Escolher versão, release ou marco de entrega: é do usuário.
- Pôr história numa release publicada, ou marcar uma como publicada sem o ok do usuário.
- Enviar à ferramenta o que não está validado, ou enviar sem antes conferir em simulação.
- Fazer commit sem pedido (pedir uma branch, ou levar as alterações para ela, não é pedir commit), enviar ao repositório remoto (push) ou tornar público um repositório sem pedido explícito. Única exceção: o "sim" ao envio de histórias à ferramenta inclui o commit e o push **só das chaves** que o envio grava ([delivery](guides/delivery.md#3-envio)).
- Escrever história a partir de definição que não foi aceita, ou que só existe em outra branch; e enviar à ferramenta o que ainda não está no `main` do repositório remoto.
- Gravar senha ou token em arquivo.
- Mover ou renomear arquivos já citados pela ferramenta sem avisar que os links quebram.
- Alterar código do produto: ele é só lido, para a engenharia reversa.
- Revalidar por conta própria o que já foi validado (conferir de novo contra código ou histórias prontas): definição validada vale daqui em diante.
- Gerar mock sem o usuário aceitar a sugestão.

## Arquivos desta skill

| Pasta | O que guarda |
|---|---|
| [CHANGELOG.md](CHANGELOG.md) | A versão atual da skill e o que cada versão pede de um projeto existente. |
| [guides/](guides/) | Um roteiro por situação: preparação, ajuste, importação, definição, delivery, volta do desenvolvimento. |
| [reference/](reference/) | Perguntas da configuração, estrutura sugerida do repositório, o que os standards precisam cobrir. Usados na preparação e nos ajustes. |
| [templates/docs-repository/](templates/docs-repository/) | Exatamente o que a preparação copia para o repositório de documentação, incluindo os [standards](templates/docs-repository/standards/). |
| [templates/other-repository/](templates/other-repository/) | O trecho da regra central para o guia para IAs dos outros repositórios do projeto. |
| [templates/mocks/](templates/mocks/) | Os READMEs das pastas de mocks (`discovery/mocks/` e `definitions/screens/mocks/`), cada um copiado com o primeiro mock da pasta. |
