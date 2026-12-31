# Embrulhar sem abrir: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O leitor que embrulha outro leitor
O manual do Java aconselha embrulhar com `BufferedReader` os leitores que custam caro, como o de arquivo. Ele guarda um bloco na memória, em vez de ir ao arquivo a cada pedido.

**O que fazer:** ao ler um arquivo letra por letra ou linha por linha, ponha o `BufferedReader` por fora. O resto do código continua vendo um leitor.

**Fonte:** [Java 21, BufferedReader (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/BufferedReader.html)
## 2. A lista que não aceita mudança
`Collections.unmodifiableList` devolve uma vista da mesma lista. Dá para ler tudo, e quem tenta mudar recebe um erro. É um procurador que controla o acesso.

**O que fazer:** ao entregar uma lista interna, entregue essa vista. Mas lembre: se você mudar a lista original, a vista mostra a mudança.

**Fonte:** [Java 21, Collections (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html)
## 3. O frete que entrou no desconto
**Exemplo nosso, inventado:** uma loja somava o frete e depois aplicava 10% de desconto. O desconto pegava o frete também, e ninguém tinha decidido isso.

**O que fazer:** quando dois extras mexem no mesmo preço, escreva a ordem num teste, com números. A ordem é uma decisão, e não um detalhe.
