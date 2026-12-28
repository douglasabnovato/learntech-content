# Do clique à resposta: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Primeiro, só HTML
O manual de serviços do governo britânico manda começar pelo HTML: o serviço precisa funcionar só com ele. O CSS e o JavaScript vêm depois, porque podem não carregar. Entre os motivos, ele cita falha de rede e bloqueador de anúncio.

**O que fazer:** antes de escrever JavaScript, envie o seu formulário com ele desligado. Se nada acontecer, comece por aí.

**Fonte:** [GOV.UK, melhoria progressiva](https://www.gov.uk/service-manual/technology/using-progressive-enhancement)
## 2. O carrinho que esquece
A documentação do MDN lembra que o HTTP não guarda ligação entre um pedido e o seguinte. O exemplo dela é a cesta de compras. Os cookies resolvem: vão em cada pedido e permitem uma sessão.

**O que fazer:** quando o site “esquecer” quem é a pessoa, olhe na aba Rede se o cookie foi enviado no pedido.

**Fonte:** [MDN, visão geral do HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
## 3. De quem é o chamado?
**Exemplo nosso:** a secretaria da escola diz “o site não funciona”. Uma pessoa olha o banco, outra troca o cabo. Bastava a aba Rede: o número era 404, porque alguém mudou o nome da página.

**O que fazer:** ao receber “não funciona”, peça três coisas: o endereço, a hora e o número da resposta.
