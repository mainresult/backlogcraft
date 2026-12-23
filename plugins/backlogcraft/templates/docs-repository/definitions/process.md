# Processo da etapa de definição

**Última Atualização:** 23/12/2026  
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

### 3.1 Definição em andamento: na branch, não na verdade atual

O `main` guarda a **verdade atual**: só o que foi decidido e validado. Uma definição em andamento é uma **proposta**, e pode criar, alterar ou retirar qualquer artefato (entidade, regra, fluxo, tela, notificação, padrão). Por isso ela não é escrita no `main`.

- **(padrão)** **A proposta vive numa branch por assunto.** Nela vale tudo, nos mesmos arquivos de `definitions/`, como se já estivesse decidida: criar, alterar e retirar. Não há cópia nem pasta de rascunho; o que muda aparece na comparação da branch com o `main`. O mock em hipótese fica em `discovery/mocks/`, também na branch.
- **(padrão)** **O `main` só fica sabendo que ela existe:** um card no Backlog Pipeline (`roadmap/README.md`, seção 6.9) com a etapa, o que falta e o link para a branch. Sem o card, ninguém que esteja no `main` vê a proposta.
- **(padrão)** **Primeiro o card, depois a branch:** o card é criado no `main` (numa branch curta, juntada na hora, se o projeto não permite editar direto no `main`) antes de abrir a branch da proposta. Assim a IA não precisa voltar ao `main` no meio do trabalho, que é quando o card é esquecido.
- **(padrão)** **Valida, depois junta:** as dúvidas são resolvidas na branch, e o card acompanha a etapa. Com tudo validado, a branch entra no `main` **inteira**, e o card passa para **Ready**. Uma parte que precise andar sozinha vira outro assunto, com branch e card próprios.
- **(padrão)** **Duas propostas na mesma entidade:** cada uma na sua branch. A que entra primeiro muda o `main`; a outra traz o `main` para dentro de si e resolve as diferenças antes de entrar. A branch que fica muito tempo aberta recebe o `main` de tempos em tempos, para não ficar para trás.
- **(padrão)** **Mudança pequena dispensa o card:** quando a decisão é tomada na própria conversa e a branch é juntada no mesmo dia, não há card. Se ficar algo para validar depois, ou para outra pessoa decidir, a proposta ganha card.
- **(fixa)** **Na branch da proposta só muda a definição.** Os arquivos se dividem em três tipos:

  | Tipo | Arquivos | Onde se altera |
  |---|---|---|
  | **Definição** (o que a proposta muda) | `definitions/` (inclusive `product.md` e os Pontos em aberto de cada documento), `discovery/mocks/`, o registro em `archive/` de uma retirada | Na branch da proposta |
  | **Controle compartilhado** (agenda, pendências, estado) | `roadmap/` (roadmap, Backlog Pipeline e histórico), `delivery/` (mapa, épicos, histórias e o que o envio grava) e outros controles que o projeto acrescente | Só no `main`, direto ou em branch curta juntada no mesmo dia |
  | **Estrutura do projeto** | Configuração, standards, processos, scripts e versão do BacklogCraft | Em branch própria e curta, sem misturar com uma proposta |

  O ponto em aberto da proposta fica no documento, na branch, e a linha dele vai para a coluna Missing do card, no `main`. Se houver conflito num arquivo de controle ao trazer o `main` para a branch ou ao juntá-la, vale a versão do `main`.
- **(fixa)** **Épico e história só saem do `main`.** Uma proposta em branch não vira história, nem altera ou reenvia uma história existente. Se a proposta mexe em algo que já virou história, o card é **Change** e a história só muda depois que a branch entra no `main`.

## 4. Decisões

- **(fixa)** **A documentação acompanha as decisões.** Decisão que muda comportamento é registrada na mesma tarefa, em todos os documentos afetados (entidade, fluxo, telas, notificações), sem esperar pedido.
- **(fixa)** **Gravada a cada rodada da conversa, antes da próxima pergunta.** A pergunta e a sugestão são escritas no arquivo antes de irem para a resposta. A conversa pode parar a qualquer momento, e só continua o que está nos arquivos:

  | O quê | Onde |
  |---|---|
  | Decidido | Na definição, mesmo incompleta |
  | Sugestão sem resposta e o que a IA supôs | Em Pontos em aberto, com a própria sugestão (inclusive a de criar ou dividir uma definição) |
  | Fica para depois | No roadmap |
  | O que falta no item | Na coluna Missing do Backlog Pipeline |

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

- **(fixa)** Cada documento tem uma seção para o que está em aberto: o que falta decidir, validar ou resolver (dúvidas, inconsistências entre fontes, itens a validar). Ela se chama **Pontos em aberto** (projetos que já usam outro nome, como "Pendências", mantêm). Cada item tem também uma linha no roadmap ou, se pertence a um item do Backlog Pipeline, aparece na coluna Missing dele ([processo do roadmap](../roadmap/README.md)).
- **(fixa)** O que surge durante uma definição e fica para depois vai para o roadmap na mesma tarefa, com prioridade, sem esperar pedido.

## 8. Retirada

- **(padrão)** Funcionalidade retirada sai das definições e ganha registro em `archive/` (o que era, por que saiu, como funcionava, como refazer). A definição afetada aponta para o registro.
- **(padrão)** No protótipo, prefira esconder a apagar, para poder voltar atrás.

## 9. Última Atualização

- **(fixa)** Todo documento tem **Última Atualização**, que muda a cada alteração de conteúdo. Alterar só links não muda a data.
