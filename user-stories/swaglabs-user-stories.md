# User Stories - SwagLabs Shopping

Este documento contém as histórias de usuário principais para o fluxo de compra da loja virtual SwagLabs Shopping.

---

## US01 - Adicionar Produto ao Carrinho

**Entrega de Valor:**
Permitir que o cliente selecione os produtos desejados e os armazene temporariamente, facilitando a navegação pela loja antes da decisão de compra, aumentando assim as chances de uma compra com mais itens (cross-selling).

**Narrativa Padrão:**
**Como** cliente da SwagLabs,
**Quero** adicionar produtos de meu interesse em um carrinho de compras,
**Para que** eu possa continuar navegando na loja e finalizar a compra de múltiplos produtos de uma única vez.

**Critérios de Aceite:**
1. O botão "Add to cart" deve estar visível e funcional tanto na página de listagem de produtos quanto na página de detalhes de cada produto.
2. Ao clicar no botão "Add to cart", o ícone do carrinho de compras (localizado no topo direito da tela) deve ser incrementado com a quantidade de produtos adicionados (ex: mostrar uma badge com `1` se houver um produto).
3. O texto do botão no produto selecionado deve mudar automaticamente para "Remove" após a adição bem-sucedida ao carrinho.
4. Se o usuário clicar no botão "Remove", o produto deve ser retirado do carrinho e o contador do carrinho deve ser atualizado para refletir a nova quantidade total.
5. Os itens adicionados devem permanecer no carrinho mesmo se o usuário navegar para outras páginas do site ou recarregar a página atual (persistência do estado do carrinho).

---

## US02 - Finalizar Compra (Checkout)

**Entrega de Valor:**
Garantir que o cliente consiga concluir o processo de compra de forma fluida, segura e clara, registrando o pedido e informando seus dados de entrega.

**Narrativa Padrão:**
**Como** cliente com itens no carrinho da SwagLabs,
**Quero** passar por um fluxo de checkout informando meus dados,
**Para que** eu possa concluir meu pedido e receber os produtos no meu endereço.

**Critérios de Aceite:**
1. O usuário deve ser capaz de iniciar o fluxo de checkout apenas se houver pelo menos um item presente no carrinho.
2. O sistema deve exigir o preenchimento obrigatório dos campos: `First Name`, `Last Name` e `Zip/Postal Code`.
3. Se o usuário tentar prosseguir sem preencher os campos obrigatórios, mensagens de erro adequadas e visíveis devem ser exibidas (ex: "Error: First Name is required" destacado em vermelho).
4. Após preencher as informações de entrega corretamente e avançar, o usuário deve ser redirecionado para a página de resumo do pedido (Checkout: Overview), onde deve visualizar a lista completa dos produtos, informações de pagamento, endereço de entrega e o valor total calculado (com e sem taxas).
5. Ao confirmar a compra clicando em "Finish", o usuário deve ser redirecionado para a tela de confirmação (Checkout: Complete!) exibindo a mensagem "Thank you for your order!".
6. Após a conclusão bem-sucedida do pedido, o carrinho de compras deve ser esvaziado automaticamente.
