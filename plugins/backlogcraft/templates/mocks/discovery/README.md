# Mocks em hipótese

**Última Atualização:** dd/mm/aaaa

Telas em HTML para testar hipóteses antes de decidir. Não são o produto: **se divergirem das definições, vale a definição.**

- Validado: a decisão vai para a definição. O mock que fica como referência vai para `definitions/screens/mocks/` e é citado pela tela; o que não fica é apagado.
- Rejeitado (o mock ou um caminho dele): o arquivo é apagado, e a linha fica em **Descartados**, com o porquê. O git guarda o arquivo.
- Mock rejeitado só é guardado se o usuário pedir: vai para `archive/`, nesta pasta, e a linha fica em **Arquivados**, com o motivo.

| Mock | Hipótese | Tela |
|---|---|---|
| <arquivo.html> | <o que o mock testa> | <link para a tela> |

## Descartados

- **<mock ou caminho>** (dd/mm/aaaa): <o que era>. <Por que foi descartado>.

## Arquivados

| Mock | Hipótese | Por que foi guardado |
|---|---|---|
| <archive/arquivo.html> | <o que testava> | <motivo do pedido> |
