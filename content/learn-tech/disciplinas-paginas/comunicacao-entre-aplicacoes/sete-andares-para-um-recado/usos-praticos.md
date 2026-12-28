# Sete andares para um recado: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Um modelo que ficou, com protocolos que não
O OSI virou norma internacional em 1984, com sete camadas. Os protocolos criados junto com ele não ganharam popularidade. A internet cresceu sobre outro conjunto, feito na mesma época.

**O que fazer:** use os números do OSI para conversar com a equipe, e os protocolos do TCP/IP para trabalhar. “Camada 3” é um bom jeito de dizer onde olhar.

**Fonte:** [Wikipédia em inglês, *OSI model*](https://en.wikipedia.org/wiki/OSI_model)
## 2. Aceite com folga, mande com cuidado
A norma de 1989 para os computadores da internet traz um conselho para todas as camadas: ser tolerante com o que se recebe e rigoroso com o que se envia. E avisa: por mais improvável que seja um erro, um dia chega um pacote com ele.

**O que fazer:** no seu programa, trate a mensagem torta sem travar. Tolerar não é obedecer: o que não faz sentido se recusa, com um registro do motivo.

**Fonte:** [RFC 1122, requisitos para computadores da internet](https://www.rfc-editor.org/rfc/rfc1122.html)
## 3. O pedido que não chega à cozinha
**Exemplo nosso:** o prato não veio. Pode ser o garçom que não ouviu, o papel que caiu ou o fogão apagado. O dono grita com quem cozinha, que talvez nunca tenha visto o pedido.

**O que fazer:** siga o pedido desde a mesa e pare no primeiro lugar em que ele sumiu. Só então chame alguém.
