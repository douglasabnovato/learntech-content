# Classes e objetos: usos práticos

As fontes foram lidas em 25/12/2026.

## 1. Datas que não mudam
O `LocalDate`, do Java, guarda uma data. Nenhum método dele altera o objeto: `plusDays` devolve **outra** data.
```java
LocalDate hoje = LocalDate.of(2026, 12, 25);
hoje.plusDays(7);              // o resultado se perdeu
LocalDate prazo = hoje.plusDays(7);
```
Objetos assim são chamados de imutáveis. Duas variáveis podem dividir a mesma data sem risco, porque ninguém consegue mudar nada nela. A documentação também manda comparar datas com `equals`. O `String` funciona do mesmo jeito.

**Fonte:** documentação do Java 21, [LocalDate](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/LocalDate.html) e [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html)

## 2. Classes que só carregam dados
Muitas classes existem só para levar alguns valores juntos. Desde o Java 16, dá para escrever isso em uma linha:
```java
record Ponto(int x, int y) { }
```
O Java cria o construtor, um método de leitura para cada campo, o `equals`, o `hashCode` e o `toString`. Os campos são `final`. Para uma conta com regras, a classe comum continua sendo a escolha certa.

**Fonte:** [JEP 395: Records](https://openjdk.org/jeps/395)

## 3. O erro que diz onde está o null
O `NullPointerException` antigo só dizia a linha. Numa linha com vários pontos, era preciso adivinhar qual deles era nulo. A mensagem nova diz o que o programa tentou fazer e o que estava nulo. Um exemplo da própria proposta:
```
Cannot read field "c" because "a.b" is null
```
Vale ler a mensagem inteira antes de procurar o erro no código.

**Fonte:** [JEP 358: Helpful NullPointerExceptions](https://openjdk.org/jeps/358)
