# Herança e polimorfismo: usos práticos

As fontes foram lidas em 25/12/2026.

## 1. Um site em Java que responde a pedidos
Em servidores Java, uma página pode ser uma classe que herda de `HttpServlet`. A classe mãe recebe o pedido e descobre de que tipo ele é. A sua classe só troca o método que interessa: `doGet` para ler uma página, `doPost` para receber um formulário.

O servidor chama o método sem conhecer a sua classe. É a ideia do `recibo()`: a mãe manda no roteiro, e a filha preenche uma parte. A documentação avisa que quase nunca há motivo para trocar o método `service`, que é o roteiro.

**Fonte:** Jakarta Servlet 6.0, [HttpServlet](https://jakarta.ee/specifications/servlet/6.0/apidocs/jakarta.servlet/jakarta/servlet/http/HttpServlet.html)

## 2. Uma herança que o Java não recomenda usar
A classe `Stack`, a pilha antiga do Java, herda de `Vector`, que é uma lista. Por isso, ela aceita pôr e tirar no meio, como numa das cenas da [demonstração](/laboratorio/heranca-e-polimorfismo). A documentação dela recomenda usar outra coisa:
```java
Deque<Integer> pilha = new ArrayDeque<>();
```
A `Stack` continua lá. Uma herança errada é difícil de desfazer: quem já usa a classe conta com todos os métodos dela.

**Fonte:** documentação do Java 21, [Stack](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Stack.html)

## 3. O construtor que chama cedo demais
O cuidado com o construtor é uma regra do guia de segurança da Oracle, a 7-4: não chamar, no construtor, métodos que possam ser trocados. O objeto ainda não está pronto, e a referência para ele já saiu.

A própria especificação da linguagem traz um exemplo em que o mesmo método mostra 0 na primeira vez e 3 na segunda, como no exercício 9.

**Fonte:** Oracle, [Secure Coding Guidelines for Java SE](https://www.oracle.com/java/technologies/javase/seccodeguide.html), regra 7-4, e [especificação do Java 21, parte 12.5](https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html)
