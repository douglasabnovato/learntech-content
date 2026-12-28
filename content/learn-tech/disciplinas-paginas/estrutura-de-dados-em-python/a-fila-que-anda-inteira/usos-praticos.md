# A fila que anda inteira: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O aviso está na documentação
A documentação do Python avisa: as listas são boas para operações rápidas que não mudam o tamanho. Tirar do começo, com `pop(0)`, ou pôr no começo, com `insert(0, v)`, move a memória dos outros itens.

**O que fazer:** procure `pop(0)` e `insert(0` nos seus programas. Se estiverem dentro de uma repetição e a lista puder ficar grande, experimente um `deque`. Se o programa pula para o meio, fique com a lista.

**Fonte:** [Python, a caixa deque](https://docs.python.org/3/library/collections.html#collections.deque)
## 2. O espaço que sobra de propósito
As perguntas frequentes do Python contam como a lista é feita: uma fileira contínua de referências. Quando ela precisa crescer, o Python reserva espaço a mais, para que as próximas entradas não peçam outra mudança.

**O que fazer:** junte os itens com `append`, e não com `lista = lista + [x]`. Só o primeiro aproveita essa folga.

**Fonte:** [Python, como as listas são feitas](https://docs.python.org/3/faq/design.html#how-are-lists-implemented-in-cpython)
## 3. A mais nova em cima
**Exemplo nosso:** um programa lia 200 mil linhas e punha cada uma no começo da lista, para a mais nova aparecer primeiro. Demorava, e dobrar o arquivo quadruplicava a espera. Com `append` e um `reverse()` no fim, o tempo deixou de incomodar.

**O que fazer:** quando a ordem final for ao contrário, monte pelo fim e vire uma vez só.
