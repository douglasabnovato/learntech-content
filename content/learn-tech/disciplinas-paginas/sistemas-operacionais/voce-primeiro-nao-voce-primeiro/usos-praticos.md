# Você primeiro. Não, você primeiro: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O banco que escolhe quem perde
O PostgreSQL procura impasses sozinho. Quando acha um, **cancela uma das transações**, e as outras seguem. Qual delas? A documentação avisa que é difícil prever, e que não se deve contar com isso.

O conselho dela é o deste capítulo: a melhor defesa é todos pegarem as trancas **na mesma ordem**. E, se ainda assim acontecer, repetir a transação que foi cancelada.

**Fonte:** [PostgreSQL, trancas explícitas](https://www.postgresql.org/docs/current/explicit-locking.html), em inglês

## 2. As duas chaves do depósito
**Exemplo nosso.** Num mercado, abrir o depósito pedia a chave da porta e a do alarme. Duas pessoas pegavam uma cada e se procuravam pelo prédio. Penduraram as duas chaves num chaveiro só. Pega-se tudo ou nada.

## 3. A reforma parada
**Exemplo nosso.** O pintor esperava o eletricista, que esperava o gesseiro, que esperava a tinta secar. Todos tinham razão. Ao desenhar as setas num papel, viram o círculo. O gesseiro aceitou começar por uma sala sem pintura, e o resto andou.
