# Standard para Escrita de Requisitos Funcionais

**Owner:** Product Management<br>**Language:** pt\-BR<br>**Última Atualização:** 12/12/2026

# Objetivo

Este documento estabelece o padrão para definição, identificação e escrita de **Requisitos Funcionais**, garantindo que os requisitos representem exclusivamente as funcionalidades e capacidades que o sistema deve disponibilizar\.

O standard tem como principal objetivo estabelecer uma separação clara entre:

- **Requisito Funcional** — o que o sistema deve permitir fazer;
- **Regra de Negócio** — condições, restrições e comportamentos que determinam como uma funcionalidade deve operar\.

Essa separação deve ser preservada em toda a documentação funcional do produto\.

# Princípio Fundamental

> **Um Requisito Funcional deve responder exclusivamente à pergunta: "O que o sistema deve permitir fazer?"**

Se a informação responder:

- **"O que o sistema permite fazer?"** → **Requisito Funcional**
- **"Em quais condições isso pode ser feito?"** → **Regra de Negócio**
- **"O que não pode acontecer?"** → **Regra de Negócio**
- **"Quais restrições devem ser respeitadas?"** → **Regra de Negócio**
- **"O que acontece quando determinada condição ocorre?"** → **Regra de Negócio**, quando representar uma política ou condição do negócio
- **"Como o usuário executa essa funcionalidade?"** → **História de Usuário / Fluxo**
- **"Como a interface deve apresentar isso?"** → **Interface/UI/UX**

# Definição de Requisito Funcional

Um **Requisito Funcional** representa uma capacidade ou funcionalidade que o sistema deve disponibilizar para atender uma necessidade do negócio\.

O requisito deve descrever **a capacidade funcional**, sem incorporar regras, restrições, validações ou condições específicas de execução\.

Exemplos:

- Cadastrar Empresa Contratante\.
- Consultar Empresas Contratantes\.
- Editar Empresa Contratante\.
- Cadastrar Contrato\.
- Consultar Contratos da Empresa\.
- Anexar Documento ao Contrato\.
- Editar Contrato\.
- Encerrar Contrato\.

Esses exemplos descrevem **capacidades**\.

# O que deve estar em um Requisito Funcional

Um Requisito Funcional deve conter somente:

- **Identificação** do requisito;
- **Nome da funcionalidade**;
- **Descrição objetiva da capacidade funcional**\.

A descrição deve ser suficiente para deixar claro **qual capacidade o sistema disponibiliza**, mas não deve especificar as regras que governam essa capacidade\.

## Estrutura

**RF01 — Cadastrar Contrato**

O sistema deve permitir cadastrar um Contrato para uma Empresa Contratante\.

Esse é um requisito funcional adequado porque define somente a capacidade:

> **Cadastrar Contrato\.**

Não define quando, como ou sob quais condições o cadastro pode ocorrer\.

# O que NÃO deve estar em um Requisito Funcional

Não incluir em um RF:

- validações;
- restrições;
- condições;
- exceções;
- critérios de elegibilidade;
- limites;
- permissões;
- estados;
- cálculos;
- políticas de negócio;
- consequências de regras;
- mensagens decorrentes de regras;
- comportamentos condicionais;
- sequência de execução;
- detalhes de interface\.

Essas informações devem ser documentadas em suas respectivas seções ou artefatos\.

# Separação entre RF e RN

A distinção deve ser feita pelo **tipo de informação**, e não pelo fato de o sistema precisar executar aquela informação\.

Uma regra continua sendo uma **RN**, mesmo que o sistema precise implementá\-la\.

### Exemplo 1 — Contrato

**RF**

> **RF01 — Cadastrar Contrato**<br>O sistema deve permitir cadastrar um Contrato para uma Empresa Contratante\.

**RN**

> **RN001** — Não é permitido cadastrar um Contrato cuja Data de início esteja dentro do período de vigência de outro Contrato da mesma Empresa Contratante\.

A primeira frase define **uma funcionalidade**\.

A segunda define **uma restrição da funcionalidade**\.

### Exemplo 2 — Licenças

**RF**

> **RF02 — Editar Contrato**<br>O sistema deve permitir editar um Contrato existente\.

**RN**

> **RN002** — Não é permitido definir no Contrato uma quantidade de licenças inferior à quantidade de colaboradores atualmente cadastrados pela Empresa Contratante\.

O fato de o sistema precisar validar essa condição **não transforma a validação em RF**\.

### Exemplo 3 — Acesso

**RF**

> **RF03 — Acessar Plataforma**<br>O sistema deve permitir que o Usuário acesse a plataforma\.

**RN**

> **RN003** — Usuários vinculados a uma Empresa Contratante sem Contrato vigente não podem acessar a plataforma\.

O bloqueio é consequência de uma **regra de negócio**, não uma funcionalidade independente\.

# Regra de Não Duplicação

Uma mesma capacidade funcional não deve ser fragmentada em vários RFs apenas porque possui diferentes regras ou cenários\.

### Incorreto

- RF01 — Cadastrar Contrato
- RF02 — Validar Licenças
- RF03 — Validar Vigência
- RF04 — Bloquear Contrato Sobreposto

Nesse exemplo, apenas **Cadastrar Contrato** é uma capacidade funcional\.

As demais são regras que governam o cadastro\.

### Correto

**RF01 — Cadastrar Contrato**

> O sistema deve permitir cadastrar um Contrato para uma Empresa Contratante\.

**Regras de Negócio**

- RN001 — …
- RN002 — …
- RN003 — …

# Granularidade

Cada Requisito Funcional deve representar **uma capacidade funcional independente**\.

Não dividir uma funcionalidade apenas porque ela possui diferentes campos, validações ou cenários\.

### Exemplo

Não criar:

- Cadastrar Plano do Contrato;
- Cadastrar Data do Contrato;
- Cadastrar Licenças;
- Cadastrar Documento\.

Quando essas informações fazem parte da mesma capacidade de cadastro, o correto é:

> **Cadastrar Contrato**

Os atributos fazem parte da funcionalidade de cadastro\.

# Nome do Requisito

O título deve:

- ser curto;
- representar uma capacidade;
- utilizar verbo no infinitivo;
- evitar condições ou regras;
- evitar detalhes de implementação\.

### Preferir

- Cadastrar Contrato
- Consultar Contratos
- Editar Contrato
- Anexar Documento
- Encerrar Contrato

### Evitar

- Cadastrar Contrato Vigente
- Cadastrar Contrato com Validação de Licenças
- Cadastrar Contrato sem Sobreposição
- Bloquear Cadastro de Contrato Inválido
- Validar Número de Licenças

Os últimos exemplos descrevem condições ou regras, e não capacidades principais\.

# Requisitos Funcionais não descrevem interface

O RF não deve definir:

- botão;
- modal;
- tela;
- campo;
- tabela;
- dropdown;
- mensagem;
- posicionamento;
- navegação\.

Esses elementos pertencem às especificações de interface, histórias ou fluxos quando necessários\.

### Exemplo

**RF**

> O sistema deve permitir cadastrar um Contrato\.

**Não colocar no RF:**

> O sistema deve apresentar um botão "Novo Contrato" no canto superior direito da tela\.

A segunda informação descreve **interface**, não capacidade funcional\.

# Requisitos Funcionais não descrevem fluxo

O RF também não deve descrever a sequência de ações necessária para executar uma funcionalidade\.

### RF

> O sistema deve permitir editar um Contrato\.

### Fluxo

> Usuário seleciona o Contrato → sistema apresenta os dados → usuário altera os dados → usuário confirma a alteração\.

O fluxo explica **como a funcionalidade é operacionalizada**, enquanto o RF define **qual capacidade existe**\.

# Requisitos Funcionais não substituem Histórias de Usuário

O Requisito Funcional representa a capacidade funcional do produto\.

A História de Usuário detalha a necessidade do usuário, contexto, fluxo, regras aplicáveis e critérios de aceitação para implementação daquela capacidade\.

Portanto:

**Requisito Funcional**

> Cadastrar Contrato\.

**História de Usuário**

> detalha quem precisa cadastrar, por que precisa, como o processo funciona, quais regras devem ser respeitadas e como validar a entrega\.

# Relação entre Requisitos Funcionais e Regras de Negócio

Uma funcionalidade pode possuir **zero, uma ou várias Regras de Negócio**\.

Exemplo:

**RF01 — Cadastrar Contrato**

Pode possuir:

- RN001 — regras de vigência;
- RN002 — regras de licenças;
- RN003 — regras de relacionamento com a Empresa Contratante;
- RN004 — regras de contratos futuros\.

Isso não significa que cada RN deve gerar um novo RF\.

> **Várias regras podem governar uma única funcionalidade\.**

Da mesma forma:

> **Uma regra pode ser aplicável a mais de uma funcionalidade\.**

# Critério para Inteligência Artificial

Ao gerar ou revisar Requisitos Funcionais, a IA deverá aplicar obrigatoriamente a seguinte lógica:

```
Identificar a informação
        │
        ▼
É uma capacidade que o sistema disponibiliza?
        │
      SIM ─────────────► REQUISITO FUNCIONAL
        │
       NÃO
        ▼
Define condição, restrição,
validação, limite ou proibição?
        │
      SIM ─────────────► REGRA DE NEGÓCIO
        │
       NÃO
        ▼
Define fluxo, interface,
experiência ou implementação?
        │
      SIM ─────────────► DOCUMENTAR NO ARTEFATO ADEQUADO
```

### Regra obrigatória

> **A IA nunca deve criar um Requisito Funcional exclusivamente para representar uma validação, restrição, condição, exceção ou regra de negócio\.**

Se uma regra puder ser atendida dentro de uma funcionalidade já existente, ela deve permanecer como **RN associada àquela funcionalidade**, e não originar um novo RF\.

# Princípio Fundamental

> **RF = capacidade\.**<br>**RN = regra\.**<br>**Fluxo = sequência\.**<br>**UI/UX = apresentação e interação\.**<br>**História de Usuário = necessidade e especificação da funcionalidade\.**

# Essa distinção deve ser preservada independentemente da tecnologia utilizada ou da forma como a funcionalidade será implementada\.

