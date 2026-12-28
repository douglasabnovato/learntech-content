# Funções como valores e fluxos: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Procurar num arquivo que não cabe na memória
Um registro de servidor pode ter gigabytes. O `Files.lines` devolve um fluxo de linhas que lê o arquivo aos poucos, à medida que o fluxo anda. O `readAllLines` poria tudo numa lista.
```java
try (Stream<String> linhas = Files.lines(Path.of("servidor.log"))) {
    long erros = linhas.filter(l -> l.contains("ERRO")).count();
}
```
Este fluxo segura um arquivo aberto. Por isso, ele fica dentro de um `try` com recurso, do [capítulo 5](/disciplinas/orientacao-a-objetos/excecoes). Um fluxo de lista não precisa disso.

**Fontes:** documentação do Java 21, [Files.lines](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html) e [Stream](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html)

## 2. Um relatório por cidade ou por departamento
A documentação do Java usa dois casos que aparecem em qualquer empresa: funcionários por departamento e sobrenomes por cidade, com as cidades em ordem. O segundo usa a forma de três partes:
```java
Map<Cidade, Set<String>> nomes = pessoas.stream().collect(
        groupingBy(Pessoa::cidade, TreeMap::new, mapping(Pessoa::sobrenome, toSet())));
```
Se os dados estão num banco e são muitos, deixe o banco agrupar, com o `GROUP BY`. Trazer um milhão de linhas para somar aqui custa caro.

**Fonte:** documentação do Java 21, [Collectors](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html). O exemplo foi adaptado.

## 3. O aviso sobre mudar coisas de dentro do fluxo
A cena "tirar da lista enquanto passa por ela" está na documentação: a função que você entrega ao fluxo não deve mudar a origem dos dados. O mesmo texto desaconselha juntar resultados numa lista de fora, com `forEach(lista::add)`. Num fluxo dividido entre threads, itens podem se perder.

O jeito certo é pedir a lista ao fluxo, com `toList()`.

**Fonte:** documentação do Java 21, [java.util.stream](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html)
