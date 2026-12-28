# Objetos que trabalham juntos: usos práticos

As fontes foram lidas em 25/12/2026.

## 1. A lista que avisa quando você mexe na hora errada
Se a lista muda no meio de um `for (Faixa f : faixas)`, o `ArrayList` tenta parar o programa com `ConcurrentModificationException`. É de propósito: a documentação explica que é melhor falhar logo do que seguir com um resultado imprevisível.

Mas ela também avisa que esse aviso **não é garantido**. Serve para achar defeitos, e o programa não pode depender dele. Para tirar itens, use o `removeIf`.

**Fonte:** documentação do Java 21, [ArrayList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) e [Collection.removeIf](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collection.html)

## 2. Copiar antes de entregar é regra de segurança
O guia de programação segura da Oracle tem uma regra só para isso, a 6-2: se um método devolve um objeto interno que pode mudar, quem recebe pode mudar o estado do seu. A recomendação é devolver uma cópia, a não ser que a intenção seja mesmo dividir.

A regra 6-3 diz o mesmo para a entrada: copie o que recebeu. Uma lista passada ao construtor continua nas mãos de quem a passou.

**Fonte:** Oracle, [Secure Coding Guidelines for Java SE](https://www.oracle.com/java/technologies/javase/seccodeguide.html), regras 6-2 e 6-3

## 3. Listas que não mudam já vêm prontas
`List.of("a", "b")` cria uma lista que não aceita mudanças, e `List.copyOf(outra)` copia uma que já existe. Chamar `add`, `set` ou `remove` nelas causa `UnsupportedOperationException`.

A documentação faz a mesma ressalva do exercício 12: se os itens puderem mudar, a lista parece mudar também. E nenhuma das duas aceita `null`.

**Fonte:** documentação do Java 21, [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html), na parte "Unmodifiable Lists"
