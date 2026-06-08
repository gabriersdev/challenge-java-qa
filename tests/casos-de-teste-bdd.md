# Casos de Teste - BDD (Behavior Driven Development)

## CT03 - Adição de Produto no Carrinho (BDD)

```gherkin
Funcionalidade: Gerenciamento do Carrinho de Compras
  Como cliente da SwagLabs
  Quero poder adicionar produtos ao meu carrinho
  Para que eu possa comprá-los posteriormente

  Cenário: Adicionar um produto ao carrinho vazio
    Dado que eu estou autenticado no sistema
    E estou na página de listagem de produtos ("Inventory")
    E o meu carrinho de compras está vazio
    Quando eu clico no botão "Add to cart" do produto "Sauce Labs Backpack"
    Então o contador do carrinho de compras deve exibir o número "1"
    E o texto do botão clicado deve ser alterado para "Remove"
```

---

## CT04 - Finalização de Compra com Sucesso (BDD)

```gherkin
Funcionalidade: Checkout (Finalização de Compra)
  Como cliente com produtos no carrinho
  Quero preencher meus dados de entrega e finalizar a compra
  Para que os produtos sejam enviados para a minha residência

  Cenário: Concluir o checkout preenchendo todos os dados corretamente
    Dado que eu tenho pelo menos um produto no carrinho de compras
    E estou na página de formulário do Checkout ("Checkout: Your Information")
    Quando eu preencho o campo "First Name" com "Maria"
    E eu preencho o campo "Last Name" com "Silva"
    E eu preencho o campo "Zip/Postal Code" com "01001-000"
    E clico no botão "Continue"
    E clico no botão "Finish" na página de Overview
    Então eu devo ser redirecionado para a página de confirmação "Checkout: Complete!"
    E devo visualizar a mensagem "Thank you for your order!"
    E o meu carrinho de compras deve ser esvaziado
```
