# Volta do desenvolvimento

Quando usar: chegou uma dúvida, um comentário ou uma decisão de quem implementa (comentário na história da ferramenta, pergunta do desenvolvedor, divergência encontrada), ou o usuário decidiu algo durante o desenvolvimento.

**Quem implementa segue a definição e não a altera.** O que faltar volta como pergunta, e a resposta entra primeiro na definição.

## Fazer

0. **Veio como edição no texto da história, na ferramenta?** Mostre os trechos e trate conforme o tipo da edição (processo de delivery, seção 7, "Edição feita direto na ferramenta").
1. **Entenda a pergunta** e localize a história e as definições que ela cita (`sources`, links).
2. **A definição já responde?** Responda com a referência (documento e regra). Se a história estava ambígua em relação à definição, ajuste o texto da história para ficar fiel a ela.
3. **A definição não responde ou está errada?** É uma decisão do usuário:
   - mostre a pergunta, as opções que vê e o impacto em outras histórias;
   - com a decisão, atualize primeiro a definição ([definition.md](definition.md)), em todos os documentos afetados;
   - depois trate a história e as outras que citam a regra conforme a situação de cada uma na ferramenta (processo de delivery, seção 7): pedido é ajustado e fica `sync: pending`; em desenvolvimento, decisão do usuário; pronta, vira **Change**;
   - se a mudança atinge algo **já construído**, crie o item **Change** no Backlog Pipeline (um arquivo em `roadmap/pipeline/`; regras em `roadmap/README.md`, seção 6); se o software está errado em relação à definição, o item é **Fix**, já em **Ready**.
4. **Peça uma confirmação** para a definição e as histórias juntas.
5. **Reenvie** pelo roteiro de envio ([delivery.md](delivery.md), seção 3).
6. **Ofereça responder na história**, com a decisão e o link da definição. Mostre o texto e, com o sim, publique pelo script: `node delivery/publish-jira.mjs comentar <ID> <arquivo.md>` ([ficha da ferramenta](../templates/docs-repository/delivery/tool-jira.md#envio)). O link só abre depois que a definição foi enviada ao repositório remoto.

## Quando a pergunta não é de produto

Stack, banco, arquitetura e outras decisões de **como** fazer são de quem desenvolve: diga isso, sem registrar na definição. Se a decisão técnica mudar **o que** o produto faz (por exemplo, um limite que o usuário vai perceber), trate como decisão de produto (passo 3).
