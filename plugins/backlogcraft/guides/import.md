# Importação: trazer para a definição o que já existe

Quando usar: o projeto já está em andamento e a definição não está escrita na estrutura, ou está incompleta. As fontes podem ser documentos do usuário, histórias já escritas (pendentes ou já desenvolvidas) e o próprio código. Chamado pela [preparação](setup.md), na adoção, ou a qualquer momento, quando o usuário pedir.

O objetivo é que cada história, nova ou antiga, tenha a definição que a sustenta ([regra central](../SKILL.md)).

## 1. Combinar com o usuário

0. Confira a tabela **A definir** da configuração: as perguntas sobre código e histórias já escritas são feitas aqui, junto com as fontes.
1. **Fontes:** quais existem e onde estão (pastas, documentos, ferramenta de gestão, repositórios de código). Só leia o que o usuário indicar. Ao pedir o código, diga por quê: ele mostra o que o produto faz hoje, e as diferenças em relação aos documentos e às histórias viram perguntas.
2. **Ordem:** por assunto, **um por vez**, na ordem que o usuário escolher. Proponha começar pelo assunto com mais histórias pendentes, porque é o que o desenvolvimento vai usar primeiro.
3. **Alcance:** só as histórias pendentes, também as já desenvolvidas, ou daqui em diante (cada história ganha definição quando for alterada ou citada por algo novo).
4. **Material original:** pergunte se é copiado (padrão) ou movido para `discovery/`. Copiar não mexe no documento da equipe. O README do discovery registra onde está o original. Recomende ao usuário marcar o original como substituído ("Este documento foi substituído pela definição em <link>"), para ninguém continuar usando a versão antiga como verdade. Depois da importação, a skill não volta ao original nem o mantém: **a verdade fica só em `definitions/`**. As definições não citam de onde cada regra veio.

## 2. Ler as fontes do assunto

| Fonte | O que mostra | Cuidado |
|---|---|---|
| **Documentação do usuário** (PRD, documentos, planilhas, atas) | A intenção. | Pode estar desatualizada. |
| **Histórias pendentes** | O que foi pedido e ainda não existe. | Podem divergir entre si. |
| **Histórias já desenvolvidas** | O que foi pedido e, em tese, existe. | O que foi construído pode ser diferente do pedido. |
| **Código** (engenharia reversa) | O que o produto **faz hoje**: dados guardados, validações, estados, permissões, telas, mensagens. | Só leitura: nunca altere o código. Leia só os módulos do assunto, indicados pelo usuário ou achados pelo nome. Não copie segredo, chave ou dado pessoal. Descreva o comportamento, não a implementação (nada de nome de tabela, classe ou função na definição). |

**Ao mostrar o resultado**, diga o que foi lido e o que ficou de fora (arquivos, módulos, partes do assunto) e o que a fonte não cobre, como o que só existe no aparelho e não aparece na documentação da API. Vale também para uma busca em vários assuntos de uma vez.

## 3. Escrever a definição

1. Proponha a divisão do assunto em entidades, fluxos, telas e notificações, e confirme antes de escrever. No primeiro assunto, tire das fontes também a base do produto (para quem é, como é usado ou contratado) e grave em `definitions/product.md`; pergunte só o que elas não disserem.
2. Escreva conforme os standards do projeto e o [guia de definição](definition.md). Ao mostrar ao usuário, diga de onde veio cada parte (documento, história, código), para ele decidir; **na definição, a origem não é gravada**. Validada, a regra é a verdade daqui em diante, seja qual for a origem.
3. **Fontes que divergem viram pergunta**, nunca escolha da IA. Mostre o que cada fonte diz:
   - documento diz uma coisa, história outra: qual vale?
   - história pedia uma coisa, o código faz outra: o código está errado (vira defeito a corrigir) ou a decisão mudou (a definição registra o que o código faz)?
   - nenhuma fonte responde: ponto em aberto no documento e linha no roadmap.
4. **Tire as dúvidas aos poucos**, agrupadas por assunto, sem uma pergunta por vez nem uma lista enorme.
5. A decisão do usuário é escrita na definição. Divergência em que o software está errado vira linha **Fix** no Backlog Pipeline (`roadmap/backlog-pipeline.md`; regras em `roadmap/README.md`, seção 6), já em **Ready**; se a decisão mudou a regra de algo construído, a linha é **Change**. O que falta construir vira **New**. Toda linha nasce com a prioridade proposta.

## 4. Ligar as histórias

1. Cada história do assunto passa a citar as definições (`sources` e links), sem mudar o que ela pede, a menos que o usuário decida.
2. História que pedia algo diferente do que a definição registrou: ajuste o texto e marque `sync: pending`, com a confirmação do usuário. Histórias já desenvolvidas só mudam se o usuário quiser manter o registro fiel.
3. Histórias que ainda não estão na pasta de delivery (só na ferramenta): traga-as pelo script, sem que o texto passe pela IA: `listar`, `importar <CHAVES> --simular`, mostre ao usuário e, com o sim, `importar <CHAVES>` ([ficha da ferramenta](../templates/docs-repository/delivery/tool-jira.md#trazer-do-jira-para-os-arquivos)). Exige a ferramenta e os componentes definidos: se estão na tabela **A definir**, pergunte agora. Confira os avisos que o comando mostrar. Para usar as histórias como **fonte** da definição (seção 2), traga-as já no começo do assunto.
4. **Histórias antigas fora da divisão do projeto** (por exemplo, uma história para web e mobile juntos, quando a configuração pede uma por componente): pergunte se ficam como estão, com a divisão valendo só para as novas, ou se são divididas. Proponha manter as já desenvolvidas como estão.

## Sem ciclo de revalidação

A importação passa uma vez por assunto. Depois de validada, a definição não é conferida de novo contra o código ou as histórias prontas por iniciativa da IA. Só volta a ser conferida quando o usuário pedir ou quando algo novo apontar uma divergência (dúvida do desenvolvimento, história nova, importação de outro assunto que toque a mesma regra).

## 5. Validar e seguir

1. Mostre o assunto completo (definições, perguntas respondidas, pontos em aberto, histórias ligadas) e pare para validação.
2. Atualize o mapa por assunto das definições e o roadmap.
3. Combine o próximo assunto.
