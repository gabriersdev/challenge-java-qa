# Desafio QA: Loja Virtual SwagLabs Shopping

Bem-vindo ao repositório do projeto **SwagLabs Shopping QA**.

Este projeto é resultado da entrega de um desafio focado em colocar em prática as atividades reais e cotidianas de um
Analista de Qualidade (QA) em um ambiente ágil (Scrum).

## Estrutura do Projeto

Para este repositório, optamos por utilizar 100% da documentação em formato **Markdown (`.md`)**. Aproveitamos recursos
modernos como o **Mermaid** para gerar diagramas interativos (como fluxos e mapas mentais) que são renderizados
nativamente no GitHub, eliminando assim a necessidade de manter PDFs estáticos ou links para ferramentas externas de
terceiros (como Jira/Confluence).

Todos os artefatos exigidos no roteiro do projeto estão organizados nas pastas abaixo:

- **[`/flows`](flows)**: Contém o diagrama de Workflow das tarefas (To Do -> Done) e o Ciclo de Vida dos Bugs.
- **[`/user-stories`](./user-stories)**: Contém a documentação das Histórias de Usuário completas focadas no carrinho e
  checkout.
- **[`/tests`](tests)**: Contém:
    - O Mapa Mental da história de usuário de Checkout (Mapeando os caminhos felizes, alternativos e de exceção).
    - Casos de Teste escritos de forma detalhada no formato *Step-by-Step*.
    - Casos de Teste escritos utilizando a sintaxe BDD (Gherkin).

- **[`PROJECT-SCRIPT.md`](./PROJECT-SCRIPT.md)**: O roteiro original do desafio que deu origem a este repositório.

## Como Visualizar os Diagramas

Para visualizar os diagramas Mermaid gerados (como mapas mentais e diagramas de estado), basta navegar pelas pastas
acima e abrir os arquivos `.md` diretamente pelo site do **GitHub** ou por qualquer IDE que suporte *Markdown Preview*
com integração ao Mermaid. O próprio GitHub se encarrega de ler o código e renderizar as imagens vetoriais interativas
automaticamente na tela.

## 🖨️ Geração de PDF Automática

Caso deseje exportar toda a documentação para entregar ou imprimir, o projeto conta com um script Node.js que converte
todos os arquivos `.md` automaticamente para PDFs utilizando o `md-to-pdf`.

**Pré-requisitos:**
* [Node.js](https://nodejs.org/) instalado.

**Passo a passo:**
1. Na raiz do projeto, instale as dependências:
   ```bash
   npm install
   ```
2. Execute o comando de geração:
   ```bash
   npm run build:pdf
   ```
3. Os PDFs correspondentes serão criados automaticamente ao lado dos respectivos arquivos Markdown nas pastas `/flows`, `/user-stories` e `/tests`.
