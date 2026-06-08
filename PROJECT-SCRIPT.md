# Roteiro do Desafio de Projeto: O Dia a Dia de um QA na Prática

Este guia prático foi estruturado com base no treinamento da **DIO**, ministrado por **Carolina Santana Louzada** (
Analista QA na Venturus). O objetivo é revisar e consolidar conceitos essenciais de testes manuais funcionais em
ambientes ágeis (Scrum), utilizando ferramentas de mercado como **Jira** e **Confluence**.

## Objetivo do Desafio

Praticar as atividades reais do cotidiano de um Analista de Qualidade (QA), englobando desde o levantamento de
requisitos até a documentação de testes funcionais de caixa-preta nos níveis de sistema e aceite.

## Contexto do Projeto de Testes

* **Ideia do Produto:** Loja Virtual – *SwagLabs Shopping*.
* **Metodologia Ágil:** Scrum.
* **Ferramenta de Gestão de Projetos:** Jira.
* **Ferramenta de Colaboração e Documentação:** Confluence.

## O Que Deve Ser Entregue? (Checklist de Envio)

Para concluir o desafio, você deve criar um repositório público no **GitHub** e fazer o upload de arquivos em formato
PDF cobrindo os seguintes artefatos:

- [ ] **Artefato 1:** Documento de Fluxo de Trabalho (Workflow do Projeto e Ciclo de Vida de Bugs).
- [ ] **Artefato 2:** Documento contendo, no mínimo, **2 User Stories** completas.
- [ ] **Artefato 3:** Mapa Mental (*Mind Map*) de pelo menos 1 das User Stories criadas.
- [ ] **Artefato 4:** No mínimo **2 Casos de Teste** utilizando a técnica passo a passo (*Step-by-Step*).
- [ ] **Artefato 5:** No mínimo **2 Casos de Teste** escritos utilizando a sintaxe **BDD** (Gherkin).

## Passo a Passo para Execução

### Parte 1: Configuração do Ambiente e Fluxo de Trabalho

1. **Acesse o Jira e o Confluence:** Crie uma conta gratuita na Atlassian (caso não possua) e configure o seu primeiro
   projeto utilizando o template **Scrum**.
2. **Defina o Fluxo de Trabalho (Workflow):** Crie um documento em PDF explicando como as tarefas se moverão no seu
   quadro. Baseie-se nos estados padrão e personalizados discutidos no curso:
    * *Estados da Task:* `TO DO` ➡️ `IN PROGRESS` ➡️ `READY FOR QA` ➡️ `DONE` (ou `BLOCKED`/`REOPENED` se necessário).
3. **Desenhe o Ciclo de Vida do Bug:** Inclua no documento o fluxo que um defeito segue desde a descoberta até o
   fechamento:
    * `NEW` ➡️ `ASSIGNED` ➡️ `OPEN` ➡️ `FIXED` ➡️ `PENDING RETEST` ➡️ `RETEST` ➡️ `VERIFIED` ➡️ `CLOSED`.
    * *Dica:* Não há template fixo. Construa o documento como se estivesse definindo esse processo para a sua equipe em
      uma empresa real.

### Parte 2: Engenharia de Requisitos (Escrevendo User Stories)

Escreva e documente pelo menos **2 histórias de usuário** focadas no cliente/usuário final. Lembre-se do acrônimo
INVEST (Independente, Negociável, Valiosa, Estimável, Pequena e Testável).

Cada User Story deve conter:

1. **Entrega de Valor:** O objetivo claro da funcionalidade.
2. **Narrativa Padrão:**
    * Como [Atores]...
    * Quero [Interfaces/Fluxos/Funcionalidade]...
    * Para que [Motivação e Regras de Negócio]...
3. **Critérios de Aceite:** Checklist em formato de sentenças para validar o pronto (*Definition of Done*).

### Parte 3: Planejamento e Estimativa (Mentalidade de QA na Planning)

* Lembre-se de que a **testabilidade** faz parte da complexidade da história.
* Em uma sessão de *Planning Poker*, considere o esforço, os riscos e a complexidade para atribuir os *Story Points*.
* *Dica Prática:* Testes manuais demandam tempo e experiência; é aconselhável mitigar riscos dividindo as tarefas de QA
  de forma objetiva (escrita de cenários, execução manual, automação).

### Parte 4: Documentação Estratégica de Testes

Com as User Stories prontas, realize as seguintes atividades de documentação:

1. **Mapa Mental (Mind Map):** Escolha uma das User Stories e crie um mapa mental visual mapeando caminhos felizes,
   alternativos e de exceção.
    * *Ferramentas sugeridas:* XMind, MindMup ou Miro. Anexe a imagem/PDF ao seu projeto.
2. **Plano e Ciclo de Testes:** Configure uma ferramenta de gerenciamento de testes no Jira (como o **Zephyr Scale**).
   Crie um plano de testes e abra um Ciclo de Testes para execução.
3. **Casos de Teste Passo a Passo (Step-by-Step):** Escreva 2 casos detalhando de forma cirúrgica:
    * Pré-condições, Dados de entrada, Passos exatos de execução e o Resultado Esperado.
4. **Casos de Teste em BDD:** Escreva 2 casos utilizando a estrutura do Gherkin:
    * `Funcionalidade`, `Cenário`, `Dado que` (contexto), `Quando` (ação), `E` (condicional complementar) e `Então` (
      resultado esperado).

## Como Entregar o Projeto no GitHub

1. Crie um repositório público no seu perfil do GitHub.
2. Organize os arquivos PDF gerados em pastas estruturadas (ex: `/fluxos`, `/user-stories`, `/testes`).
3. Utilize este arquivo Markdown como o `README.md` principal do seu repositório para contextualizar o avaliador.
4. Suba as alterações (*commit* e *push*) e envie o link do repositório na plataforma da DIO.
