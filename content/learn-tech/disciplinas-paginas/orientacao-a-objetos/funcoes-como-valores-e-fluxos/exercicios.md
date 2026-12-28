# Funções como valores e fluxos: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

## Funções e fluxos

### 1. Escolher a interface
**Enunciado.** Que interface do Java serve para cada função, e o que ela responde? a) `n -> n % 2 == 0`, com 7 b) `t -> t.length()`, com "fluxo" c) `(a, b) -> a > b ? a : b`, com 3 e 9

**Resolução.**
- a) Recebe um e responde sim ou não: `Predicate<Integer>`. 7 é ímpar.
- b) Recebe um tipo e devolve outro: `Function<String, Integer>`.
- c) Recebe dois do mesmo tipo e devolve um deles: `BinaryOperator<Integer>`.

**Resposta.** `false`, 5 e 9.

### 2. Nomes com B
**Enunciado.** De "Bia", "Ana", "Caio" e "Beto", quero os que começam com B, em maiúsculas e em ordem alfabética.

**Resolução.** São três etapas do meio e uma final. Ordeno depois de escolher, para ordenar menos.
```java
List<String> comB = nomes.stream()
        .filter(n -> n.startsWith("B"))
        .map(String::toUpperCase)
        .sorted()
        .toList();
```
**Resposta.** `[BETO, BIA]`.

### 3. A soma dos quadrados dos ímpares
**Enunciado.** De 1 a 5, some os quadrados dos ímpares.

**Resolução.** `IntStream.rangeClosed(1, 5)` dá os números, com o 5. Ímpares: 1, 3 e 5. Quadrados: 1, 9 e 25.
```java
int soma = IntStream.rangeClosed(1, 5)
        .filter(n -> n % 2 != 0)
        .map(n -> n * n)
        .sum();
```
**Resposta.** 35.

### 4. Do laço para o fluxo
**Enunciado.** Reescreva com um fluxo:
```java
List<String> caros = new ArrayList<>();
for (Venda v : vendas) {
    if (v.centavos() > 1000) {
        caros.add(v.produto());
    }
}
```
**Resolução.** O `if` é um `filter`. O que entra na lista não é a venda, e sim o produto: um `map`. O `add` é a etapa final.

**Resposta.** `vendas.stream().filter(v -> v.centavos() > 1000).map(Venda::produto).toList()`. Há uma diferença: a lista do `toList` não aceita mudanças. Se precisar mudar depois, use `collect(Collectors.toCollection(ArrayList::new))`.

### 5. Quantos foram olhados?
**Enunciado.** De 3, 8, 12, 15 e 20, um fluxo faz `.filter(n -> n > 10).findFirst()`. Qual é a resposta, e quantos números passaram pelo filtro?

**Resolução.** O 3 e o 8 são olhados e recusados. O 12 passa, e o `findFirst` já tem o que queria.

**Resposta.** 12, com 3 números olhados. O 15 e o 20 ficaram de fora.

## Agrupar e responder

### 6. Palavras por tamanho
**Enunciado.** Agrupe "sol", "mar", "lua", "nuvem", "vento" e "céu" pelo tamanho. Depois, troque as listas pela quantidade.

**Resolução.** A chave é `String::length`. A primeira pergunta usa a forma mais simples. A segunda acrescenta o que fazer com o grupo: contar.
```java
palavras.stream().collect(Collectors.groupingBy(String::length));
palavras.stream().collect(Collectors.groupingBy(String::length, Collectors.counting()));
```
**Resposta.** Primeiro, 3 com [sol, mar, lua, céu] e 5 com [nuvem, vento]. Depois, 3 com 4 e 5 com 2.

### 7. O menor que talvez não exista
**Enunciado.** Escreva um método que devolve a menor nota abaixo de 7, ou -1 se todos passaram. Teste com 8, 5 e 10, e com nenhuma nota.

**Resolução.** O `min` de um fluxo de `int` devolve um `OptionalInt`. O `orElse` dá a reserva.
```java
static int menorAbaixoDeSete(int[] notas) {
    return Arrays.stream(notas).filter(n -> n < 7).min().orElse(-1);
}
```
**Resposta.** 5 e -1. Se -1 pudesse ser uma nota, seria melhor devolver o próprio `OptionalInt`.

### 8. Listas dentro de listas
**Enunciado.** Cada pedido tem uma lista de produtos: o primeiro tem "caneta" e "lápis", o segundo não tem nada, e o terceiro tem "caneta". Quais produtos foram pedidos, sem repetir?

**Resolução.** Um `map` daria três listas. O `flatMap` abre cada uma e põe os itens no mesmo fluxo.
```java
pedidos.stream().flatMap(p -> p.produtos().stream()).distinct().toList();
```
**Resposta.** `[caneta, lápis]`. O pedido vazio não atrapalha.

## Cuidados

### 9. O que não compila?
**Enunciado.** Qual destas o Java recusa? Por quê?
```java
int limite = 10;
Predicate<Integer> a = n -> n > limite;   // 1
limite = 20;                              // 2
Runnable b = () -> System.out.println(1); // 3
```
**Resolução.** A lambda da linha 1 leva uma cópia do `limite`. Isso só é aceito se ele nunca mudar, e a linha 2 muda.

**Resposta.** O erro aparece na linha 1, e a culpa é da 2. A linha 3 está certa. Para consertar, crie outra variável em vez de mudar o `limite`.

### 10. O ponto de partida da conta
**Enunciado.** Quanto dá, com 100 e 200: a) `reduce(0, Integer::sum)` b) `reduce(1000, Integer::sum)`? E c) um fluxo vazio, com `reduce(1, (x, y) -> x * y)`?

**Resolução.** O primeiro valor é de onde a conta parte. Ele deve ser neutro: 0 para somar, 1 para multiplicar. Com 1000, a resposta sai 1000 a mais. E, num fluxo dividido em partes para rodar em paralelo, os 1000 entrariam uma vez em cada parte.

**Resposta.** 300, 1300 e 1. A segunda está errada para uma soma.

### 11. A ordem dos descontos
**Enunciado.** Um produto custa R$ 100,00. Há 20% de desconto e um cupom de R$ 5,00. Quanto se paga em cada ordem?

**Resolução.** Em centavos: cupom primeiro, 10.000 - 500 = 9.500, e 80% disso é 7.600. Porcentagem primeiro, 8.000, e menos 500 dá 7.500.

**Resposta.** R$ 76,00 com o cupom antes, e R$ 75,00 com a porcentagem antes. O `depois` do capítulo deixa a ordem escrita no código, onde dá para conferir.

### 12. Aprovados e reprovados
**Enunciado.** Ana tirou 8, Bia tirou 5 e Caio tirou 7. Separe os nomes de quem tem 7 ou mais dos outros.

**Resolução.** A pergunta é de sim ou não: `partitioningBy`. Quero os nomes, e não os alunos, então junto um `mapping`.
```java
Map<Boolean, List<String>> grupos = alunos.stream().collect(Collectors.partitioningBy(
        a -> a.nota() >= 7, Collectors.mapping(Aluno::nome, Collectors.toList())));
```
**Resposta.** `true` com [Ana, Caio] e `false` com [Bia]. Se todos passassem, o grupo `false` existiria, vazio.
