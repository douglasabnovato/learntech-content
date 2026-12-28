# Introdução à ordenação: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Ordenar por duas chaves, em Python
A ordenação do Python é estável, e a documentação garante isso. Assim, dá para ordenar por partes: primeiro pela chave **menos** importante e, depois, pela mais importante. Quem empata na segunda continua na ordem da primeira.

É o que o exercício 11 faz com turma e nota.

O algoritmo se chama **Timsort** e aproveita os trechos que já estão em ordem, uma vantagem que também vimos na inserção.

**Fonte:** [Python, técnicas de ordenação](https://docs.python.org/3/howto/sorting.html)

## 2. A inserção dentro do `std::sort`
No compilador GCC, o `std::sort` não usa um método só:

1. divide o vetor em partes, como o Quicksort;
2. se a divisão for ruim por muito tempo, muda para uma **heap**, como a do [capítulo 9](/disciplinas/estrutura-de-dados-1/heaps);
3. **para de dividir** quando a parte tem 16 valores ou menos, e termina com a **inserção**.

O método "lento" ganha nos pedaços pequenos porque é simples e porque, ali, cada valor já está perto do lugar final. Essa explicação é nossa: o código não traz o motivo.

O padrão do C++ não obriga ninguém a fazer assim. Outro compilador pode usar outra receita.

**Fonte:** [GCC, `stl_algo.h`](https://github.com/gcc-mirror/gcc/blob/master/libstdc%2B%2B-v3/include/bits/stl_algo.h)

## 3. Quando não cabe na memória: PostgreSQL
Um banco de dados ordena para responder a um `ORDER BY`. No PostgreSQL, a opção `work_mem` limita a memória de cada ordenação. O valor padrão é 4 MB. Se os dados passam do limite, ele usa **arquivos temporários no disco**: é a ordenação externa.

O comando `EXPLAIN ANALYZE` mostra o método usado e se ele coube na memória.

**Fontes:** [PostgreSQL, consumo de recursos](https://www.postgresql.org/docs/current/runtime-config-resource.html) e [PostgreSQL, como usar o EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
