# Standard para Definição de Notificação

**Owner:** Product Management<br>**Language:** pt-BR<br>**Última Atualização:** 30/12/2026

> Versão inicial, extraída da prática do primeiro projeto (e-mails). Muda com o amadurecimento ou a necessidade.

# Objetivo

Definir como documentar uma **notificação**: uma comunicação que o produto envia por conta própria, disparada por um evento, por um ou mais canais (e-mail, notificação no aparelho, SMS, mensagem em aplicativo de conversa, aviso dentro do app).

# Um documento por notificação, não por canal

O documento é organizado pelo **evento** (por exemplo, "Aviso de fatura"), e cada canal é uma seção dentro dele. Assim:

- o evento, os destinatários e as regras de envio ficam num lugar só, sem repetição entre canais;
- incluir um canal novo é acrescentar uma seção, não um arquivo;
- o documento corresponde ao modo como os sistemas de notificação costumam funcionar: um tipo de notificação com um modelo de conteúdo por canal.

Nome do arquivo conforme a convenção do projeto, com o nome do evento. A notificação de um canal só segue o mesmo formato, com uma seção de canal.

# Cabeçalho

```markdown
# Notificação — <Nome>

**Status:** <situação, em texto livre>
```

O cabeçalho não traz a data da última alteração: o histórico do repositório (git) a guarda, e a data escrita à mão dá conflito quando duas pessoas alteram o mesmo documento.

# Seções

| Seção | Obrigatória | O que contém |
|---|---|---|
| 1. Finalidade | Sim | Para que a notificação existe e o que a pessoa consegue fazer a partir dela. Regra de origem citada pelo identificador, com link para a entidade. |
| 2. Quando e para quem | Sim | Tabela com: o evento que dispara, para quem, por quais canais, quantas mensagens (uma por destinatário ou uma para todos), o que acontece em repetição ou substituição, e se a pessoa pode desligar (preferências). |
| 3. Canais | Sim | Uma subseção por canal, com o conteúdo exato daquele canal (abaixo). |
| Na implementação atual | Quando houver | Onde está implementada hoje (protótipo ou produto) e o que ainda falta, sem descrever código. |
| Pontos em aberto | Sim | O que falta decidir, validar ou resolver: dúvidas, inconsistências entre fontes, itens a validar. Cada item tem também uma linha no roadmap. "Nenhum no momento" quando vazia. Projetos que já usam outro nome para esta seção (por exemplo, "Pendências" ou "A definir") mantêm o nome que usam. |

## Conteúdo de cada canal

| Canal | O que definir |
|---|---|
| E-mail | Remetente, assunto, blocos do conteúdo de cima para baixo, versão em texto simples. |
| Notificação no aparelho | Título, texto (curto) e o que o toque abre. |
| SMS ou aplicativo de conversa | Texto, com o limite de caracteres do canal, e link, se houver. |
| Aviso dentro do app | Onde aparece, texto, ação e quando some. |

# Diretrizes

1. Texto entre aspas, exatamente como será enviado.
2. Variáveis entre colchetes, com o formato: `[dd/mm/aaaa]`, `[valor]`, `[nome da organização]`.
3. Uma mensagem por destinatário quando os endereços dos outros não devem aparecer.
4. Mensagem de teste é identificada no assunto ou no título e no conteúdo.
5. A regra de negócio que dispara a notificação fica na entidade; a notificação cita.
6. Preferências de notificação (o que a pessoa pode ligar e desligar) são regras de uma entidade (por exemplo, Usuário), não de cada notificação.
