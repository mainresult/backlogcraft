# BacklogCraft

**Da definição do produto ao backlog.** Beta. A IA conversa em qualquer idioma; os modelos e os processos, por enquanto, estão em português.

> **In English:** BacklogCraft turns your product definition into a ready backlog: entities, flows, screens, notifications, epics and user stories, synced to Jira. It is a Claude Code plugin for product owners, founders and development teams. Beta. Claude can work with you in any language, but the templates and processes are in Portuguese for now; English use has not been tested yet.

O BacklogCraft entrega o que um PO entrega: a definição do produto e, a partir dela, os épicos e as histórias. A IA propõe e escreve; você confere e decide. Nenhuma história nasce sem que o assunto dela esteja definido.

## Instalar e começar

```
/plugin install backlogcraft --marketplace mainresult/backlogcraft
```

Depois, abra uma nova sessão do Claude Code na pasta do projeto, ou numa pasta vazia, e digite `/backlogcraft`.

## O que ele faz no seu computador

- Cria e altera arquivos de documentação no seu projeto, e copia para ele os processos, os modelos e a própria skill.
- Lê o código do produto só quando você indica, e nunca o altera.
- **Node.js 18 ou mais recente:** scripts copiados para o seu projeto fazem as consultas do backlog e, com o Jira, o envio. Sem instalar pacotes.
- **Jira, só se você usar o envio:** um script em Node.js, copiado para o seu projeto, lê o e-mail e o token das variáveis de ambiente `JIRA_EMAIL` e `JIRA_API_TOKEN` e os envia apenas ao endereço do Jira que você configurou. Antes de criar ou alterar algo lá, mostra uma simulação e espera o seu sim.
- Não envia dados à Main Result nem a outros serviços.

Documentação completa, problemas e sugestões: https://github.com/mainresult/backlogcraft
