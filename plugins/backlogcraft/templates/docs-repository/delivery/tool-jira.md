# Ficha da ferramenta: Jira

**Última Atualização:** 02/01/2027  
**Situação:** modelo, copiado para o projeto na preparação. Primeira e, por enquanto, única ficha.

O que é próprio do Jira no [processo de delivery](process.md). Endereço, projeto, componentes e conexões de cada projeto ficam na configuração dele.

## Tipos e campos

| Do arquivo | No Jira |
|---|---|
| Épico | Tipo Epic |
| História | Tipo Story, filha do épico (campo Parent) |
| Título, com o prefixo do componente (padrão; por exemplo, `Mobile :: `). O projeto pode não usar. | Summary. O prefixo faz o componente aparecer também na Timeline, que só mostra chave e título. |
| Texto, sem o cabeçalho | Description |
| Componentes | Components |
| Dependências | Link "is blocked by" |
| Versão de entrega, quando o projeto usa (só na criação) | Fix version. A versão precisa existir no projeto: o script confere antes de criar qualquer item e recusa a que está Released ou Archived. `--versao` troca a de um envio. Publicar é marcar **Released** na tela Releases, feito pelo usuário. |
| `priority` (só na criação) | Priority. `priorityNames`, na configuração, traduz quando o Jira usa outros nomes. Se o Jira recusar o campo, o item é criado sem prioridade, com aviso. |
| `type: bug` (só na criação) | O tipo de `issueTypes.bug`, por exemplo Bug. Sem ele na configuração, vai como Story, com aviso. |
| Situação da história (lida; só muda pelo `mover`) | Status: a categoria do status (`new` = To Do, `indeterminate` = In Progress, `done` = Done) e o nome dele, a coluna do quadro |

## Acesso

Há dois meios de a IA chegar ao Jira. **O padrão é a API**, para consultar, trazer e enviar. O conector é a alternativa, quando o usuário escolhe.

| Meio | Como funciona | Consumo |
|---|---|---|
| **API**, pelo script | Token pessoal em variáveis de ambiente do usuário. O script lê e grava os arquivos. | Quase nada: o texto das histórias não passa pela IA. |
| **Conector** (MCP do Atlassian) | Autorização pelo navegador, na ferramenta de IA. | Alto: o texto inteiro passa pela IA, na ida e na volta. |

### Testar antes de pedir

Antes de dizer que falta conexão, ou de pedir que o usuário autorize o conector, rode o teste. Ele só lê, e mostra o nome das variáveis, nunca o valor:

```
node delivery/publish-jira.mjs acesso
node publish-jira.mjs acesso --site <empresa>.atlassian.net --project <CHAVE>   # antes de a configuração existir
```

| Resultado | O que significa | O que fazer |
|---|---|---|
| `ok` | A conta entra e vê o projeto. | Diga a conta e siga pela API. |
| `sem-variaveis` | As variáveis não existem. | Explique como criar (abaixo). Se o script mostrar outras de nome parecido, pergunte se é uma delas. |
| `recusado` | Token vencido, de outra conta ou com escopos limitados. | Pergunte qual é o caso: renovar o token ou criar um segundo par de variáveis. |
| `sem-projeto` | A conta entra, mas não vê o projeto. | Confira a chave do projeto. Estando certa, a conta precisa de acesso (quem administra o Jira libera) ou o projeto usa outra conta. |
| `sem-conexao` | O endereço não respondeu. | Confira o endereço. |

**Nunca troque para o conector em silêncio.** Se a API não funcionar, mostre as duas opções, recomende a API e siga a escolha do usuário.

### Criar o acesso

1. O token é da **conta** Atlassian, não do projeto: o mesmo serve para todos os Jiras que a conta acessa. Teste o que já existe antes de pedir outro.
2. O usuário cria o token em id.atlassian.com (Segurança, Tokens de API), **sem escopos**: token com escopos não funciona no endereço que o script usa.
3. Ele mesmo grava as duas variáveis, `JIRA_EMAIL` e `JIRA_API_TOKEN`, no computador dele. No Windows: Iniciar, "Editar as variáveis de ambiente para sua conta", Novo. No Mac ou Linux: no arquivo de perfil do terminal, abrindo depois uma sessão nova.
4. **Nunca peça o token na conversa**, nem o mostre ou grave em arquivo do projeto.

**Conta diferente da que já está configurada:** crie um segundo par, com o nome do projeto no fim (`JIRA_EMAIL_<PROJETO>` e `JIRA_API_TOKEN_<PROJETO>`), e grave os nomes em `credentials`, na configuração do script. **Nunca substitua as variáveis existentes:** outro projeto pode depender delas. Para testar o par novo antes: `acesso --credentials JIRA_EMAIL_<PROJETO>,JIRA_API_TOKEN_<PROJETO>`.

### Quando o usuário escolhe o conector

- **Na escolha**, explique uma vez que o texto inteiro passa pela IA e consome muito mais, e registre na configuração (seção Ferramenta).
- **Antes de um trabalho grande** (trazer ou enviar mais de 5 itens), lembre numa frase, com o número: "São 12 histórias. Pela API isso quase não consome; quer configurar agora ou sigo pelo conector?".
- **Em consulta pequena**, nenhum aviso.
- **Disse que não quer a API?** Registre "não lembrar da API" na configuração e não volte ao assunto.

## Trazer do Jira para os arquivos

1. `listar`: mostra os épicos, quantas histórias cada um tem, a situação delas e o que já está nos arquivos.
2. `importar <CHAVES> --simular`: mostra o que seria criado. A chave de um épico traz também as histórias dele; a de uma história traz também o épico.
3. `importar <CHAVES>`: cria os arquivos, baixa as imagens citadas no texto e dá ao épico novo a posição seguinte na ordem (`order`). A ordem das colunas do quadro é lida por `situacao` (sem IDs) e guardada em `board.json`. **Só lê o Jira** e nunca altera arquivo que já existe: pode ser repetido sem duplicar.

- Os **componentes** precisam estar na configuração antes, porque a sigla entra no identificador, que nunca muda. O comando avisa quais faltam.
- O importado entra como `status: in review`, `sync: ok` e `sources` vazio: está igual à ferramenta, mas ainda sem a definição que o sustenta.
- O comando avisa item por item o que merece conferência: texto que mudou na conversão, diferença só de formatação, dependência que não está nos arquivos.
- Ficam de fora, com o motivo: história sem épico e itens de outro tipo (bug, tarefa). Pergunte ao usuário o que fazer com eles.

## Envio

- **Padrão: pela API REST do Jira, por script**, que lê os arquivos, cria ou atualiza os itens, anexa as imagens, cria os vínculos e grava a chave, o `sync`, a data e a situação na volta. Antes do envio há a simulação (`--simular`).
- **Conferência antes de criar:** a simulação mostra o que vai e, com o motivo, o que fica de fora (processo de delivery, seção 7, "O que o envio confere"). Ela lê no Jira os componentes do projeto e a situação das histórias já enviadas.
- **Só alguns itens:** o ID do épico leva também as histórias dele. Com `--somente`, vão só os IDs citados: `publicar E01 E01-H01-M --somente`. Nunca mude o `status` de uma história para deixá-la fora de um envio.
- **`sent_hash`:** campo do cabeçalho preenchido pelo script no envio, na importação e no `trazer`. Não edite à mão.
- **Edição feita no Jira:** `situacao` lê o status e, pela data de alteração e pelo histórico do item, avisa se título, descrição ou componentes mudaram lá depois do último envio. `conferir` mostra os trechos, `trazer` leva a edição para o arquivo, e `publicar` não envia o item editado sem `--sobrescrever`. Como decidir: processo de delivery, seção 7.
- **Mover card:** `mover "Doing" E01-H01-M` muda a coluna das histórias citadas e atualiza o `tool_status` nos arquivos. É o único comando que muda o status, sempre a pedido; o envio nunca muda. O card sem responsável passa para quem roda o comando (o dono do token); o que já tem responsável continua com ele, a não ser com `--assumir`, usado só a pedido. O script só usa as passagens que o fluxo do Jira oferece: se a coluna não estiver entre elas, diz quais são.
- **Responsável:** `atribuir "Nome" E01-H01-M` muda o responsável das histórias citadas, sempre a pedido. No lugar do nome, `eu` é quem está rodando o script e `ninguém` deixa sem responsável. O nome pode ser parcial; se servir para mais de uma pessoa, o script para e mostra quais são. O responsável não fica nos arquivos: para consultar, `panorama`. História que está com outra pessoa: pergunte antes de trocar.
- **Comentar:** `comentar E01-H01-M texto.md` publica o texto do arquivo, em Markdown e sem imagem. O mesmo texto não é publicado duas vezes. O arquivo é temporário e fica fora do repositório.
- **Ler os comentários:** `comentarios E01-H01-M` mostra autor, data e texto dos comentários das histórias citadas, do mais antigo ao mais novo. Só lê: não escreve no Jira nem nos arquivos. Use-o, e não o conector, para trazer o comentário de alguém para a conversa.
- Mover, atribuir e comentar aceitam `--simular` e quase não consomem tokens: use-os, e não o conector, para mover, atribuir e comentar. Para só saber a coluna, `situacao` ou `panorama`.
- **Acompanhamento:** `panorama` mostra situação, responsável, estimativa, sprint e prioridade, lidos na hora, sem gravar nada. As concluídas aparecem como contagem por épico; `--tudo` as lista. Estimativa: "Story point estimate" ou "Story Points", o que estiver preenchido; `estimateField`, na configuração, decide quando os dois estiverem.
- **Conferência ao começar** (`novidades`), com o acompanhamento ligado: busca só o que mudou desde a última, lê no máximo 50 históricos em até 30 segundos e deixa o resto para a próxima. O texto dos comentários não é mostrado, só a quantidade. Pelo conector não há conferência ao começar: só a da história que vai ser alterada. O estado fica em `backlogcraft-novidades.json`, na pasta `.git`.
- **Projeto grande:** `situacao` sem IDs busca 100 itens por vez e só lê o histórico do que mudou desde a última leitura. O que já foi conferido fica em `backlogcraft-conferidos.json`, na pasta `.git`, só no computador de quem rodou.
- **Token pessoal** de quem envia (criado em id.atlassian.com), em variáveis de ambiente do usuário, para que o Jira registre quem enviou. A preparação pede ao usuário que crie o token; ele nunca vai para o repositório.
- Enviar pelo conector é escolha do usuário (seção Acesso). Qual conexão usar, quando houver mais de uma, fica na configuração do projeto.

### Script

Modelo: [publish-jira.mjs](publish-jira.mjs), copiado para a pasta de delivery na preparação. Tudo o que é do projeto (endereço, projeto, componentes e prefixos, versão, nome do campo da chave, captura pendente, largura das imagens) vem da seção "Configuração do script" do README da pasta de delivery ([modelo](README.md)).

Testado em 13/12/2026 contra o primeiro projeto, só conferindo: a mesma saída do script original, item por item.

## Cuidados

- **Nunca usar `<figcaption>` na descrição.** A descrição grava, mas o editor do Jira abre vazio e salvar apaga o texto. A legenda vai como parágrafo em itálico depois da imagem. Se um editor abrir vazio, clicar em Cancel, nunca em Save. Imagem e legenda ficam assim:

```html
<figure data-type="media-single" data-width="600" data-width-type="pixel">
  <div data-type="media" data-media-type="file" data-id="…" data-collection="…"></div>
</figure>
<p><em>Legenda da imagem</em></p>
```
- Citação de outro item no texto vira link para a issue, com a chave como texto; não cria vínculo. O único vínculo criado é o das dependências.
- Link relativo para outro arquivo do repositório (tela, mock, fluxo, entidade) vira link na ferramenta quando a configuração tem `repositoryUrl`. O link só abre depois que o arquivo está na `main` do repositório remoto, e para quem tem acesso a ele.
