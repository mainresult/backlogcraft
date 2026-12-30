# Definição

Quando usar: definir ou alterar uma entidade, um fluxo, uma tela, uma notificação ou um padrão de interface. Também é chamado pelos guias de [delivery](delivery.md) e [feedback](feedback.md) quando falta definição. Para trazer definições de documentos, histórias ou código que já existem, use a [importação](import.md).

## Ler

- `definitions/process.md` do projeto: camadas, precedência, decisões, regras, links, pontos em aberto.
- `definitions/product.md`: a base do produto, o que vale para todos os assuntos.
- `definitions/README.md`: a organização. O que já existe, por assunto: `node delivery/backlog.mjs assuntos`.
- O standard do tipo de documento que vai escrever, no lugar indicado na configuração (`delivery/README.md`, seção Standards).
- A tabela **A definir** da configuração: se houver pergunta marcada para a definição do primeiro assunto, faça-a agora.
- Só os documentos do assunto em trabalho, e o discovery dele quando houver.

## Fazer

0. **Branch e pipeline:** quando o usuário disser que vai definir uma capacidade, ou uma decisão revelar algo a construir, mudar, corrigir ou retirar no software:
   1. rode `node delivery/backlog.mjs branches`: alguém já está nesse assunto? Se estiver, diga em que branch e pergunte se continua nela;
   2. abra a branch do assunto antes do primeiro arquivo alterado (confira `git status` e pergunte antes se houver alteração de outro assunto sem commit);
   3. crie nela o arquivo do item, em `roadmap/pipeline/` (formato e regras em `roadmap/README.md`, seção 6), com o tipo (New, Change, Fix, Removal), a etapa (Define) e a prioridade que você propõe, dita ao usuário para ele confirmar ou mudar.

   A cada passo, atualize a etapa e o Missing **ali mesmo**, sem voltar ao `main`. Mudança pequena, decidida na conversa e juntada no mesmo dia, dispensa o item, mas não a branch. O caminho inteiro está no [processo de definição](../templates/docs-repository/definitions/process.md), seção 3.1.
1. **Produto novo:** antes do primeiro assunto, faça duas perguntas: **para quem é** e **como será usado ou contratado** (por exemplo, dentro de uma empresa só, ou um serviço que várias contratam). Grave em `definitions/product.md`. É só isso para começar: o documento cresce com a conversa, e "ainda não sei" vai para os Pontos em aberto dele. Se o usuário tem um PRD ou documento parecido, leia antes e pergunte só o que faltar. Com a resposta, preencha a tabela **Quem usa**: cada tipo de usuário tem uma linha, e a coluna Entidade nunca fica vazia.
2. **O que vem antes?** Veja de que o assunto depende (quem usa, o que precisa existir) e se isso está definido. Se não estiver, diga, sugira a ordem e crie os itens no pipeline. A ordem é do usuário: começando pelo assunto que depende, o que falta fica registrado e segura só as histórias dele.
3. **Localize antes de criar.** Por `assuntos` e pelos nomes, veja se o documento já existe. Nome é único no projeto. Olhe também o contrário: que conceito as definições citam e ainda não tem entidade? Comece pela tabela **Quem usa** de `product.md`: quem está "a definir" e é citado no assunto (é dono de algo, tem dados ou preferências próprias) precisa de entidade agora. Proponha os que faltam e diga por quê; o usuário decide.
4. **Ordem livre.** O padrão é do conceito para a tela (entidade, fluxo, tela, notificação), mas siga a ordem do usuário e mantenha cada coisa na camada certa: regra do conceito na entidade, jornada no fluxo, composição na tela.
5. **A conversa é o discovery.** Ela existe para construir a definição. Pense à frente como quem conhece produtos: aponte o que o usuário não citou e faria falta (o que acontece se ninguém responder, quando alguém sai, quando algo dá errado), sem virar questionário. Material pronto (briefing, entrevistas) ajuda, mas não é exigido.
6. **Cada rodada é gravada antes da próxima pergunta:** o decidido na definição, mesmo incompleta; a sugestão sem resposta e o que você supôs em Pontos em aberto, com a própria sugestão; o que fica para depois no roadmap. Não guarde decisão no Missing do pipeline: ele só diz o que falta. **A ordem é arquivo, depois resposta:** escreva a pergunta e a sugestão em Pontos em aberto (ou nas notas do mock) e monte a resposta a partir do que está lá, inclusive a sugestão de criar ou dividir uma definição. Pergunta que o usuário não respondeu volta na rodada seguinte.
7. **A resposta muda a base do produto?** (por exemplo, o produto passa a atender várias empresas). Pare, grave em `definitions/product.md`, diga o que isso muda e reveja o que já foi escrito.
8. **Lugar da regra:** siga a ordem da seção 5 do processo de definição (entidade, regras de negócio, tela). Antes de criar o documento de regras de negócio pela primeira vez, confirme com o usuário que a regra não cabe numa entidade.
9. **Lacuna vira pergunta.** Não invente regra: registre a dúvida na seção **Pontos em aberto** do documento e pergunte.
10. **Decisão nova vai para todos os documentos afetados** na mesma tarefa (entidade, fluxo, telas, notificações, padrões).
11. **Tela sem protótipo nem design:** se a composição da tela ficar cheia de dúvidas, **sugira** um mock simples em HTML para o usuário ver e decidir. Só faça se ele aceitar.
   - **Onde:** em `discovery/mocks/`, porque o mock é uma hipótese. No primeiro mock, crie a pasta e copie o [README dos mocks em hipótese](../templates/mocks/discovery/README.md); ele diz como registrar cada mock e o resultado.
   - **Antes de gerar:** os dados do mock não inventam regra. Se faltar algo que muda o que aparece (horários, limites, opções), pergunte antes, com uma proposta para cada item.
   - **Dúvida de layout:** proponha caminhos lado a lado, no computador e no celular, com os prós e contras de cada um, e uma recomendação.
   - **Conferir:** se a IA consegue abrir o mock num navegador, confere antes de mostrar; se não consegue, avisa que não houve conferência visual.
   - **Rodadas:** a cada rodada, o que o usuário aprovou é gravado na tela; o resto fica nos pontos em aberto, e o item do pipeline continua em **Refine** até a última rodada.
   - **Resultado:** validado, a decisão já está na definição, e o mock é apagado ou, se fica como referência, movido para `definitions/screens/mocks/` (no primeiro, copie o [README dos mocks aprovados](../templates/mocks/definitions/README.md)) e citado pela tela. Caminho ou mock rejeitado é apagado, e o registro dele (o `.md` do mesmo nome, em `discovery/mocks/`) passa a `result: discarded`, dizendo por quê; só é guardado se o usuário pedir, em `discovery/mocks/archive/`, com `result: archived` e o motivo.
12. **Links:** crie e confira os links entre definições conforme o standard de ligação; regra citada pelo identificador (`Entidade.RE003`).
13. **Pontos em aberto:** cada um tem uma pendência no roadmap (um arquivo em `roadmap/pending/`) ou aparece no Missing do item; o que surgir e ficar para depois também.
14. Não escreva "Última Atualização" nas definições: o git guarda a data.

## Validar

1. Mostre o que mudou (documentos novos e alterados, decisões, **o que você deduziu ou acrescentou**, pontos em aberto) e pare para o usuário validar. Em assunto novo, as histórias só vêm depois dessa validação.
2. Regra mudada ou retirada: procure as histórias que a citam (campo `sources` e texto), atualize a situação delas na ferramenta (`situacao <IDs>`, que também diz com quem estão) e trate cada uma conforme a tabela da seção 7 do processo de delivery: as que ainda são pedido (não enviadas ou To Do) são ajustadas e ficam `sync: pending`; as que estão em desenvolvimento esperam a sua decisão; as prontas não mudam, e a mudança vira **Change** no pipeline. Mostre a lista e peça uma confirmação.
3. **Antes de marcar Ready e antes de juntar a branch, faça a conferência** (`roadmap/README.md`, seção 6.5). Abra e releia cada documento do item agora, mesmo que você o tenha escrito nesta conversa. Não conclua pelo Status, por "Pontos em aberto: Nenhum" nem pela memória da conversa. Mostre ao usuário o que foi relido e as lacunas, cada uma com a sua sugestão. O pedido "pode juntar" não dispensa a conferência: faça-a primeiro e, se houver lacuna, pergunte se junta assim mesmo; nesse caso o item fica em **Refine**. Feita a conferência, grave `checked` (data e hora) e `checked_docs` no item; se um documento mudar depois, refaça.
4. **Depois de Ready:** o padrão é escrever as histórias na mesma branch ([delivery](delivery.md)) e juntar tudo de uma vez. Se o assunto é grande, ou outra equipe precisa da definição, sugira juntar já a definição e escrever as histórias depois, em outra branch.
5. **Para juntar**, siga "Juntar ao `main`" na seção 3.1 do processo de definição: avisos do script, trazer o `main`, reler o que ele mudou, conferir de novo se preciso.
6. Commit local só se o usuário pedir.
