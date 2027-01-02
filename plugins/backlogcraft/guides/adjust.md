# Ajuste da configuração

Quando usar: o projeto já tem configuração e o usuário quer mudar parte dela. **Nunca refaça a preparação**: altere só a parte pedida, mostre a mudança e grave depois da confirmação.

Leia a configuração (`README.md` da pasta de delivery) e o processo afetado. Para comparar com o padrão, use [../reference/](../reference/).

## Ver as configurações

Só quando o usuário pede. Leia o `README.md` do delivery e mostre uma tabela com as opções de [reference/configuration.md](../reference/configuration.md#o-que-o-usuário-pode-escolher): a configuração, como está no projeto (marcando **padrão** quando for o caso), as outras opções. Termine com um exemplo de como mudar ("passe a acompanhar as histórias").

- Só o que o usuário decide: nada de nomes de variáveis, pastas ou campos do script, nem as regras fixas.
- O que está em **A definir** aparece como "ainda não perguntado".
- Projeto sem configuração: mostre os padrões e ofereça preparar o projeto.

## Mudar

| Mudança | O que fazer |
|---|---|
| **Acompanhamento depois do envio** | Grave a linha **Acompanhamento** na seção Ferramenta do delivery: "Até o envio" ou "Acompanhar". Projeto com script anterior à 0.8.0 precisa atualizá-lo para ter o `novidades`. |
| **Versão de entrega** ("as próximas histórias são da versão 1.1") | Mude `fixVersion` na configuração do script; as exceções por épico continuam. Vale só para itens novos: os já criados mudam na ferramenta, pelo usuário. Só para um envio: `publicar <IDs> --versao "1.1"`. Nunca escolha nem sugira uma versão. |
| **Homologação** (passar a ter ou deixar de ter) | Pergunte quem aprova e grave na seção Releases e ambientes do delivery. Com ferramenta, as colunas novas são criadas nela, pelo usuário. Sem ferramenta, acrescente `Waiting Deploy HML` e `HML Test` antes de `Done` em `board.json` e em `statuses`. Antes de mudar o status de alguma história, diga quantas estão em Done sem ter passado pela homologação e proponha levá-las para `Waiting Deploy HML`; as de release publicada não mudam. |
| **Releases em arquivo** (projeto sem ferramenta) | Pergunte o número da primeira e o apelido. Crie `delivery/releases/<número>.md` (processo de delivery, seção 9) e troque o `fix_version` dos épicos e das histórias para o número. |
| **Componente novo** | Acrescente à tabela de componentes e ao bloco JSON (sigla, nome na ferramenta, prefixo). Confira se o componente existe na ferramenta. Histórias já escritas não mudam, a menos que o usuário peça; pergunte se alguma capacidade já existente precisa da história do componente novo. |
| **Componente retirado** | Pergunte o que acontece com as histórias dele (retiradas, mantidas como histórico). Não apague arquivo já enviado sem decisão. |
| **Área nova** (por exemplo, um painel interno) | Subpasta com o nome da área em `flows/`, `screens/` e `notifications/`, sufixo no nome dos arquivos. Nada se move. Atualize o guia das definições se a área tiver público próprio. |
| **Configuração sem a tabela Repositórios do projeto** (projeto de uma versão anterior) | Com o sim do usuário, crie a tabela no formato do [modelo](../templates/docs-repository/delivery/README.md) e registre os repositórios e as pastas de código sem git que ele indicar, como na [preparação](setup.md#outros-repositórios). |
| **Repositório novo no projeto** | Explique e peça consentimento para gravar a regra central, como na [preparação](setup.md#outros-repositórios); acrescente à tabela Repositórios do projeto. Repositório que deixou de existir sai da tabela. |
| **Ferramenta trocada** | Mudança grande: os itens já criados têm chave na ferramenta antiga. Combine com o usuário se os itens migram (e quem migra) ou se o histórico fica na antiga. Sem ficha para a ferramenta nova, examine a instância real e proponha a ficha. |
| **Jeito de escrever os documentos**, ou um padrão próprio do usuário | Siga [Escrever de outro jeito](#escrever-de-outro-jeito). |
| **Standards do BacklogCraft atualizados** (projeto com a pasta `standards/`) | Nunca sobrescreva sem o sim do usuário. Siga [Atualizar os standards](#atualizar-os-standards). |
| **Resposta que estava em A definir** | Grave no lugar dela na configuração e tire a linha da tabela. Se for a ferramenta, siga a [seção 5 da preparação](setup.md#5-ferramenta). |
| **Organização das pastas** | Avise que mover quebra links na ferramenta e nas definições. Proponha manter os arquivos antigos e adotar a organização nova só para os novos. Se o usuário confirmar a mudança, mova, corrija todos os links e marque as histórias afetadas como pendentes de reenvio. |
| **Reiniciar uma área ou um assunto** | Pergunte o que fica: definições substituídas vão para `archive/` com registro (o que era, por que saiu); histórias já enviadas ficam na ferramenta até o usuário decidir (retirar, reaproveitar, manter). A nova definição começa pelo [guia de definição](definition.md). O que sai do software vira item **Removal** no Backlog Pipeline. |
| **Ritmo, captura pendente, prefixo do título, envio** | Altere a configuração. Vale daqui em diante; o que já foi enviado não muda. |
| **Atualizar a partir de uma versão nova do BacklogCraft** | Só com o sim do usuário. Siga [Atualizar a versão](#atualizar-a-versão). |

## Atualizar a versão

A skill oferece ao [conferir a versão](../SKILL.md#conferir-a-versão). Com o sim, siga **nesta ordem**, pelos guias da versão nova, que está na pasta do plugin instalado:

1. **Troque a cópia da skill** em `.claude/skills/backlogcraft/` pela versão nova: substitua a pasta inteira, sem `.claude-plugin/`, `hooks/` nem `.in_use`. É ela que vale no projeto; sem a troca, ele segue com as regras antigas.
2. **Junte o que as versões pedem:** nas entradas do [CHANGELOG](../CHANGELOG.md) desde a versão do projeto, o que está em "Num projeto existente". Mostre como uma lista só e aplique o que o usuário escolher. Ajustes próprios do projeto nunca são sobrescritos.
3. **Confira a cópia:** a primeira entrada do `CHANGELOG.md` dela é a versão nova?
4. **Só então grave a versão** na configuração. Se foi parcial, anote ao lado o que ficou de fora ("0.3.0, parcial: sem X").

Projeto **sem versão**: compare os arquivos dele com os modelos da skill e siga do mesmo jeito. Projeto sem cópia da skill: pule os passos 1 e 3.

### Migrar os controles para um arquivo por registro

Pedido da versão 0.15.0. Troca as listas num arquivo só (pipeline, histórico, roadmap, mapa de épicos, mapa por assunto, índices de `archive/` e dos mocks) por um arquivo por registro.

1. **Veja as branches abertas:** a que ainda altera os arquivos antigos daria conflito, e o comando para e diz quais são. A que já está pronta ou não serve mais, junte ou descarte antes, com o usuário. A que continua em andamento **não segura a atualização**: é convertida depois do `main` ([abaixo](#branch-aberta-na-migração)). Todos na equipe precisam saber da troca.
2. Numa branch própria, copie `delivery/backlog.mjs`, `delivery/publish-jira.mjs` e a pasta `delivery/lib/` da skill nova. Projeto anterior à 0.14, com uma linha por história no mapa: rode antes `node delivery/backlog.mjs migrar`. Faça o commit, com o pedido do usuário.
3. `node delivery/backlog.mjs migrar-controles --simular --datas`: mostra o que seria feito, sem alterar nada. `--datas` tira a "Última Atualização" das definições. Mostre ao usuário o resultado e os avisos.
4. Com o sim, o mesmo comando sem `--simular`. Trate cada aviso: links a corrigir, textos que ficaram em `roadmap/roadmap.md` ou `delivery/map-notes.md`, itens sem histórias reconhecidas.
5. Confira com `pipeline`, `roadmap`, `mapa` e `branches`. Na primeira vez, é normal o script apontar item em Ready sem conferência e item em In Backlog já validado: mostre a lista e combine quando tratar.

#### Branch aberta na migração

O `main` e a branch são convertidos pelo mesmo comando, que gera arquivos iguais para o que é igual: por isso juntam sem conflito.

1. **No `main`:** faça os passos 2 a 5 acima, com `--mesmo-com-branches`. Marque o commit dos scripts novos, o último **antes** da conversão: `git tag antes-da-conversao <commit>`. Junte ao `main`, com o pedido do usuário.
2. **Em cada branch em andamento:** traga primeiro o `main` de antes da conversão (`git merge antes-da-conversao`). Conflito na tabela do pipeline: fique com a versão do `main` e leve para ela o que só a branch dizia do item.
3. Ainda na branch, rode a conversão com as **mesmas opções** do `main` e `--mesmo-com-branches`, e faça o commit.
4. Traga o `main` convertido (`git merge main`). Confira: a comparação com o `main` mostra só o que é da proposta, e o texto dela está inteiro.
5. Item da proposta que também estava no `main`: atualize o Missing dele **na branch**, para o script ligar os dois.
6. Apague a etiqueta (`git tag -d antes-da-conversao`).

Branch de outra pessoa: combine antes. Ela mesma pode seguir os passos 2 a 5, e nesse caso a etiqueta precisa ser enviada; push, só com o pedido do usuário.

## Atualizar os standards

Vale para a pasta `standards/` (ou `standards-backlogcraft/`) do projeto. A atualização vem sempre da skill instalada, nunca direto do repositório de origem: os processos e o script dependem de campos que os standards definem.

Compare, arquivo por arquivo, a **assinatura de origem** dos dois READMEs (o do projeto e o do modelo da skill) e a do arquivo do projeto (`git hash-object <arquivo>`, 12 primeiros caracteres):

| Situação | O que fazer |
|---|---|
| Assinatura do modelo igual à gravada no projeto | O standard não mudou: nada a oferecer. |
| Mudou, e o arquivo está igual ao gravado (nunca adaptado) | Ofereça trocar pelo novo. |
| Mudou, e o arquivo foi adaptado | Ofereça só o trecho novo, mantendo a adaptação. |
| A adaptação está no mesmo trecho que mudou | Mostre os dois textos, e o usuário escolhe. |

- Para separar o que a equipe mudou do que o BacklogCraft mudou, leia o original com `git cat-file -p <assinatura gravada>` (existe se a cópia foi commitada). Sem ele, use a tabela Adaptar do README e, na dúvida, trate como adaptado.
- Sem assinatura gravada (—): se o arquivo for igual ao modelo, grave a assinatura; senão, trate como adaptado.
- Depois de levar a mudança, grave no README do projeto a assinatura do modelo e atualize a linha **Origem**. Sem levar, mantenha a antiga, para a mudança poder ser oferecida de novo.
- Mostre em linguagem simples o que mudou. Documentos já escritos só são revisados a pedido.

## Escrever de outro jeito

Quando o usuário critica ou quer diferente o **formato** de um documento (seções, tamanho, jeito de escrever as regras). Crítica ao conteúdo é definição, não standard.

1. Ajuste o documento em questão como ele pediu.
2. Se ele não disse, pergunte: "Quer assim só neste documento ou em todos os próximos?"
   - **Só neste:** nada mais muda.
   - **Em todos:** mude também o standard na pasta `standards/` do projeto, mostrando o trecho antes de gravar, e registre na tabela **Adaptar** do README dela. Documentos já escritos só são revisados a pedido.
3. O que o processo e o script usam (identificadores, campos do cabeçalho, [lista](../reference/standards.md#o-que-precisam-cobrir)) não sai sem avisar o que deixa de funcionar.

### Usar o padrão do usuário

Quando ele diz que tem o próprio modelo, no início ou depois:

1. **Arquivos soltos:** copie para a pasta `standards/`, no lugar do standard do mesmo documento, e registre na tabela Adaptar. **Repositório de standards:** grave o **endereço** na configuração, nunca o caminho de uma pasta do computador. Cópia local só serve se o remoto dela (`git -C <pasta> remote get-url origin`) for esse endereço; sem endereço ou sem acesso, diga o que falta e pergunte.
2. O padrão dele vale para os documentos que cobre; nos outros, continua o do BacklogCraft. A configuração diz qual vale para cada um.
3. Compare com a [lista](../reference/standards.md#o-que-precisam-cobrir) e avise só o que faltar e fizer diferença para o backlog.

Toda mudança que afeta texto já enviado segue a situação de cada item na ferramenta (processo de delivery, seção 7): o que ainda é pedido fica `sync: pending`; o resto, como diz a tabela. Avise quantos são.
