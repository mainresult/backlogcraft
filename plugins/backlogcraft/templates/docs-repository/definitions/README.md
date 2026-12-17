# Definições do produto

**Última Atualização:** dd/mm/aaaa

Fonte da verdade de <Produto>. O que está aqui vale mais que o discovery e que o design. Como esta etapa funciona: [process.md](process.md).

| Pasta | O que guarda |
|---|---|
| [`product.md`](product.md) | A base: o que o produto é, para quem, como é usado ou contratado e o que vale para todos os assuntos. |
| `entities/` | Definição de cada entidade: informações mantidas e regras (`RE`). Todas juntas, sem subpasta. |
| `flows/` | Jornadas que atravessam telas, com as decisões de cada fluxo. |
| `screens/` | Um documento por tela: finalidade, composição e comportamento. Cita os padrões de interface em vez de repeti-los. Mocks aprovados, citados pela tela, ficam em `screens/mocks/`. |
| `notifications/` | Um documento por notificação (o evento), com uma seção por canal: e-mail, notificação no aparelho, SMS. |
| [`interface-patterns.md`](interface-patterns.md) | O que vale para mais de uma tela. |

Fluxos, telas e notificações de outra área do produto (por exemplo, um painel interno) ficam em subpasta com o nome da área e sufixo no nome do arquivo (`screens/admin/Screen-Lista-Clientes-Admin.md`).

Prefixos dos arquivos, em inglês: `Entity-`, `Flow-`, `Screen-`, `Notification-`; o nome depois do prefixo fica no idioma da equipe. Sufixo de área também em inglês (`-Admin`). Nome único no projeto.

## Mapa por assunto

Onde cada assunto está. Atualizado a cada documento novo.

| Assunto | Entidades | Fluxo | Telas | Notificações | Épico |
|---|---|---|---|---|---|
| | | | | | |
