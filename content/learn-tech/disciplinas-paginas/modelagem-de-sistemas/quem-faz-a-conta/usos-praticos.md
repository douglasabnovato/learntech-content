# Quem faz a conta?: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Duzentas perguntas, e está tudo bem
A página que conta a história do próprio SQLite é montada com umas **200** consultas ao banco. Em outro banco, isso seria um defeito conhecido, o "N mais 1". Ali não é, porque o SQLite roda **dentro** do programa: cada consulta é uma chamada de função, sem viagem pela rede.

A conta deste capítulo continua valendo: número de idas × custo de cada ida. O que muda é o custo.

**Fonte:** [SQLite, muitas consultas pequenas](https://www.sqlite.org/np1queryprob.html), em inglês

## 2. O frete de três telas
**Exemplo nosso.** O carrinho, o recibo e o e-mail calculavam o frete, cada um por si. Quando o frete ficou grátis acima de 200 reais, mudaram dois. O cliente pagou zero e recebeu um e-mail cobrando 18. A conta foi para o Pedido, e as três telas passaram a perguntar a ele.

## 3. A tela que atravessava a casa
**Exemplo nosso.** Para mostrar a cidade, a tela pedia o cliente do pedido, o endereço do cliente e a cidade do endereço. No dia em que o cliente pôde ter dois endereços, nove telas quebraram. Agora elas perguntam ao pedido: "para que cidade vai?".
