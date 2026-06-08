# Fluxo de Trabalho (Workflow) e Ciclo de Vida de Bugs

Este documento apresenta os fluxos de trabalho e de ciclo de vida de bugs para o projeto SwagLabs Shopping, utilizando a metodologia Scrum.

## Fluxo de Trabalho das Tarefas (Workflow do Projeto)

Abaixo o diagrama que ilustra o caminho que uma tarefa (User Story, Task, etc.) segue no nosso quadro Kanban/Scrum.

```mermaid
stateDiagram-v2
    [*] --> TO_DO : Criação da Tarefa
    TO_DO --> IN_PROGRESS : Iniciar desenvolvimento
    IN_PROGRESS --> BLOCKED : Impedimento
    BLOCKED --> IN_PROGRESS : Impedimento resolvido
    IN_PROGRESS --> READY_FOR_QA : Desenvolvimento concluído
    READY_FOR_QA --> IN_PROGRESS : Reprovado em QA (Correção)
    READY_FOR_QA --> DONE : Aprovado em QA
    DONE --> REOPENED : Necessidade de revisão / Falha em Produção
    REOPENED --> IN_PROGRESS : Reiniciar trabalho
    DONE --> [*]
```

## Ciclo de Vida de Bugs

Este diagrama descreve o fluxo que um defeito (bug) segue desde a sua descoberta até o seu fechamento no projeto.

```mermaid
stateDiagram-v2
    [*] --> NEW : Reportar Bug
    NEW --> ASSIGNED : Atribuir desenvolvedor
    ASSIGNED --> OPEN : Iniciar análise e correção
    OPEN --> FIXED : Correção aplicada no código
    FIXED --> PENDING_RETEST : Aguardando disponibilidade em ambiente de QA
    PENDING_RETEST --> RETEST : QA validando a correção
    RETEST --> OPEN : Falha no reteste (Reaberto para dev)
    RETEST --> VERIFIED : Sucesso no reteste (Bug corrigido)
    VERIFIED --> CLOSED : Validado por Negócios / PO
    CLOSED --> [*]
```
