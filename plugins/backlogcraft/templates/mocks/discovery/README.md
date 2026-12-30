# Mocks em hipótese

Telas em HTML para testar hipóteses antes de decidir. Não são o produto: **se divergirem das definições, vale a definição.**

- Validado: a decisão vai para a definição. O mock que fica como referência vai para `definitions/screens/mocks/` e é citado pela tela; o que não fica é apagado.
- Rejeitado (o mock ou um caminho dele): o arquivo é apagado, e o registro dele passa a `result: discarded`, com a data e o porquê. O git guarda o arquivo.
- Mock rejeitado só é guardado se o usuário pedir: vai para `archive/`, nesta pasta, e o registro passa a `result: archived`, com o motivo.

## Registros

Cada mock tem um registro com o mesmo nome (`metas.html` e `metas.md`), para duas pessoas registrarem ao mesmo tempo sem conflito. Lista: `node delivery/backlog.mjs registros`.

```
---
mock: metas.html
result: testing
date:
---

**Hipótese:** o que o mock testa.

**Tela:** link para a tela.
```

`result`: `testing` (em teste), `approved` (validado), `discarded` (rejeitado) ou `archived` (guardado a pedido). Ao decidir, preencha `date` (`aaaa-mm-dd`) e acrescente **Resultado:**, com o porquê.
