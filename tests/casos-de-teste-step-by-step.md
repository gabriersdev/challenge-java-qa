# Casos de Teste - Passo a Passo (Step-by-Step)

## CT01 - Adicionar Produto ao Carrinho com Sucesso

**Objetivo:** Validar se um usuário consegue adicionar um produto ao carrinho de compras a partir da página principal de produtos.

* **Pré-condições:** 
  1. O usuário deve estar autenticado no sistema SwagLabs.
  2. O usuário deve estar na página principal de produtos (`/inventory.html`).
  3. O carrinho de compras deve estar vazio.

* **Dados de entrada:** 
  N/A (Interação via clique na interface).

* **Passos de Execução:**
  1. Localizar o produto "Sauce Labs Backpack" na listagem de produtos.
  2. Clicar no botão "Add to cart" correspondente a este produto.
  3. Observar o ícone do carrinho de compras no canto superior direito da tela.
  4. Observar o botão que foi clicado no passo 2.

* **Resultado Esperado:**
  1. O ícone do carrinho de compras deve exibir uma *badge* com o número `1`.
  2. O botão "Add to cart" no produto "Sauce Labs Backpack" deve ter seu texto alterado para "Remove".

---

## CT02 - Tentativa de Checkout com Campo Obrigatório Vazio

**Objetivo:** Validar se o sistema bloqueia o avanço do checkout e exibe uma mensagem de erro adequada quando o usuário não preenche o campo obrigatório "Last Name".

* **Pré-condições:**
  1. O usuário deve estar autenticado.
  2. O usuário deve ter ao menos um item no carrinho de compras.
  3. O usuário deve estar na página de formulário do Checkout (`/checkout-step-one.html`).

* **Dados de entrada:**
  * First Name: `João`
  * Last Name: `[vazio]`
  * Zip/Postal Code: `12345-678`

* **Passos de Execução:**
  1. No formulário "Checkout: Your Information", preencher o campo `First Name` com o valor "João".
  2. Deixar o campo `Last Name` em branco.
  3. Preencher o campo `Zip/Postal Code` com o valor "12345-678".
  4. Clicar no botão "Continue".

* **Resultado Esperado:**
  1. O sistema não deve avançar para a próxima página do checkout.
  2. O sistema deve exibir uma mensagem de erro destacada (em vermelho) com o texto: "Error: Last Name is required".
