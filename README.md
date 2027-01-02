# BacklogCraft

**Última Atualização:** 17/12/2026  
**Situação:** Beta. A IA conversa em qualquer idioma; os modelos e os processos, por enquanto, estão em português. Licença [MIT](LICENSE).

> **In English:** BacklogCraft turns your product definition into a ready backlog: entities, flows, screens, notifications, epics and user stories, synced to Jira. It is a Claude Code plugin for product owners, founders and development teams. Beta. Claude can work with you in any language, but the templates and processes are in Portuguese for now; English use has not been tested yet.

**Da definição do produto ao backlog.**

- **Não tem PO?** O BacklogCraft entrega o que um PO entrega: a definição do produto e o backlog. Você só decide.
- **Tem PO?** Ele deixa de escrever e passa a decidir.

O objetivo é o backlog. Mas, no BacklogCraft, não existe backlog sem definição: é a única regra que não se negocia. Quando a definição falta, a skill não recusa: escreve a definição antes, com você.

1. **Organizar:** monta a estrutura de documentação do produto.
2. **Escrever a verdade:** antes de qualquer backlog, escreve a definição do produto (entidades, fluxos, telas, notificações). Num projeto que já existe, ela vem do que já há: documentos, histórias já escritas e o próprio código. Onde as fontes divergem, quem decide é você.
3. **Escrever o backlog:** épicos e histórias derivados da definição, e enviados à ferramenta de gestão.

Pode ser usada por qualquer equipe ou empresa.

**O que ele não faz:** não altera o código do produto, não estima, não escolhe versão nem data de entrega e não envia nada sem a sua confirmação.

**A IA propõe e escreve, mas pode esquecer ou errar.** Confira o que ela grava: a decisão é sempre sua.

⭐ Se o BacklogCraft ajudou você, deixe uma estrela [neste repositório](https://github.com/mainresult/backlogcraft): ela ajuda outras pessoas a encontrá-lo.

> **O projeto não depende do kit.** Na preparação, a configuração é proposta e confirmada, e os processos, a ficha da ferramenta, o script de envio e a própria skill são copiados para o projeto. Atualizar um projeto a partir de uma versão nova, só a pedido.

## Implantação, treinamento, suporte e consultoria

O BacklogCraft é gratuito e aberto, criado por **Mauricio Doria de Camargo**, da **Main Result**. A empresa ajuda equipes a tirar o máximo dele:

- **Implantação:** preparação do projeto, configuração da ferramenta de gestão e dos padrões de escrita.
- **Adoção de projetos em andamento:** importação da definição a partir de documentos, histórias já escritas e código, conduzida com a equipe.
- **Treinamento:** para POs, líderes de produto e equipes que vão trabalhar com a skill.
- **Consultoria de produto:** definição do produto, priorização e organização do backlog, para quem não tem PO ou quer apoio ao seu.
- **Suporte:** ajustes, dúvidas e evolução do processo ao longo do projeto.

Contato: [mainresult.com.br](https://mainresult.com.br) · main@mainresult.com.br

## O que esperar do beta

- **Testado** no Claude Code, com o Jira, em produtos novos e em andamento. Em outras IAs, os processos gravados no projeto podem ser seguidos, mas isso ainda não foi testado.
- **Problemas e sugestões:** abra uma [issue](https://github.com/mainresult/backlogcraft/issues), dizendo o que você pediu, o que esperava e a versão. Não inclua dados do seu produto nem credenciais.

## Seus dados

- Tudo o que a skill escreve fica em arquivos do seu projeto.
- **Jira:** só se você usar o envio. O script lê o e-mail e o token das variáveis de ambiente do seu computador (`JIRA_EMAIL` e `JIRA_API_TOKEN`) e os envia apenas ao endereço do Jira que você configurou. O token nunca é gravado em arquivo.
- A Main Result não recebe nenhum dado do seu projeto.

## O que é preciso

- **Claude Code** 2.1.275 ou mais recente.
- **Git**, para o repositório de documentação.
- **Node.js 18 ou mais recente**, para consultar o backlog (resumo, quadro, épico, citações) e para enviar e trazer histórias pela API.
- **Jira**, só para o envio. O Jira é, por enquanto, a única ferramenta de gestão com envio pronto. Sem ele, a definição e o backlog ficam nos arquivos do repositório.

## Instalação

No Claude Code:

```
/plugin install backlogcraft --marketplace mainresult/backlogcraft
```

A instalação só confirma que deu certo; para começar, siga os [primeiros passos](#primeiros-passos). Na preparação, a skill é copiada para o projeto, e a equipe não precisa instalar o plugin.

## Primeiros passos

1. Abra uma nova sessão do Claude Code na pasta do seu projeto (ou numa pasta vazia, para um produto novo).
2. Digite `/backlogcraft`. A skill se apresenta, dá exemplos do que pedir e pergunta por onde começar. Num projeto já preparado, ela mostra onde o trabalho parou.
3. Ou peça direto, com as suas palavras:

| Você quer | Peça, por exemplo |
|---|---|
| Começar um produto novo | "Quero começar um produto novo: um app de reservas de salas." |
| Organizar um projeto que já existe | "Já tenho documentos e código. Organize a definição do produto." |
| Aproveitar histórias já escritas | "Já tenho histórias escritas. Traga para a definição." |
| Escrever o backlog | "Escreva o épico de reservas." |
| Enviar para a ferramenta de gestão | "Envie o épico de reservas para o Jira." |
| Mudar uma regra que já virou história | "A reserva agora pode durar 6 horas." |
| Responder uma dúvida de quem desenvolve | "O desenvolvedor perguntou se dá para cancelar no mesmo dia." |
| Ver como está o desenvolvimento | "Como estão as histórias de reservas?" ou "O que falta para a versão 1.0?" |
| Continuar de onde parou | "Onde paramos?" |
| Ver ou mudar as configurações | "Mostre as configurações." |

Não é preciso conhecer os termos nem preparar nada antes: a skill explica cada conceito quando ele aparece e pergunta só o que você precisa decidir.

## Configurações

Cada projeto tem as suas, gravadas no repositório de documentação. Todas têm um padrão, e a skill só pergunta quando a resposta passa a ser necessária.

Para ver como estão e o que pode mudar, peça "mostre as configurações" ou digite `/backlogcraft configurações`. Para mudar, diga com as suas palavras: "passe a acompanhar as histórias".

| Configuração | Padrão | Outras opções |
|---|---|---|
| Acesso à ferramenta de gestão | Pela API | Pelo conector da IA, com consumo muito maior |
| Acompanhamento depois do envio | Até o envio: confere a história só quando ela vai ser alterada | Acompanhar: avisa, ao começar o trabalho, o que mudou na ferramenta |
| Ritmo | Um épico por vez, com a sua validação | Outro ritmo |
| Divisão das histórias | Uma por parte do produto (app, site, painel) | Outra forma |
| História sem captura de tela | Vai, com o pedido da imagem visível | Não vai até ter a imagem |
| Correção de escrita feita na ferramenta | Perguntar antes de trazer | Trazer sem perguntar |
| Correção de defeito | Vai como história | Vai como bug |
| Versão de entrega das histórias novas (no Jira, Fix version) | Nenhuma | A versão que você disser, já criada na ferramenta |
| Homologação | Não há: a história fica pronta depois do teste de QA | Há: fica pronta só depois de aprovada na homologação, por quem você disser |
| Modelo de escrita | O do BacklogCraft | Adaptado por você, ou o da sua equipe |

Algumas proteções não são configuráveis: não há história sem definição, e uma edição feita por alguém na ferramenta nunca é apagada sem perguntar.

## Atualização

Quando sai uma versão nova, rode `claude plugin update backlogcraft@backlogcraft` no terminal e reinicie o Claude Code. Os seus projetos não mudam sozinhos: na próxima vez que você usar a skill num deles, ela explica o que há de novo e pergunta se quer atualizar. O que cada versão traz está nas [notas de versão](plugins/backlogcraft/CHANGELOG.md).

## Standards

**Como escrever** cada documento (entidade, fluxo, tela, notificação, épico, história) é o que os standards dizem. O BacklogCraft traz um conjunto completo e já começa a usá-lo, sem perguntar nada.

Quando quiser um documento escrito de outro jeito, é só dizer. A IA ajusta e pergunta se vale para os próximos; se valer, muda o standard do seu projeto. Também dá para usar um modelo que a sua equipe já tenha.

Quando o plugin traz standards novos, a skill oferece a atualização sem sobrescrever o que a equipe adaptou.

Detalhes e o que cada standard precisa cobrir: [reference/standards.md](plugins/backlogcraft/reference/standards.md).

## Documentos

| Documento | O que guarda |
|---|---|
| [.claude-plugin/marketplace.json](.claude-plugin/marketplace.json) e [plugins/backlogcraft/.claude-plugin/plugin.json](plugins/backlogcraft/.claude-plugin/plugin.json) | O repositório como marketplace do Claude Code, com o plugin BacklogCraft. |
| [plugins/backlogcraft/SKILL.md](plugins/backlogcraft/SKILL.md) | A skill: regra central, como achar a configuração, que guia seguir em cada situação. |
| [plugins/backlogcraft/CHANGELOG.md](plugins/backlogcraft/CHANGELOG.md) | Notas de versão: a versão atual e o que cada versão pede de um projeto existente. |
| [plugins/backlogcraft/guides/](plugins/backlogcraft/guides/) | Um roteiro por situação: preparação, ajuste, importação, definição, delivery, volta do desenvolvimento. |
| [plugins/backlogcraft/reference/](plugins/backlogcraft/reference/) | Perguntas da configuração, estrutura sugerida do repositório de documentação, o que os standards precisam cobrir. |
| [plugins/backlogcraft/templates/docs-repository/](plugins/backlogcraft/templates/docs-repository/) | **Exatamente o que o projeto recebe**, com a mesma árvore: guias das pastas, processos de definição, roadmap e delivery, configuração, standards, ficha do Jira, script de envio e `AGENTS.md`. |
