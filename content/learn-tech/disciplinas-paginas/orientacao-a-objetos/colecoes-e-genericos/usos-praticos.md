# Coleções e genéricos: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Lembrar só do que foi usado há pouco
Um programa guarda na memória as últimas respostas, para não buscar de novo. Se guardar tudo, a memória acaba. O `LinkedHashMap` já vem preparado: pode manter a ordem de uso e tirar o mais antigo sozinho.
```java
Map<String, String> ultimas = new LinkedHashMap<>(16, 0.75f, true) {
    @Override
    protected boolean removeEldestEntry(Map.Entry<String, String> maisAntigo) {
        return size() > 100;
    }
};
```
O `true` pede a ordem de uso, e não a de chegada. A documentação diz que esse mapa serve bem para isso, com o nome de *LRU cache*.

**Fonte:** documentação do Java 21, [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)

## 2. O aviso sobre mudar o que está no conjunto
A cena "mudar um objeto que está no conjunto" não é um caso raro. A documentação de `Set` avisa: se um objeto do conjunto muda de um jeito que afeta o `equals`, o comportamento não é definido. Ou seja, o conjunto pode responder qualquer coisa.

Na prática, use como chave textos, números, datas e `record` com campos que não mudam.

**Fonte:** documentação do Java 21, [Set](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Set.html)

## 3. O primeiro e o último, com o mesmo nome em todas
Até o Java 20, pegar o último item mudava de coleção para coleção: `lista.get(lista.size() - 1)` numa, `getLast()` noutra, e no `LinkedHashSet` só percorrendo tudo. O Java 21 criou a interface `SequencedCollection`, com `getFirst`, `getLast` e `reversed`, e as coleções que têm ordem passaram a cumpri-la.

É o [capítulo 4](/disciplinas/orientacao-a-objetos/classes-abstratas-e-interfaces) aplicado às coleções: um contrato novo, com métodos prontos, para classes que já existiam.

**Fonte:** [JEP 431: Sequenced Collections](https://openjdk.org/jeps/431)
