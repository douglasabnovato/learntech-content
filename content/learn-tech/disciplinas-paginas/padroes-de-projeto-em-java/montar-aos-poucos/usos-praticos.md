# Montar aos poucos, copiar o pronto: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O texto montado por partes
O `StringBuilder` do Java junta pedaços com `append` e entrega o texto no fim. Cada `append` devolve o próprio objeto, e por isso as chamadas se encadeiam.

**O que fazer:** para juntar muitos pedaços dentro de um laço, use um `StringBuilder`. Para dois ou três pedaços, o sinal de mais é mais claro.

**Fonte:** [Java 21, StringBuilder (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuilder.html)
## 2. Copiar campo por campo
Em Java, `clone()` copia cada campo do objeto. Só funciona em classe que declara `Cloneable`; nas outras, dá erro. Uma lista guardada num campo continua dividida entre o original e a cópia.

**O que fazer:** escreva um método próprio, como `copia()`, e copie também as listas de dentro. Depois mude a cópia e confira se o original ficou igual.

**Fonte:** [Java 21, Cloneable (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Cloneable.html)
## 3. Três sim e não em seguida
**Exemplo nosso, inventado:** uma chamada terminava em `true, false, true`. Alguém trocou dois deles, e os clientes de um mês inteiro ficaram sem recibo.

**O que fazer:** procure chamadas com dois ou mais `true` e `false` seguidos. Troque por partes com nome, e confira tudo num passo final.
