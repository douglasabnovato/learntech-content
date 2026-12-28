# Um bit contra a repetição: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O aviso de pagamento que chega duas vezes
A Stripe avisa a loja por mensagens entre servidores, os *webhooks*. A documentação diz sem rodeio: o mesmo aviso pode chegar mais de uma vez, e fora da ordem em que foi criado.

O conselho é o deste capítulo. Guarde o **número** de cada aviso já tratado e pule o que se repetir. Em produção, ela tenta de novo por até **três dias**, com esperas cada vez maiores. Um bit não bastaria: em três dias, muita coisa passa na frente.

**Fonte:** [Stripe, receber avisos no seu servidor](https://docs.stripe.com/webhooks)

## 2. O botão que cobrava duas vezes
**Exemplo nosso.** A pessoa clica em "pagar", a tela demora, e ela clica de novo. Desligar o botão ajuda, e não resolve: a internet também repete. O pedido passou a levar um número criado quando a tela abre. O servidor vê o mesmo número e devolve a primeira resposta.

## 3. O sensor que contava em dobro
**Exemplo nosso.** Um contador de pessoas na porta manda "+1" e espera a confirmação. Com o sinal fraco, repetia, e o domingo fechou com público dobrado. Agora ele manda o **total** até aquela hora. Repetir o total não muda nada.
