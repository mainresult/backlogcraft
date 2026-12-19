# Standard para Escrita de Regras de Negócio

**Owner:** Product Management<br>**Language:** pt\-BR<br>**Última Atualização:** 13/12/2026

# Objetivo

Este documento estabelece o padrão para definição, identificação e escrita de **Regras de Negócio**, garantindo que as regras representem de forma clara, objetiva e consistente as condições, restrições, políticas e comportamentos que governam o funcionamento do negócio e das funcionalidades do sistema\.

O standard tem como principal objetivo estabelecer uma separação clara entre:

- **Requisito Funcional** — o que o sistema deve permitir fazer;
- **Regra de Negócio** — quais condições, restrições, critérios ou comportamentos devem ser respeitados;
- **Fluxo** — como uma funcionalidade é executada;
- **Interface/UI/UX** — como uma funcionalidade é apresentada ou utilizada\.

Essa separação deve ser preservada em toda a documentação funcional do produto\.

# Princípio Fundamental

> **Uma Regra de Negócio deve responder à pergunta: "Qual condição, restrição, política ou comportamento do negócio deve ser respeitado?"**

Uma informação deve ser classificada como **Regra de Negócio** quando representar algo que:

- deve ser respeitado pelo sistema;
- restringe uma operação;
- determina quando uma operação pode ou não ocorrer;
- estabelece uma condição para uma funcionalidade;
- define um limite;
- determina um cálculo ou critério;
- estabelece uma política do negócio;
- define um comportamento decorrente de uma condição;
- determina uma relação ou consistência necessária entre informações\.

# Definição de Regra de Negócio

Uma **Regra de Negócio** representa uma condição, restrição, política, critério ou comportamento que expressa uma necessidade ou decisão do negócio e que deve ser respeitada pelas funcionalidades do sistema\.

A Regra de Negócio não representa uma funcionalidade independente\.

Ela define **como uma funcionalidade deve se comportar diante das condições estabelecidas pelo negócio**\.

Exemplos:

- Um Contrato não pode possuir período de vigência sobreposto a outro Contrato da mesma Empresa Contratante\.
- O número de licenças contratadas não pode ser inferior à quantidade de colaboradores cadastrados\.
- Uma Empresa Contratante sem Contrato vigente não pode acessar a plataforma\.
- A Data de término de um Contrato deve ser posterior à Data de início\.

# Onde cada regra mora

Cada tipo de regra tem **um lugar só** e um prefixo próprio\. Os prefixos seguem o idioma do projeto, sem misturar\.

| Tipo | Português | Inglês | Onde mora | Citação |
|---|---|---|---|---|
| Regra permanente de um conceito | RE | ER | Definição Funcional da Entidade | `Contrato.RE003` |
| Regra de negócio que não é de uma entidade só: política, condição de processo, regra que envolve vários conceitos | RN | BR | Documento de Regras de Negócio do produto, único, criado quando surgir a primeira regra desse tipo | `RN003` |
| Regra que só existe na interface: mostrar ou esconder campos, habilitar ações, valor inicial, condições entre campos | RT | SR | Definição Funcional da Tela, seção Regras da tela | `Cadastro-Contrato.RT02` |
| Regra reproduzida numa História de Usuário | RU | UR | Na própria História, com a origem entre parênteses | `RU01` |

Onde colocar, nesta ordem:

1. A regra descreve um conceito e continua valendo sem a interface? **Entidade \(RE\)**\.
2. Continua valendo sem a interface, mas é política ou processo, ou envolve vários conceitos sem pertencer a um deles? **Regras de Negócio \(RN\)**\.
3. Só existe na interface? **Tela \(RT\)**; se o comportamento se repete em várias telas, vai para os padrões de interface do projeto\.

Na dúvida, a entidade, que é o lugar padrão: o documento de Regras de Negócio não é criado sem necessidade\. O fluxo não tem regras próprias: descreve a sequência e cita as regras no passo em que valem\. A regra nunca muda de lugar; se precisar, a antiga é retirada e uma nova é criada no lugar certo, para que o identificador já citado continue válido\.

Projetos que já usam outros prefixos ou guardam regras em outros lugares mantêm o que usam e registram na sua configuração\.

# O que deve estar em uma Regra de Negócio

Uma Regra de Negócio deve conter:

- **Identificação** da regra;
- **Descrição objetiva da regra**;
- quando necessário, **condição ou contexto suficiente para compreender sua aplicação**\.

A regra deve ser escrita de maneira independente da interface utilizada pelo sistema\.

## Estrutura

**RN001** — A quantidade de licenças de um Contrato não pode ser inferior à quantidade de colaboradores cadastrados da Empresa Contratante\.

A regra define uma restrição do negócio que envolve mais de um conceito \(Contrato e colaboradores\):

> **Não permitir menos licenças que colaboradores\.**

Ela não define como essa restrição será apresentada ao usuário\.

# O que NÃO deve estar em uma Regra de Negócio

Não incluir em uma RN:

- botões;
- telas;
- modais;
- componentes visuais;
- posicionamento de elementos;
- sequência de navegação;
- instruções de interação;
- detalhes técnicos;
- APIs;
- endpoints;
- tabelas de banco de dados;
- classes;
- frameworks;
- tecnologias específicas;
- implementação da validação\.

Essas informações pertencem aos respectivos artefatos funcionais ou técnicos\.

# Regra de Negócio não é Requisito Funcional

A principal distinção é:

> **RF define uma capacidade\. RN define a regra que governa essa capacidade\.**

### Exemplo

**RF01 — Cadastrar Contrato**

> O sistema deve permitir cadastrar um Contrato para uma Empresa Contratante\.

**RN001**

> Não é permitido cadastrar um Contrato cuja Data de início esteja dentro do período de vigência de outro Contrato da mesma Empresa Contratante\.

O RF responde:

> **O que o sistema permite fazer?**

A RN responde:

> **Sob quais condições isso pode ou não acontecer?**

# Regra de Negócio não é Fluxo

Uma Regra de Negócio não deve descrever a sequência de ações executadas pelo usuário\.

### Regra de Negócio

> Um Contrato vigente pode ser encerrado antecipadamente mediante alteração de sua Data de término para a data atual ou para uma data anterior\.

### Fluxo

> Usuário acessa o Contrato → seleciona Editar → altera a Data de término → confirma a alteração\.

A primeira informação é uma **regra do negócio**\.

A segunda descreve **como a funcionalidade é executada**\.

# Regra de Negócio não é Interface

A Regra de Negócio não deve definir como o sistema apresenta ou comunica a regra ao usuário\.

### Regra de Negócio

> Usuários vinculados a uma Empresa Contratante sem Contrato vigente não podem acessar a plataforma\.

### Interface

> O sistema deve apresentar a mensagem "Empresa sem contrato vigente" na tela de login\.

A primeira informação define **o comportamento exigido pelo negócio**\.

A segunda define **a apresentação da informação ao usuário**\.

# Tipos de Regras de Negócio

As Regras de Negócio podem representar diferentes tipos de decisões ou restrições\.

## Regras de Obrigatoriedade

Determinam informações ou condições que devem existir\.

Exemplo:

> **RN001** — Todo Contrato deve possuir uma Data de início\.

## Regras de Restrição

Determinam algo que não pode ocorrer\.

Exemplo:

> **RN002** — Não é permitido cadastrar um novo Contrato com período de vigência sobreposto a outro Contrato da mesma Empresa Contratante\.

## Regras de Condição

Determinam o comportamento quando uma determinada condição é satisfeita\.

Exemplo:

> **RN003** — Quando uma Empresa Contratante não possuir Contrato vigente, seu acesso à plataforma deve permanecer bloqueado\.

## Regras de Limite

Determinam limites quantitativos ou qualitativos\.

Exemplo:

> **RN004** — O número de colaboradores cadastrados não pode ser superior ao número de licenças contratadas\.

## Regras de Consistência

Determinam relações que devem ser preservadas entre informações\.

Exemplo:

> **RN005** — A Data de término deve ser posterior à Data de início do Contrato\.

## Regras de Cálculo

Determinam como determinado valor deve ser obtido\.

Exemplo:

> **RN006** — O valor total da contratação deve corresponder à soma dos valores dos itens contratados\.

## Regras de Classificação

Determinam como uma informação deve ser classificada\.

Exemplo:

> **RN007** — Uma Empresa Contratante sem Contrato vigente deve ser considerada sem contratação ativa\.

# Permanência da Regra

Uma Regra de Negócio deve representar uma decisão ou característica do negócio, e não uma decisão momentânea de implementação\.

A regra deve permanecer válida independentemente de:

- tela utilizada;
- tecnologia utilizada;
- arquitetura do sistema;
- banco de dados;
- API;
- framework;
- alteração do fluxo de interação\.

Se a regra continuar sendo necessária para compreender o negócio mesmo que todas as funcionalidades do sistema sejam removidas, ela deve permanecer documentada como Regra de Negócio\.

# Regra de Negócio versus Validação

Uma validação implementada pelo sistema pode ser consequência de uma Regra de Negócio\.

O fato de o sistema precisar validar uma informação **não transforma a validação em Requisito Funcional**\.

### Exemplo

**RF — Cadastrar Contrato**

> O sistema deve permitir cadastrar um Contrato\.

**RN**

> O número de licenças contratadas não pode ser inferior à quantidade atual de colaboradores cadastrados\.

A validação realizada pelo sistema é apenas a forma de garantir o cumprimento da regra\.

A regra pertence ao negócio\.

# Regra de Não Duplicação

Uma mesma regra não deve ser documentada repetidamente em diferentes requisitos, histórias ou entidades quando sua origem conceitual for a mesma\.

Quando uma regra pertence claramente a uma entidade de negócio, ela deve ser mantida na **Definição Funcional da Entidade**\.

Quando uma regra é específica de uma funcionalidade e não representa uma característica permanente da entidade, ela deve ser documentada na **História de Usuário** ou especificação funcional correspondente\.

# Regra Permanente da Entidade

Uma regra deve fazer parte da Definição Funcional da Entidade quando continuar sendo verdadeira independentemente das funcionalidades existentes no sistema\.

### Exemplo

> Um Contrato deve possuir uma Data de início e uma Data de término\.

Essa regra caracteriza o próprio conceito de Contrato\.

Portanto, pertence à definição da entidade\.

# Regra Específica de Funcionalidade

Uma regra que existe só para orientar uma funcionalidade não fica apenas na História de Usuário: a História é a foto de um momento, e a regra precisa continuar escrita na definição do produto\.

- Se é uma condição do negócio para aquela funcionalidade, vai para o documento de **Regras de Negócio \(RN\)**\.
- Se só existe na interface, vai para a **Tela \(RT\)**\.
- A História reproduz a regra como **RU**, com a origem entre parênteses\.

### Exemplo

> Ao editar um Contrato, o usuário não poderá alterar a Data de término para uma data anterior à Data de início\.

Se a relação entre as datas é uma característica permanente do Contrato, a regra é da entidade \(`Contrato.RE003`\) e vale para o cadastro e para a edição\. A mensagem mostrada ao salvar é comportamento da tela \(RT\)\.

# Regras de Negócio e Entidades

As Regras de Negócio da entidade devem representar características permanentes do conceito de negócio\.

Uma regra pertence à entidade quando continua necessária para compreender corretamente a entidade mesmo que todas as Histórias de Usuário sejam removidas\.

### Exemplo

**Entidade Contrato**

> **RE003** — A Data de término deve ser posterior à Data de início\.

Essa é uma característica permanente do Contrato: é uma Regra da Entidade \(RE\)\.

Já:

> Ao clicar em Salvar, o sistema deve apresentar uma mensagem quando a Data de término for inválida\.

Essa não é uma característica do Contrato\. É um comportamento da interface: fica na Tela, como Regra da tela \(RT\), citando `Contrato.RE003`\.

# Relacionamento entre RF e RN

Uma funcionalidade pode possuir:

- nenhuma Regra de Negócio;
- uma Regra de Negócio;
- várias Regras de Negócio\.

Exemplo:

**RF01 — Cadastrar Contrato**

Pode ser governado por:

- RN001 — regras de vigência;
- RN002 — regras de licenças;
- RN003 — regras de relacionamento com a Empresa Contratante;
- RN004 — regras para contratos futuros\.

Isso não significa que cada RN deve gerar um novo RF\.

> **Várias regras podem governar uma única funcionalidade\.**

Da mesma forma:

> **Uma mesma regra pode ser aplicável a mais de uma funcionalidade\.**

# Escrita das Regras

As regras devem ser:

- objetivas;
- claras;
- determinísticas;
- independentes de tecnologia;
- independentes de interface;
- verificáveis;
- escritas em linguagem de negócio\.

Evitar linguagem ambígua como:

- "preferencialmente";
- "quando possível";
- "normalmente";
- "em geral";
- "se necessário"\.

Quando uma regra depender de uma exceção, a exceção deve ser explicitamente descrita\.

# Identificação

As Regras de Negócio devem utilizar identificação sequencial no formato:

**RN001**<br>**RN002**<br>**RN003**

O número tem três dígitos\. Projeto que começou com dois dígitos \(`RN01`\) mantém esse formato e o registra na sua configuração; os documentos existentes não são convertidos\.

A identificação é única no produto, porque o documento de Regras de Negócio é único\. Em projetos em inglês, o prefixo é **BR** \(BR001\)\. O número nunca é renumerado nem reaproveitado; regra retirada fica como "Retirada"\.

# Forma de Escrita

Preferir frases declarativas e objetivas\.

### Preferir

> **RN001** — Uma Empresa Contratante não pode possuir mais de um Contrato com período de vigência sobreposto\.

### Evitar

> **RN001** — O sistema deve verificar se a empresa já tem contrato antes de deixar o usuário cadastrar outro\.

A primeira descreve uma **regra de negócio**\.

A segunda descreve uma **implementação da regra**\.

# Linguagem de Negócio

A regra deve ser escrita utilizando os conceitos do domínio\.

### Evitar

> O sistema deve verificar o campo `contract\_end\_date`\.

### Preferir

> A Data de término do Contrato deve ser posterior à Data de início\.

A segunda formulação permanece válida independentemente de como os dados forem armazenados ou processados\.

# Critério para Inteligência Artificial

Ao gerar ou revisar Regras de Negócio, a IA deverá aplicar obrigatoriamente a seguinte lógica:

```
Identificar a informação
        │
        ▼
Representa uma condição, restrição,
política, limite, cálculo ou comportamento do negócio?
        │
      SIM ─────────────► REGRA DE NEGÓCIO
        │
       NÃO
        ▼
Representa uma capacidade que
o sistema deve disponibilizar?
        │
      SIM ─────────────► REQUISITO FUNCIONAL
        │
       NÃO
        ▼
Representa sequência, interação,
interface ou implementação?
        │
      SIM ─────────────► DOCUMENTAR NO ARTEFATO ADEQUADO
```

### Regra obrigatória

> **A IA nunca deve transformar uma capacidade funcional em Regra de Negócio\.**

**A IA nunca deve transformar uma condição, restrição, validação, limite ou política do negócio em Requisito Funcional apenas porque o sistema precisa implementá\-la\.**

# Critério de Permanência

Ao decidir onde documentar uma regra, aplicar a seguinte pergunta:

> **Se todas as Histórias de Usuário e funcionalidades do sistema fossem removidas, essa regra ainda seria necessária para compreender corretamente o negócio?**

Se **sim**:

> Documentar na **Definição Funcional da Entidade**, quando relacionada ao conceito da entidade\.

Se **não**:

> Documentar no documento de **Regras de Negócio \(RN\)**, se é uma condição do negócio, ou na **Tela \(RT\)**, se só existe na interface\. A História reproduz a regra \(RU\), mas não é o lugar dela\.

# Exemplo Completo

### Requisito Funcional

**RF01 — Cadastrar Contrato**

> O sistema deve permitir cadastrar um Contrato para uma Empresa Contratante\.

### Regras que governam o cadastro

Na Definição Funcional da Entidade Contrato:

**RE001** — Todo Contrato deve possuir uma Data de início\.

**RE002** — Todo Contrato deve possuir uma Data de término\.

**RE003** — A Data de término deve ser posterior à Data de início\.

**RE004** — Uma Empresa Contratante não pode possuir mais de um Contrato com período de vigência sobreposto\.

No documento de Regras de Negócio, porque envolve o Contrato e os colaboradores:

**RN001** — Não é permitido cadastrar um Contrato com quantidade de licenças inferior à quantidade atual de colaboradores cadastrados\.

Observe que existe **um único RF** para a capacidade de cadastro e várias regras que governam essa capacidade\.

Não devem ser criados:

- RF02 — Validar Data de término;
- RF03 — Validar Sobreposição;
- RF04 — Validar Licenças\.

Esses itens são **Regras de Negócio**, e não capacidades funcionais independentes\.

# Princípio Fundamental

> **RF = capacidade\.**<br>**RN = regra\.**<br>**Fluxo = sequência\.**<br>**UI/UX = apresentação e interação\.**<br>**História de Usuário = necessidade e especificação da funcionalidade\.**

# A Regra de Negócio deve permanecer independente da tecnologia utilizada, da interface apresentada e da forma como a funcionalidade é implementada\.

