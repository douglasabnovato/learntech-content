# Cinco perguntas antes de mexer: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Mais um destino, o mesmo programa
No Python, o programa só escreve a mensagem de registro. Quem a leva para um arquivo, para a tela ou para um e-mail são peças chamadas *handlers*, que se acrescentam com `addHandler()`.

**O que fazer:** antes de criar um `if` para cada destino, veja se a biblioteca já aceita peças. Se aceita, escreva só a peça nova e ligue-a na partida do programa.

**Fonte:** [Python, guia de registro de eventos](https://docs.python.org/pt-br/3/howto/logging.html#handlers)
## 2. A lista que não aceita itens
Em Java, `List.of` cria uma lista que não se altera. Ela tem o método `add`, como toda lista, mas chamá-lo dá sempre erro. O manual avisa: `add` pode não ser aceito por todas.

**O que fazer:** recebeu uma lista de fora? Não a altere: crie a sua, com uma cópia. E, nas suas funções, escreva se a lista devolvida pode ser mudada.

**Fonte:** [Java 21, List (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html)
## 3. A interface que ninguém trocou
**Exemplo nosso, inventado:** o projeto tinha uma interface para o relógio, com uma peça só, criada “para o futuro”. Dois anos depois, continuava uma. Quem chegava abria dois arquivos para achar uma linha.

**O que fazer:** procure interfaces com uma peça só. Se nem o teste usa uma segunda, apague a interface. Criar outra vez, quando precisar, leva minutos.
