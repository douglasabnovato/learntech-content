# Só quando pedirem: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O contador que terminou em zero
O guia do Spark mostra uma armadilha: criar um contador no programa que comanda e somar nele dentro de um `foreach`. Cada máquina recebe uma **cópia** do contador e soma na dela. No fim, o contador original pode continuar em zero.

Num computador só, às vezes funciona, e aí o erro só aparece com o conjunto de máquinas.

**O que fazer:** nunca conte coisas mudando uma variável de fora. Use uma ação, como `count()`, ou o acumulador que o Spark oferece para isso.

**Fonte:** [Spark, guia de programação](https://spark.apache.org/docs/latest/rdd-programming-guide.html)
## 2. O que sai da memória primeiro
A memória do conjunto de máquinas tem fim. O guia conta que o Spark acompanha o que está guardado e, quando falta espaço, joga fora o que não é usado há mais tempo. Se aquilo for pedido de novo, o plano roda outra vez. Quem não quer esperar pode soltar um conjunto na hora, com `unpersist()`.

**O que fazer:** ao lado de cada `cache()` do programa, escreva quantas vezes o conjunto é usado e em que linha pode ser solto. Se for usado uma vez só, tire o `cache()`.

**Fonte:** [Spark, guia de programação](https://spark.apache.org/docs/latest/rdd-programming-guide.html)
## 3. A lista de compras
**Exemplo nosso:** antes de sair de casa, você anota o que falta. Ao ver a lista completa, risca o que se repete e junta os itens da mesma loja. Quem sai a cada item lembrado faz cinco viagens.

**O que fazer:** quando um programa fizer várias consultas pequenas seguidas, junte os pedidos e veja se um só resolve. É a mesma vantagem de ter o plano todo na mão.
