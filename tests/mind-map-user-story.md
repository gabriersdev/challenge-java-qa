# Mapa Mental - User Story: Finalizar Compra (Checkout)

O mapa mental abaixo mapeia os principais fluxos (Caminho Feliz, Alternativo e de Exceção) mapeados para a US02, referentes ao processo de checkout do sistema.

```mermaid
graph LR
  Root((US02 Finalizar Compra))
  
  %% Caminho Feliz
  Root --> CF(Caminho Feliz)
  CF --> CF1(Preencher dados obrigatórios)
  CF --> CF2(Avançar para Overview do Pedido)
  CF --> CF3(Validar valor total)
  CF --> CF4(Clicar em Finish)
  CF --> CF5(Visualizar tela de sucesso)
  CF --> CF6(Carrinho esvaziado)

  %% Caminhos Alternativos
  Root --> CA(Caminhos Alternativos)
  CA --> CA1(Clicar em Cancel)
  CA1 --> CA1_1(Retornar ao Carrinho)
  
  CA --> CA2(Navegar para outra aba)
  CA2 --> CA2_1(Manter sessão ativa)

  %% Caminhos de Exceção
  Root --> CE(Caminhos de Exceção)
  CE --> CE1(Tentar prosseguir com campos vazios)
  CE1 --> CE1_1(Erro Generalizado)
  
  CE --> CE2(Omitir First Name)
  CE2 --> CE2_1("Erro: First Name is required")
  
  CE --> CE3(Omitir Last Name)
  CE3 --> CE3_1("Erro: Last Name is required")
  
  CE --> CE4(Omitir Zip Code)
  CE4 --> CE4_1("Erro: Postal Code is required")
```