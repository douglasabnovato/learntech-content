# Do arquivo ao programa: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A linguagem mudou por causa de um break esquecido
O caso que cai no de baixo é o comportamento normal do `switch` antigo, e vem do C. Quem cuida do Java escreveu que esse padrão, junto com outros detalhes do `switch`, atrapalhava. Por isso, o Java 14 ganhou a seta, que roda um caso só, e o `switch` que devolve um valor.

Na prática, ao mexer num `switch` antigo, você pode passá-lo para a seta. Antes, veja se algum caso cai no de baixo **de propósito**: com a seta, dois casos que fazem a mesma coisa vão juntos: `case SABADO, DOMINGO ->`.

**Fonte:** [JEP 361: Switch Expressions](https://openjdk.org/jeps/361)

## 2. A data que caiu no mês errado
Na classe `Calendar`, o mês é um número que começa em 0: janeiro é 0, e dezembro é 11. Quem escreve `calendario.set(2007, 7, 7)` pensando em julho guarda 7 de agosto. O programa compila, roda e mostra uma data que parece certa.

A classe `LocalDate` conta os meses de 1 a 12, como a gente, e recusa um dia que não existe:
```java
LocalDate dia = LocalDate.of(2007, 7, 7);          // 7 de julho
LocalDate outro = LocalDate.of(2007, Month.JULY, 7); // o mesmo, sem número
```
O Google tem um verificador de código Java, o Error Prone, com uma regra só para a classe `Date`, também antiga. O conselho dela é usar `Instant` ou `LocalDate`.

**Fontes:** documentação do Java 21, [Calendar](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Calendar.html) e [LocalDate](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/LocalDate.html); Error Prone, [JavaUtilDate](https://errorprone.info/bugpattern/JavaUtilDate)

## 3. Um script em Java, sem montar um projeto
Renomear arquivos, somar uma planilha simples, testar uma ideia: um arquivo `.java` e um comando resolvem. O recurso foi criado para programas pequenos, de quem está aprendendo ou escrevendo um utilitário. O arquivo é compilado na memória, e nenhum `.class` fica na pasta.
```
java SomarNotas.java notas.txt
```
O `notas.txt` chega em `args[0]`.

**Fonte:** [JEP 330: Launch Single-File Source-Code Programs](https://openjdk.org/jeps/330)
