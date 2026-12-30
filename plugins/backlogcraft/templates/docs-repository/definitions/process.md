# Processo da etapa de definição

**Última Atualização:** 30/12/2026  
**Situação:** modelo do BacklogCraft. Na preparação, é copiado para o projeto, que passa a usar a sua cópia.

Como o produto é definido: entidades, fluxos, telas, notificações e padrões de interface, ligados entre si. Vale a mesma ordem de precedência do [processo de delivery](../delivery/process.md), seção 1: orientação do usuário na conversa (só para aquela vez), configuração do projeto e, por último, os padrões daqui. Regras **(fixa)** mantêm a definição coerente; regras **(padrão)** valem na falta de outra definição.

**A definição é a dona da verdade:** nada vai para delivery nem para desenvolvimento sem ela ([processo de delivery](../delivery/process.md), seção 0).

Como escrever cada documento está nos standards da equipe (entidade, fluxo, tela, notificação, regras de negócio, ligação entre artefatos). Este documento diz como a etapa funciona.

## 1. Camadas

| Documento | Guarda | Não guarda |
|---|---|---|
| **Base do produto** (`product.md`) | O que o produto é, para quem, como é usado ou contratado e as decisões que mudam mais de um assunto. | Regra numerada (fica na entidade ou nas regras de negócio) e o que é de um assunto só. |
| **Entidade** | O conceito e as suas regras permanentes (`RE`). | Sequência de passos, composição de tela. |
| **Fluxo** | A jornada: etapas, quem faz o quê, telas usadas, decisões do fluxo. | Regras do conceito (cita a entidade). |
| **Tela** | Finalidade, composição e comportamento de uma tela. | O que vale para várias telas (vai para os padrões). |
| **Notificação** | O evento, para quem e o conteúdo em cada canal (e-mail, aparelho, SMS). | A regra que a dispara (cita a entidade); preferências de notificação (regras de entidade). |
| **Padrões de interface** | Comportamentos reutilizáveis, que valem para mais de uma tela. | Direção visual (fica em `design/`). |

- **(fixa)** Cada coisa num lugar só. Outros documentos citam, não repetem.
- **(padrão)** Organização das pastas e nomes: [guia das definições](README.md) (tipo primeiro, entidades sem divisão, áreas em subpasta com sufixo, nome único).

## 2. Precedência

- **(fixa)** As definições valem mais que o discovery (briefing, PRD, entrevistas), que o design (marca, design system, imagens), que os mocks (inclusive os aprovados, em `screens/mocks/`) e que o texto dos épicos e das histórias.
- **(padrão)** Entre as definições: entidade e fluxo valem mais que tela; havendo divergência, ela vira ponto em aberto e é resolvida com o usuário.

## 3. Ordem de trabalho

- O trabalho é por **assunto** (um conjunto de funcionalidades que se define junto), num ciclo livre: discovery, definição, delivery e desenvolvimento, com volta. Assuntos diferentes podem estar em etapas diferentes ao mesmo tempo.
- **O discovery é a conversa que constrói a definição**, com ou sem material de origem. Não é uma etapa a cumprir: o usuário pode ditar a definição direto.
- **(padrão)** **Primeiro o que vem antes:** um assunto que depende de outro ainda não definido (quem usa, o que precisa existir) faz esse outro subir na fila. O usuário pode escolher outra ordem; o que falta fica registrado e segura só as histórias que dependem dele.
- **(padrão)** **Produto novo** começa por duas perguntas: para quem é, e como será usado ou contratado. "Ainda não sei" é resposta, e fica nos Pontos em aberto de `product.md`.
- **(padrão)** Do conceito para a tela: entender o assunto no discovery, quando houver, definir as entidades e as regras, desenhar o fluxo, detalhar as telas e as notificações.
- **(padrão)** **Conceito citado e sem definição:** ao definir um assunto, a IA vê que conceitos ele cita (dono, participante, quem usa o produto) e ainda não têm entidade, e propõe os que faltam, a começar por quem está "a definir" na tabela **Quem usa** de `product.md`. Nem tudo vira entidade: o usuário decide, e o motivo fica na tabela.
- **(padrão)** Validar com protótipo ou mock antes de considerar uma tela validada, quando o projeto tiver protótipo.
- O usuário pode seguir outra ordem (por exemplo, começar pela tela e extrair as regras depois). A IA acompanha e mantém as camadas no lugar certo.

### 3.1 Como o trabalho anda nas branches

O `main` guarda a **verdade atual**: só o que foi decidido e validado. O que está em andamento vive numa branch, com tudo o que é dele: a definição, as histórias e o **item do pipeline** (`roadmap/pipeline/<item>.md`), que acompanha o trabalho do começo ao fim. Um script lê o `main` e todas as branches e mostra o quadro completo a qualquer pessoa, em qualquer branch.

Por que assim: quem trabalha não precisa voltar ao `main` para atualizar o controle; duas equipes mexem em arquivos diferentes, e o git junta sem conflito; e ninguém depende de lembrar para saber o que os outros estão fazendo. **O que você vê na pasta é só a sua branch.** O quadro completo vem do script.

**O caminho de um item**

- **(padrão)** **Uma branch só por assunto, da definição às histórias.** A etapa é gravada na branch, seja qual for: nenhuma precisa ser gravada no `main`.

  | Momento | Onde | Etapa do item | O que muda |
  |---|---|---|---|
  | 1. Começa a definição | Branch do assunto | Define | Cria o arquivo do item e os documentos de `definitions/` |
  | 2. Tudo escrito, falta validar | Branch do assunto | Refine | Definição, mocks, item |
  | 3. Validado pelo usuário e **conferido** (`roadmap/README.md`, seção 6.5) | Branch do assunto | Ready | Item |
  | 4. Histórias escritas ou alteradas | Branch do assunto | In Backlog | Histórias, épico e item |
  | 5. Histórias validadas | Branch do assunto | Closed | Item, com a data e as histórias que gerou |
  | 6. Junção | `main` | Closed | Definição, histórias e item entram juntos |
  | 7. Envio à ferramenta | `main` atualizado | Closed | Só os campos que o envio grava no cabeçalho das histórias |

- **(padrão)** **A definição pode entrar antes das histórias:** a branch é juntada no momento 3, e as histórias são escritas depois, em outra branch aberta do `main`. Compensa quando o assunto é grande, quando outra equipe precisa da definição ou quando as histórias vão demorar. A IA pode sugerir; a escolha é do usuário.
- **Na branch vale tudo, nos próprios arquivos**, como se já estivesse decidido: criar, alterar e retirar. Não há cópia nem pasta de rascunho; o que muda aparece na comparação com o `main`.
- **Item que volta:** se, ao escrever a história, aparecer algo que falta, a etapa volta para Define ou Refine, e a história espera.
- **Item sem mudança de definição** (em geral, **Fix**) começa no momento 4: a definição já está no `main`.
- **Mudança pequena**, decidida na conversa e juntada no mesmo dia, dispensa o item, mas não a branch.
- **Proposta descartada:** a branch é apagada. O que valer a pena guardar vai para `archive/`, no `main`.
- **(fixa)** Configuração, standards, processos e scripts mudam em branch própria, sem misturar com um assunto do produto.

**Escrever a história e enviar a história são regras diferentes**

- **(fixa)** **Para escrever ou alterar** uma história ou um épico, a definição precisa estar **aceita**: validada pelo usuário e conferida (item em Ready). Ela pode estar no `main` ou na mesma branch em que a história é escrita, **nunca só em outra branch**: a história ficaria separada da sua fonte. História não é escrita direto no `main`: é escrita numa branch e depois juntada.
- **(fixa)** **Para enviar à ferramenta**, a definição e as histórias precisam estar no `main`, com a junção feita e enviada ao repositório remoto (push). Vale para item novo e para alteração. Na ferramenta, a história aponta para a definição no `main`: enviada antes, quem desenvolve encontra a regra antiga, ou nada. E a chave que o envio grava ficaria só na branch, e o próximo envio criaria o item de novo. O script de envio recusa o que não cumpre isso ([processo de delivery](../delivery/process.md), seção 7).
- **Definição no `main` não quer dizer que já está no app.** São três informações, em três lugares: o que foi **decidido** está na definição, no `main`; o que está **sendo decidido**, nas branches, lidas pelo script; o que já foi **construído**, na situação das histórias na ferramenta (`tool_status`).

**Definição que muda uma história que já existe:** o item é **Change**, e cada história segue a tabela da seção 7 do processo de delivery. A situação pode mudar enquanto a branch está aberta (uma história em To Do pode ser iniciada nesse meio-tempo): consulte-a antes de alterar a história e **de novo antes de juntar e de enviar**. Se a definição entrou sozinha no `main`, as histórias que citam o que mudou (`node delivery/backlog.mjs cita <documento ou regra>`) são tratadas logo em seguida.

**O script**

- **(fixa)** `node delivery/backlog.mjs branches` roda: ao começar ou retomar o trabalho; antes de abrir uma branch ou de definir um assunto (alguém já está nele?); antes de juntar ao `main`; e quando o usuário pede. Só lê: não troca de branch nem altera arquivo.
- **(fixa)** Os avisos são resolvidos com o usuário **antes de seguir**. Cada um diz o que fazer. Os que o git não dá, porque junta sem conflito:

  | Aviso | O que fazer |
  |---|---|
  | O mesmo item ou documento em duas branches | Dizer quem está mexendo e em quê, e combinar quem junta primeiro. Antes de juntar a segunda, trazer o `main` e **reler o documento inteiro**: duas regras que se contradizem podem ser juntadas sem conflito |
  | Número repetido de épico, história ou regra | Quem ainda não juntou troca o seu, antes da junção. Para não acontecer, o número novo vem de `node delivery/backlog.mjs proximo-id`, que conta também as outras branches |

- **(padrão)** Dois nomes diferentes para o mesmo assunto o script não reconhece: mostra os dois, e quem percebe é a IA ou o usuário.
- **(padrão)** Branch que só existe neste computador ninguém mais vê: a IA avisa e a envia só com o sim do usuário.

**Juntar ao `main`**

1. Rodar o script e resolver os avisos.
2. Trazer o `main` para a branch. Se ele mudou uma definição do assunto enquanto a branch estava aberta, reler essa definição **e as histórias** escritas a partir dela.
3. Refazer a conferência antes do Ready, se algum documento mudou depois dela.
4. A branch altera história já enviada (com chave)? Consultar a situação **na ferramenta**, agora: `node delivery/publish-jira.mjs situacao <ID>`. O `tool_status` do arquivo é só a última cópia e pode estar velho. História já iniciada ou concluída: perguntar ao usuário antes de juntar (tabela da seção 7 do processo de delivery).
5. Juntar a branch **inteira**, com o pedido do usuário. Uma parte que precise andar sozinha vira outro assunto, com branch e item próprios.

**Um arquivo por registro.** (fixa) O que várias pessoas alteram ao mesmo tempo nunca é uma lista num arquivo só. Cada registro tem o seu arquivo, e a lista é montada na hora: `node delivery/backlog.mjs` com `pipeline`, `roadmap`, `mapa` (épicos), `assuntos` (definições por fluxo) ou `registros` (retirados e mocks). A lista montada não é gravada no repositório: gravada, voltaria a dar conflito.

## 4. Decisões

- **(fixa)** **A documentação acompanha as decisões.** Decisão que muda comportamento é registrada na mesma tarefa, em todos os documentos afetados (entidade, fluxo, telas, notificações), sem esperar pedido.
- **(fixa)** **Gravada a cada rodada da conversa, antes da próxima pergunta.** A pergunta e a sugestão são escritas no arquivo antes de irem para a resposta. A conversa pode parar a qualquer momento, e só continua o que está nos arquivos:

  | O quê | Onde |
  |---|---|
  | Decidido | Na definição, mesmo incompleta |
  | Sugestão sem resposta e o que a IA supôs | Em Pontos em aberto, com a própria sugestão (inclusive a de criar ou dividir uma definição) |
  | Fica para depois | No roadmap |
  | O que falta no item | Em **Missing**, no arquivo do item do pipeline |

- **(fixa)** **Decisão que muda a base** (por exemplo, o produto passa a atender várias empresas) vai para `product.md`. A IA diz o que ela muda e revê o que já foi escrito, antes de seguir.
- **(fixa)** **Decisão tomada depois volta primeiro à definição.** O que for decidido no delivery ou no desenvolvimento (resposta a uma dúvida, pedido de quem implementa, regra ditada para uma história) é escrito na definição antes de mudar a história.
- **(fixa)** **Definição validada vale daqui em diante.** Não se registra de onde cada regra veio (o histórico fica no git). Mudança depois é uma nova decisão, não a correção de uma origem. A IA não revalida por conta própria o que já foi validado: só a pedido do usuário ou quando algo novo apontar divergência.
- **(fixa)** **Lacuna vira pergunta, nunca regra inventada.** A IA registra a dúvida como ponto em aberto e pergunta ao usuário.
- **(padrão)** Decisões de produto que valem para qualquer funcionalidade (por exemplo, "não impomos o processo do cliente") ficam em `product.md`, para não serem esquecidas a cada funcionalidade nova. Quando a decisão é uma regra que as histórias precisam cumprir (por exemplo, quem pode excluir), ela é escrita como regra numerada, no lugar da seção 5, e `product.md` aponta para ela. Projeto que já as guarda no guia do repositório mantém.
- **(padrão)** Texto revisto que muda um entendimento anterior leva a marca *Revisto em dd/mm/aaaa*.

## 5. Regras e citações

**(fixa)** Cada tipo de regra tem **um lugar só** e um prefixo próprio. Os prefixos seguem o idioma do projeto, sem misturar:

| Tipo | Português | Inglês | Onde mora | Citação |
|---|---|---|---|---|
| Regra permanente de um conceito | RE | ER | Na entidade | `Pedido.RE003` |
| Regra de negócio que não é de uma entidade só: política, condição de processo, regra que envolve vários conceitos | RN | BR | No documento de regras de negócio do produto (`definitions/business-rules.md`), único, criado quando surgir a primeira | `RN003` |
| Regra que só existe na interface: mostrar ou esconder campos, habilitar ações, valor inicial, condições entre campos | RT | SR | Na tela, seção Regras da tela | `Nova-Reserva.RT02` |

- **(fixa)** **Onde colocar, nesta ordem:** (1) a regra descreve um conceito e continua valendo sem a interface? Entidade. (2) Continua valendo sem a interface, mas é política ou processo, ou envolve vários conceitos sem pertencer a um? Regras de negócio. (3) Só existe na interface? Tela; se se repete em várias telas, padrões de interface. Na dúvida, a entidade, que é o lugar padrão: regra de negócio não é criada sem necessidade.
- **(fixa)** **O fluxo não tem regras próprias.** Descreve a sequência e as decisões, e cita as regras no passo em que valem.
- **(fixa)** Regra de tela que tem regra de negócio por trás cita a regra (por exemplo, `Cadastro-Cliente.RT02` cita `Cliente.RE004`).
- **(fixa)** Número fixo, nunca renumerado nem reaproveitado; regra retirada fica como "Retirada". A regra nunca muda de lugar: se precisar, a antiga é retirada e uma nova é criada no lugar certo.
- **(fixa)** Ao mudar ou retirar uma regra, revisar os documentos que a citam (busca pelo identificador) e as histórias, conforme a situação delas na ferramenta ([processo de delivery](../delivery/process.md), seção 7).
- **(padrão)** Projetos que já usam outros prefixos ou guardam regras em outros lugares (por exemplo, regras de fluxo com `RN`) mantêm o que usam e registram na configuração.

## 6. Links entre definições

- **(fixa)** Entidades, fluxos, telas e notificações se ligam conforme o standard de ligação da equipe: link na primeira citação e regra citada pelo identificador. Não há seções de índice de volta: quem cita um documento ou uma regra é consultado com `node delivery/backlog.mjs cita <documento ou regra>`.
- **(fixa)** A IA mantém os links na mesma tarefa em que altera um documento e confere antes de concluir.

## 7. Pontos em aberto e roadmap

- **(fixa)** Cada documento tem uma seção para o que está em aberto: o que falta decidir, validar ou resolver (dúvidas, inconsistências entre fontes, itens a validar). Ela se chama **Pontos em aberto** (projetos que já usam outro nome, como "Pendências", mantêm). Cada item tem também uma pendência no roadmap ou, se pertence a um item do Backlog Pipeline, aparece no Missing dele ([processo do roadmap](../roadmap/README.md)).
- **(fixa)** O que surge durante uma definição e fica para depois vai para o roadmap na mesma tarefa, com prioridade, sem esperar pedido.

## 8. Retirada

- **(padrão)** Funcionalidade retirada sai das definições e ganha registro em `archive/` (o que era, por que saiu, como funcionava, como refazer). A definição afetada aponta para o registro.
- **(padrão)** No protótipo, prefira esconder a apagar, para poder voltar atrás.

## 9. Datas

- **(fixa)** As definições **não têm** "Última Atualização" no topo. O git guarda quem mudou, o quê e quando (`git log -1 <arquivo>`), e a data escrita à mão dá conflito toda vez que duas branches mexem no mesmo documento.
