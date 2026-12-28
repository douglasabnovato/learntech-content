# Dividir o trabalho entre os objetos: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Ler um arquivo grande sem ir ao disco a cada letra
Em Java, o `BufferedReader` não sabe abrir arquivo. Ele recebe outro leitor no construtor, pede a ele um bloco de letras por vez e guarda o que sobrou:
```java
BufferedReader r = new BufferedReader(new FileReader("lista.txt"));
```
É a forma da `ComTeto`: pede ao de dentro e acrescenta uma coisa só. Serve para qualquer leitor, seja de arquivo ou de rede. A documentação recomenda pôr o `BufferedReader` por fora dos leitores em que cada leitura custa caro.

**Fonte:** documentação do Java 21, [BufferedReader](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/BufferedReader.html)

## 2. Uma linguagem que delega com uma palavra
Repassar dez pedidos em Java são dez métodos escritos à mão. Em Kotlin, a palavra `by` faz isso:
```kotlin
class Derivada(b: Base) : Base by b
```
O compilador cria todos os métodos do contrato `Base`, e cada um repassa o pedido a `b`. Você escreve só os que quer mudar. A documentação avisa do mesmo cuidado deste capítulo: o objeto de dentro não enxerga os métodos que você trocou.

**Fonte:** documentação do Kotlin, [Delegation](https://kotlinlang.org/docs/delegation.html)

## 3. Um aviso automático de dependência demais
O PMD lê código Java e aponta problemas. Uma das regras dele, `CouplingBetweenObjects`, conta quantos tipos diferentes uma classe usa em campos, variáveis e retornos. O limite que vem pronto é 20.

O número não diz que a classe está errada. Diz onde olhar primeiro num programa grande.

**Fonte:** documentação do PMD, [regras de projeto para Java](https://docs.pmd-code.org/latest/pmd_rules_java_design.html)
