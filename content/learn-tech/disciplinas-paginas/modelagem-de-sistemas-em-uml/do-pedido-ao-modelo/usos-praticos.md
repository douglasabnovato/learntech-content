# Do pedido ao modelo: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. “Deve” e “convém” não são iguais
Os documentos técnicos da internet combinam o peso das palavras. Pela RFC 2119, MUST (“deve”) é uma exigência absoluta. SHOULD (“convém”) admite exceção, desde que se pesem as consequências antes.

**O que fazer:** na lista de requisitos, escolha uma palavra para o que é obrigatório e outra para o que é desejável. Explique as duas no alto da página, e não troque uma pela outra.

**Fonte:** [RFC 2119 (em inglês)](https://www.rfc-editor.org/rfc/rfc2119)
## 2. Os estados de um pagamento
O manual da Stripe mostra um pagamento como uma sequência de estados: falta a forma de pagar, falta confirmar, falta uma ação do cliente. Cada estado diz o que se espera a seguir.

**O que fazer:** ao integrar um serviço, copie a lista de estados dele. Para cada um, escreva o que a sua tela mostra. O estado esquecido é o que deixa o cliente parado.

**Fonte:** [Stripe, estados de um pagamento](https://docs.stripe.com/payments/paymentintents/lifecycle)
## 3. O pedido de uma linha
**Exemplo nosso, inventado:** “quero um botão para cancelar a aula”. Três perguntas depois, havia prazo, devolução do valor e lista de espera. O botão era a parte fácil.

**O que fazer:** diante de um pedido curto, pergunte até quando, quem pode e o que acontece com o resto. Escreva as respostas com número e leia de volta para quem pediu.
