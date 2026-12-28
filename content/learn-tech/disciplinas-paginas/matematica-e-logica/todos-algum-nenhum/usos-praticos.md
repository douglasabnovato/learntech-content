# Todos, algum, nenhum: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O vazio que aprova
A página da MDN explica que o `every` do JavaScript age como o “para todo” da matemática. Numa lista vazia, ele devolve verdadeiro.

**O que fazer:** se a tela diz “todos conferidos”, teste antes se há algum item. Mostre o número junto: “12 de 12 conferidos”.

**Fonte:** [MDN, every (em inglês)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every)
## 2. A lista com um valor desconhecido
No PostgreSQL, `NOT IN` com um valor nulo na lista, e nenhum igual ao procurado, não dá verdadeiro: dá nulo. O manual avisa que isso pode surpreender. Numa consulta, a linha some, sem erro nenhum.

**O que fazer:** tire os nulos da lista antes, ou use `NOT EXISTS`. Teste a consulta com um nulo de propósito.

**Fonte:** [PostgreSQL, comparar com listas (em inglês)](https://www.postgresql.org/docs/current/functions-comparisons.html)
## 3. Não provado não é falso
Na linguagem Prolog, o operador `\+` é verdadeiro quando não se consegue provar o objetivo. O manual do SWI-Prolog separa isso de uma negação forte, que seria saber que é falso.

**O que fazer:** numa busca sem resultado, escreva “não encontramos este cadastro”, e não “esta pessoa não existe”. Ofereça outro jeito de procurar.

**Fonte:** [SWI-Prolog, negação (em inglês)](https://www.swi-prolog.org/pldoc/man?predicate=%5C%2B/1)
