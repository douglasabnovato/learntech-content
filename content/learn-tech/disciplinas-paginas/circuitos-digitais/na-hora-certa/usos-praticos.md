# Na hora certa: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O mesmo pagamento, pedido duas vezes
A internet caiu no meio de um pagamento. Foi ou não foi? Pedir de novo pode cobrar duas vezes. O serviço da Stripe aceita uma **chave** junto do pedido. Se o mesmo pedido chega outra vez com a mesma chave, ele não repete a cobrança: devolve a **primeira resposta**, guardada.

As chaves podem ser apagadas depois de pelo menos 24 horas. É o mesmo cuidado do flip-flop: um aperto vale uma vez, por mais que ele seja visto.

**Fonte:** [Stripe, pedidos que podem ser repetidos](https://docs.stripe.com/api/idempotent_requests), em inglês. A comparação com o flip-flop é nossa.

## 2. O interruptor que contava três
**Exemplo nosso.** Um contador de visitas usava um botão na porta. Cada pessoa valia três, às vezes quatro: o contato tremia. Passaram a esperar 20 milésimos de segundo com o sinal parado antes de contar. As contas voltaram a bater com as da portaria.

## 3. O valor de quando se liga
**Exemplo nosso.** Uma máquina de café às vezes acordava com a bomba ligada. Ninguém tinha dito em que valor o bit começava, e ele escolhia sozinho. Uma linha a mais, "ao ligar, tudo em 0", acabou com o susto.
