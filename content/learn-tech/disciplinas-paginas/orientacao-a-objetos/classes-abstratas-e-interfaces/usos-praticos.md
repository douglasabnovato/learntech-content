# Classes abstratas e interfaces: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Uma lista nova com dois métodos
O Java traz a classe abstrata `AbstractList`. Para criar uma lista que só se lê, basta herdar dela e escrever dois métodos: `get`, que entrega um item, e `size`, que diz quantos há. O laço, a busca e a comparação já vêm prontos.
```java
class Pares extends AbstractList<Integer> {
    @Override public Integer get(int i) { return 2 * Objects.checkIndex(i, 5); }
    @Override public int size() { return 5; }
}
// new Pares() se comporta como a lista 0, 2, 4, 6, 8
```
É o roteiro na mãe, como o `nome()` do `Ingresso`. Para uma lista que muda, a documentação pede mais métodos.

**Fonte:** documentação do Java 21, [AbstractList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/AbstractList.html)

## 2. Trocar de banco de dados sem trocar o programa
Para falar com um banco, o Java define interfaces, como `Connection` e `Driver`. Quem faz o banco escreve as classes que cumprem o contrato. A documentação de `Driver` diz que todo driver precisa implementar essa interface.

O seu programa pede uma `Connection` e não sabe qual classe chegou. É o caixa do teatro: ele conhece o contrato, e não quem cumpre.

**Fonte:** documentação do Java 21, [java.sql.Driver](https://docs.oracle.com/en/java/javase/21/docs/api/java.sql/java/sql/Driver.html)

## 3. Um método novo numa interface antiga
A interface `List` é de 1998, da versão 1.2, e muita gente escreveu classes que a cumprem. No Java 8, ela ganhou o método `sort`. Se ele fosse só mais uma promessa, todas essas classes deixariam de compilar.

A saída foi o `default`: o método já veio pronto. A lista antiga ganhou o `sort` sem mudar uma linha, e quem quis trocou por um mais rápido.

**Fonte:** documentação do Java 21, [List.sort](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html#sort(java.util.Comparator)), com o "Since: 1.8"
