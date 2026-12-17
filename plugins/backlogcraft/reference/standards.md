# Standards

**Última Atualização:** 17/12/2026

O processo diz **como o projeto funciona**. Os standards dizem **como escrever** cada documento. O BacklogCraft traz um conjunto completo, para que o backlog tenha qualidade desde a primeira história, mesmo numa equipe que nunca definiu os seus.

## De onde vêm

Os do BacklogCraft são o padrão: copiados para a pasta `standards/` do repositório de documentação ([modelo](../templates/docs-repository/standards/)) na preparação, sem perguntar. O usuário muda depois, quando quiser: adapta a cópia ou usa os próprios ([ajuste](../guides/adjust.md#escrever-de-outro-jeito)).

- **Vale sempre o que está na configuração do projeto**, nunca a cópia que está dentro da skill: ela é só o modelo de onde a cópia do projeto saiu.
- **Atualização:** uma versão nova da skill nunca sobrescreve os standards do projeto ([ajuste](../guides/adjust.md#atualizar-os-standards)).
- Leia só o standard do documento que vai escrever.

## O que precisam cobrir

Usada para conferir um padrão próprio do usuário ou uma adaptação. Os do BacklogCraft cobrem todos.

| Standard | Para que serve | O que o processo espera dele |
|---|---|---|
| Entidade | Conceito do domínio, informações mantidas e regras permanentes. | Regras com identificador fixo, nunca renumerado nem reaproveitado; seção que lista onde a entidade aparece. |
| Regra de negócio | Como escrever e identificar uma regra, e onde cada tipo mora. | Identificador estável, citável de outros documentos; um lugar só para cada tipo (entidade, documento de regras de negócio, tela), com prefixos no idioma do projeto. |
| Fluxo | Jornada que atravessa telas e entidades. | Seções numeradas; sem regras próprias, cita as regras no passo em que valem; seção de pontos em aberto. |
| Tela | Finalidade, composição e comportamento de uma tela, e o documento de padrões de interface. | Seções numeradas; regras da tela com identificador; cita os padrões e as regras; lista dos fluxos que a usam; seção de pontos em aberto. |
| Notificação | O que o produto envia, por evento, com o conteúdo por canal. | Seção de pontos em aberto ligada ao roadmap. |
| Ligação entre definições | Como entidades, fluxos, telas e notificações se ligam. | Quando criar o link, onde ele fica e quem mantém. |
| Épico | Agrupamento de histórias. | Identificador estável; cabeçalho com `status` e `sync` quando houver integração com a ferramenta. |
| História de usuário | O que precisa ser feito, completo por si. | Identificador estável; cabeçalho com `status`, `sync`, chave e situação na ferramenta, componente e fontes; regras reproduzidas com prefixo próprio e a origem. |
| Requisito funcional | Capacidade do sistema, quando o projeto usar. | Opcional. |
