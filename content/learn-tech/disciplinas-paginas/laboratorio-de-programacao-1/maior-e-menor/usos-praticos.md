# Maior e menor: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O jeito em pares está na biblioteca do C++
A função `std::minmax_element` devolve o menor e o maior de uma vez. A documentação promete, para n valores, no máximo 3(n − 1)/2 comparações, arredondado para baixo. É o mesmo número deste capítulo: 4 para 4 valores, 6 para 5 e 1.498 para 1.000.

Chamar `min_element` e depois `max_element` faria n − 1 comparações em cada uma.

**Fonte:** cppreference, [std::minmax_element](https://en.cppreference.com/w/cpp/algorithm/minmax_element)

## 2. Pular pedaços de uma tabela enorme
Uma tabela de vendas tem milhões de linhas, gravadas em blocos. O índice BRIN do PostgreSQL pode guardar só o menor e o maior valor de cada grupo de blocos. Ao procurar as vendas de maio, o banco pula os grupos em que maio não cabe entre o menor e o maior.

O índice fica pequeno, porque são dois valores por grupo. Funciona bem quando a tabela já está quase em ordem, como a de vendas por data.

**Fonte:** documentação do PostgreSQL, [BRIN Indexes](https://www.postgresql.org/docs/current/brin.html)

## 3. Pôr medidas na mesma escala
Um programa que aprende com exemplos recebe idade, de 0 a 100, e salário, em milhares. Sem cuidado, o salário pesa mais, só porque o número é maior. Uma saída é levar tudo para a mesma faixa:

(valor − menor) ÷ (maior − menor)

O menor vira 0, e o maior vira 1. A classe `MinMaxScaler`, da biblioteca scikit-learn, faz essa conta. O programa `escala.c` também, de 0 a 100, e trata o caso em que todos são iguais.

**Fonte:** documentação do scikit-learn, [MinMaxScaler](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.MinMaxScaler.html)
