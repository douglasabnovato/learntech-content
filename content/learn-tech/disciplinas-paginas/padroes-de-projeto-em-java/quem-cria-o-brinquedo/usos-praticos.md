# Quem cria o brinquedo: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O laço que não escolhe a classe
Em Java, quem pode ser percorrido oferece o método `iterator()`, que devolve um iterador. Cada coleção cria o seu, e o laço não sabe qual classe recebeu. É um método fábrica.

**O que fazer:** nas suas funções, peça a forma mais geral que servir, como `Iterable`, e não uma lista de um tipo só. Assim, quem chama escolhe.

**Fonte:** [Java 21, Iterable (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Iterable.html)
## 2. Um calendário sem dizer qual
`Calendar.getInstance()` devolve um calendário de uso geral, já com a data e a hora de agora. O manual avisa que essa classe muda conforme o lugar.

**O que fazer:** quando uma função cria o objeto por você, veja no manual do que a escolha depende. Num teste, diga o lugar e o fuso, em vez de aceitar os da máquina.

**Fonte:** [Java 21, Calendar (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Calendar.html)
## 3. O botão claro na tela escura
**Exemplo nosso, inventado:** no tema escuro, um botão continuou claro, porque foi criado à parte. Os outros vinham da fábrica do tema.

**O que fazer:** se as peças precisam combinar, crie todas pela mesma fábrica. E procure no código quem ainda cria uma delas por fora.
