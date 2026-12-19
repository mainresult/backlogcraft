# Modelo: repositório de documentação do produto

**Última Atualização:** 16/12/2026  
**Situação:** padrão sugerido. Arquivos iniciais de cada pasta: [docs-repository/](../templates/docs-repository/). Na preparação, a IA mostra este modelo, o usuário escolhe as pastas que quer e pode mudar a organização.

## Pastas

Nome do repositório: **`<produto>-product`** (padrão). É o nome do conjunto: descoberta, definições, roadmap e delivery do produto. Não leva `docs`, que costuma ser a documentação do código. A descrição do repositório deixa claro: "Definição e backlog do produto; não é o código". Projeto que já tem outro nome mantém. Os nomes das pastas não levam prefixo, porque o repositório já é do produto.

| Pasta | Papel no BacklogCraft | Função |
|---|---|---|
| `discovery/` | Criada, também na adoção, com o uso descrito; o conteúdo não é orientado | Material de origem, que varia de produto para produto: briefing ou PRD, entrevistas, estudos de caso, concorrência, diagramas. **Vale menos que as definições.** |
| `definitions/` | Implantada e orientada | **O que vale:** a base do produto, entidades, fluxos, telas, notificações (e-mail, notificação no aparelho, SMS) e padrões de interface, ligados entre si. Fonte da verdade do produto. Como a etapa funciona: [processo de definição](../templates/docs-repository/definitions/process.md). |
| `design/` | Opcional | Como o produto parece: `brand/` e design system, o que vale para mais de uma tela. Os mocks não ficam aqui (seção Mocks). Equipe que usa ferramenta externa (Figma, design system pronto) guarda só os links. **Se divergir das definições, vale a definição.** |
| `roadmap/` | Implantada | O que falta fazer ou decidir, com prioridade e referência de onde está definido, e o **Backlog Pipeline** (o que vai virar backlog), em arquivo próprio com o seu histórico ([processo do roadmap](../templates/docs-repository/roadmap/README.md)). |
| `delivery/` | Implantada na última etapa | Épicos e histórias, com a configuração, o processo e a ficha da ferramenta ([processo](../templates/docs-repository/delivery/process.md)). |
| `standards/` | Sempre copiada | Como escrever cada documento ([standards](standards.md)). São os do BacklogCraft, que a equipe adapta ou troca quando quiser. |
| `archive/` | Criada com modelo, também na adoção, a menos que outra pasta já cumpra o papel | Funcionalidades retiradas do produto (seção abaixo). |

O que trata do código (análises de refatoração, decisões de arquitetura) fica no repositório do código, não aqui.

### Mocks

- Mock e protótipo funcional estão no mesmo nível: **referência para decidir, não produto**. Não viram histórias; o que falta ajustar neles fica no roadmap ([processo do roadmap](../templates/docs-repository/roadmap/README.md), seção 6.1).
- **A pasta diz a situação do mock**, sem precisar ler o README:

| Situação | Pasta | README |
|---|---|---|
| Hipótese em teste | `discovery/mocks/` | [modelo](../templates/mocks/discovery/README.md) |
| Aprovado, mantido como referência da tela | `definitions/screens/mocks/`, citado pela tela | [modelo](../templates/mocks/definitions/README.md) |
| Rejeitado, guardado a pedido do usuário | `discovery/mocks/archive/`, com o motivo no README de `discovery/mocks/` | o de `discovery/mocks/` |

- Um mock testa uma hipótese, por isso nasce em `discovery/`. Validada, a decisão vai para as definições, e o mock vai para `definitions/screens/mocks/` (se fica como referência) ou é apagado. O mock aprovado é anexo da definição da tela, não padrão visual: por isso não fica em `design/`.
- Mock de hipótese rejeitada é apagado. O README de `discovery/mocks/` mantém a linha dele com o resultado ("descartado em <data>: <por quê>"), e o arquivo continua no histórico do git. Só é guardado se o usuário pedir, em `discovery/mocks/archive/`. Não vai para o `archive/` da raiz: o mock nunca foi parte do produto.
- Cada README é criado com o primeiro mock da pasta, a partir do modelo.

### Archive

- Guarda o que **foi parte do produto e saiu**: funcionalidade retirada ou definição substituída, para poder voltar atrás.
- Cada registro diz o que era, por que saiu, como funcionava, onde estava no código e como refazer. O README da pasta traz o modelo.
- A definição afetada deixa de descrever a funcionalidade e aponta para o registro.

## Organização das definições

```
definitions/
  product.md                                                  ← a base: o que vale para o produto inteiro
  business-rules.md                                           ← regras de negócio (RN), só quando surgir a primeira
  entities/        Entity-Pedido.md, Entity-Operador.md       ← sempre juntas, sem subpasta
  flows/           Flow-Pedido.md                             ← área principal na raiz
    admin/         Flow-Planos-Admin.md                       ← outra área: subpasta + sufixo
  screens/         Screen-Detalhe-Pedido.md
    admin/         Screen-Lista-Clientes-Admin.md
  notifications/   Notification-Boas-Vindas.md (canais: e-mail, aparelho…)
  interface-patterns.md
```

- **(padrão)** **Tipo primeiro**, com o prefixo do tipo **em inglês** (`Entity-`, `Flow-`, `Screen-`, `Notification-`), como os nomes das pastas; o nome depois do prefixo fica no idioma da equipe (`Screen-Detalhe-Pedido.md`). Definições são citadas pelo nome; códigos como `SCR-` ou `ETD-` obrigariam todos a aprender o código.
- **(padrão)** **Entidades nunca se dividem.** Entidade é do domínio, não de um app: a mesma costuma ser usada por mais de uma área.
- **(padrão)** **Fluxos, telas e e-mails se dividem por área, não por componente.** Área é um conjunto de telas para um público (o app do cliente, o painel interno). Componente é unidade de construção (Mobile, WEB, iOS, Android) e costuma mostrar as mesmas telas; ele aparece nas histórias.
- **(padrão)** **A área principal fica na raiz** da pasta do tipo; cada outra área ganha subpasta e **sufixo no nome** (`-Admin`). Acrescentar uma área depois não move nenhum arquivo, e o nome sozinho diz de onde é.
- **(fixa)** **Nome único no projeto inteiro**, para que citação, busca e link não sejam ambíguos.
- Tela de um componente só não muda de pasta: diz no texto onde aparece.

### Outras organizações

O usuário pode escolher outra, registrada na configuração:

| Opção | Como fica | Quando serve |
|---|---|---|
| Por área primeiro | `admin/entities/`, `admin/flows/`… | Áreas quase independentes, com domínio próprio. Entidades compartilhadas precisam de uma pasta comum. |
| Tudo junto com sufixo | `Screen-Lista-Clientes-Admin.md` na mesma pasta | Poucas telas por área. |
| Por componente | `flows/mobile/`, `flows/web/` | Quando cada componente tem telas realmente diferentes. |

**Critério para escolher:** caminho de arquivo precisa ser estável, porque histórias, outras definições e a ferramenta de gestão têm links para ele. Tipo não muda, área muda pouco, componente muda mais.
