# Dois ao mesmo tempo: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O mesmo pedido duas vezes
A Stripe aceita, junto do pedido de pagamento, uma chave única. Se a conexão cai e o programa repete o pedido com a mesma chave, a operação não é feita duas vezes.

**O que fazer:** crie a chave quando a pessoa abre a tela de pagamento, e não a cada clique. Repita com a mesma chave, com pausas, por poucas horas. Depois de 24 horas, a chave pode ter sido apagada, e o pedido valeria como novo: antes de repetir, consulte se o pagamento já existe.

**Fonte:** [Stripe, pedidos que se podem repetir (em inglês)](https://docs.stripe.com/api/idempotent_requests)
## 2. Duas abas do mesmo site
O navegador oferece uma tranca entre abas, a Web Locks API. Enquanto uma aba a segura, nenhuma outra do mesmo site consegue pegá-la.

**O que fazer:** se o seu site guarda ou envia dados sozinho, abra-o em duas abas e veja se o trabalho sai dobrado. Se sair, ponha essa parte dentro de uma tranca.

**Fonte:** [MDN, Web Locks API (em inglês)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API)
## 3. A planilha da festa
**Exemplo nosso, inventado:** duas pessoas baixaram a planilha das barracas, cada uma mudou a sua cópia e as duas mandaram de volta. Ficou valendo a última, e três barracas sumiram.

**O que fazer:** deixe um arquivo só, num lugar em que as mudanças entrem linha por linha. Se não der, combine quem está com a planilha: é uma tranca de papel.
