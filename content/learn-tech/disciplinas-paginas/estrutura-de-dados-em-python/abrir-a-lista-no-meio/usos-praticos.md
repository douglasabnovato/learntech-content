# Abrir a lista no meio: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A nota que vira letra
A documentação do `bisect` traz uma tabela de notas: de 90 em diante é A, de 80 a 89 é B, e assim por diante. Duas listas e uma linha de código fazem o trabalho de uma corrente de `if`.

**O que fazer:** ache no seu código uma corrente de `if` com faixas de números. Troque por limites em ordem. Aqui o 90 já é da faixa de cima, e por isso a função é `bisect_right`. Teste cada limite.

**Fonte:** [Python, exemplos do bisect](https://docs.python.org/3/library/bisect.html#examples)
## 2. O índice que entende faixas
No PostgreSQL, o índice criado por padrão é a árvore B. Segundo o manual, ela serve para igualdade e para faixas, em dados que podem ser postos em ordem: maior, menor, entre dois valores.

**O que fazer:** se uma busca por período está lenta, veja se a coluna da data tem índice. Meça a consulta com `EXPLAIN ANALYZE`, antes e depois: ele a executa de verdade, então use só com `SELECT`.

**Fonte:** [PostgreSQL, tipos de índice](https://www.postgresql.org/docs/current/indexes-types.html)
## 3. Cinco minutos em dois milhões
**Exemplo nosso:** um registro com 2 milhões de linhas estava numa lista, em ordem de hora. Para ver das 14h às 14h05, o programa lia tudo. Com duas buscas, uma para cada ponta, leu só o pedaço certo.

**O que fazer:** se os dados já chegam em ordem, aproveite: ache as pontas da faixa e pegue o que está entre elas. Se cada linha tem mais que a hora, diga ao `bisect` onde ela está, com `key=`.
