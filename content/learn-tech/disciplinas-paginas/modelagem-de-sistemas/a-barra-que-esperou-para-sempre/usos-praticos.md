# A barra que esperou para sempre: usos práticos

A fonte foi lida em 28/12/2026.

## 1. A barra do JavaScript
No JavaScript, `Promise.all` é a barra que fecha: espera todas as tarefas. A documentação responde à pergunta "e se uma recusar?". A espera acaba **na hora**, com erro. Mas as outras tarefas **não são canceladas**: continuam andando, sem ninguém esperando por elas.

Existe também `Promise.allSettled`, que espera todas terminarem, dando certo ou não. São dois desenhos diferentes, e quem escolhe é você.

**Fonte:** [MDN, Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all), em inglês

## 2. Duas cobranças, um pedido
**Exemplo nosso.** O banco avisava o pagamento por dois caminhos, para garantir. O sistema tratava cada aviso como novo e mandava duas encomendas. Era um losango onde devia haver uma conferência: "este pedido já foi pago?".

## 3. A assinatura que faltava
**Exemplo nosso.** Uma compra pedia a aprovação de três áreas. Quando uma recusava, o pedido ficava esperando as três assinaturas, para sempre. Desenharam o caminho da recusa: ele avisa quem pediu e encerra as outras duas.
