# Modelo de configuração do projeto

**Última Atualização:** 02/01/2027  
**Situação:** rascunho. Lista das perguntas da preparação; como conduzir: [guia da preparação](../guides/setup.md).

Na preparação, a IA examina o projeto, **propõe** uma resposta para cada item e confirma com o responsável antes de gravar. O resultado fica no `README.md` da pasta de delivery do projeto. Os dados que o script de envio usa (endereço, projeto, componentes, prefixos) ficam no bloco "Configuração do script" do [README de delivery](../templates/docs-repository/delivery/README.md).

**Em etapas:** nem tudo é perguntado na preparação. Cada pergunta é feita quando a resposta passa a ser necessária ([quando perguntar](../guides/setup.md#2-propor-e-confirmar)), e o que ficou para depois vai para a tabela **A definir** da configuração.

Item sem resposta segue o padrão do [processo](../templates/docs-repository/delivery/process.md). A IA mostra o padrão como proposta e grava o que o usuário confirmar ou mudar.

## O que o usuário pode escolher

É a lista que "mostre as configurações" apresenta ([como](../guides/adjust.md#ver-as-configurações)). Opção nova entra aqui e no README da skill.

| Configuração | Padrão | Outras opções | Onde fica gravada |
|---|---|---|---|
| Acesso à ferramenta de gestão | Pela API | Conector | delivery, seção Ferramenta |
| Acompanhamento depois do envio | Até o envio | Acompanhar | delivery, seção Ferramenta |
| Ritmo do detalhamento | Um épico por vez, com validação | Outro | delivery |
| Divisão das histórias | Uma por componente | Outra | delivery |
| História sem captura de tela | Vai, com o pedido visível | Não vai | `pendingCapture` |
| Correção de escrita feita na ferramenta | Perguntar | Trazer sem perguntar | delivery |
| Correção de defeito | História | Bug | `issueTypes.bug` |
| Versão de entrega das histórias novas | Nenhuma | A que o usuário disser | `fixVersion` |
| Homologação | Não há: Done vem depois do teste de QA | Há, aprovada por quem o usuário disser | delivery, seção Releases e ambientes |
| Modelo de escrita | O do BacklogCraft | Adaptado, ou o da equipe | delivery, seção Standards |

## Ferramenta de gestão

- Qual ferramenta de gestão de tarefas (por exemplo, Jira), qual endereço e qual projeto. Perguntar sempre, mesmo que o projeto sugira uma, **antes do primeiro envio**.
- Existe ficha da ferramenta no BacklogCraft? Se não, a IA examina a instância real e propõe a ficha, para o responsável validar.
- Como épico e história se encaixam nos tipos de item dela.
- Acesso para consultar, trazer e enviar: pela API, por script com credencial pessoal (padrão), pelo conector ou manual. **Testar o que já existe antes de perguntar** ([ficha](../templates/docs-repository/delivery/tool-jira.md#acesso)).
- Nomes das variáveis de acesso, quando o projeto usa outra conta; conector a usar, quando houver mais de um.

## Componentes

- **Sempre perguntar, antes do mapa de épicos:** quais são os componentes (partes do produto construídas separadamente: app de celular, site, painel interno, ou nenhuma), se fazem as mesmas coisas, o nome de cada um na ferramenta e a sigla no identificador (ex.: `M` App Mobile, `W` App WEB, `A` Admin).
- Forma de dividir: uma história por componente (padrão) ou outra.
- Componente para trabalho sem tela (API, integrações), se o projeto precisar.
- Prefixo do título por componente (padrão) ou sem prefixo.

## Identificadores e formatos

- Formato de épico e história (ex.: `E05`, `E05-H03-M`).
- Dígitos das regras: três (padrão) ou dois, se o projeto começou assim.
- Campos do cabeçalho em uso e mapeamento de ida e volta com a ferramenta.

## Standards e estrutura

- Standards: os do BacklogCraft, copiados para `standards/`. **Não perguntar**: o usuário muda quando quiser ([como conduzir](../guides/setup.md#standards)).
- Nome do produto, nome e lugar da pasta da documentação ([como conduzir](../guides/setup.md#nome-e-lugar)).
- Estrutura do repositório de documentação: [modelo](docs-structure.md) (padrão) ou a que a equipe já usa.

## Fontes

- Pastas da definição do produto (entidades, fluxos, telas) e precedência entre elas (ex.: entidades e fluxos acima do PRD).
- **Recursos referenciáveis:** protótipo publicado, design, outros; o que mostram, endereço base e acesso necessário. Só entra o que está em repositório ou ambiente compartilhado.
- Capturas: de onde (protótipo, design, nenhuma), como capturar e onde salvar.
- Tipos de fonte e seção da história em que cada um é citado, se diferente do padrão (entidade, fluxo, tela).

## Pessoas e regras de envio

- Quem valida as definições e as histórias.
- Regras de branch, commit e envio ao repositório remoto.
- Ritmo do detalhamento: um épico por vez com validação (padrão) ou outro.
- Definition of Ready: a padrão (regras validadas, telas definidas, mock ou protótipo validado quando houver, notificações definidas, nenhum ponto em aberto bloqueante, dependências identificadas, conferência feita) ou ajustada.

## Onde a IA trabalha

- Em que pasta as sessões de IA são abertas (o repositório de documentação ou uma pasta acima, com vários repositórios). A skill é copiada para `.claude/skills/backlogcraft/` dessa pasta.
- Se o guia para IAs (`AGENTS.md`) já existe, para acrescentar a regra central em vez de criar outro.

## Repositórios do projeto

- Quais são os outros repositórios do projeto (código, protótipo, outros) e onde ficam.
- Para cada um: o usuário consente em gravar a regra central no guia para IAs dele? Tem permissão para alterá-lo? Situação gravada na tabela: gravada, só local ou recusada, com a data ([preparação](../guides/setup.md#outros-repositórios)).
