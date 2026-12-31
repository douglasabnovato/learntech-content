# Preso na trilha: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O preço-sombra que o programa já calcula
O SciPy, biblioteca de Python para ciência, tem a função `linprog`, que acha o melhor valor quando a conta e as restrições são retas. Além da resposta, ela devolve os "marginais". O manual dá os outros nomes deles: preços-sombra e multiplicadores de Lagrange.

No exemplo de lá, a segunda restrição tem marginal −1. Afrouxada em 0,05, o melhor valor passa de −22 para −22,05. A primeira tem marginal zero: há folga, e mexer um pouco nela não muda nada. Antes de pedir mais verba, olhe qual restrição tem preço.

**Fonte:** manual do SciPy, [scipy.optimize.linprog](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.linprog.html), em inglês.

## 2. Dois anúncios e cem reais
**Exemplo nosso.** Um anúncio traz 40 vezes a raiz do que se gasta nele. O outro traz 20 vezes a raiz. Há 100 reais. Pôr tudo no melhor traz 400 visitas.

Lagrange manda igualar o que rende o **próximo** real em cada um. Dá 80 reais no primeiro e 20 no segundo, com 447 visitas. O pior anúncio merece uma parte, porque os primeiros reais dele rendem mais que os últimos do outro.

## 3. A memória que não resolvia nada
**Exemplo nosso.** Um servidor tem 64 GB de memória e usa 40. O site está lento, e o pedido de compra dizia "128 GB".

A restrição da memória não encosta: o λ dela é zero. Afrouxá-la não muda nada. Quem encostava era o disco, sempre em 100%. Compre folga onde a trilha aperta.
