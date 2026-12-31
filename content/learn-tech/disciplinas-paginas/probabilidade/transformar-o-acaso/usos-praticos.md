# Transformar o acaso: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Quando a inversa não ajuda
Fabricar um sorteio pela inversa da acumulada funciona para qualquer curva, **se** se souber calcular a inversa. A página dá a exponencial como exemplo e avisa sobre a normal: não existe fórmula fechada para a inversa dela.

A saída é outra conta para o mesmo fim, como a de Box e Muller, ou uma boa aproximação. A linguagem R, segundo a página, usa por padrão a inversa aproximada por polinômios. Quem usa a função pronta nem percebe, e o resultado é o mesmo sino.

**Fonte:** [Wikipedia, amostragem pela transformada inversa](https://en.wikipedia.org/wiki/Inverse_transform_sampling), em inglês

## 2. O jogo em que tudo chegava junto
**Exemplo nosso.** Num jogo de restaurante, os clientes chegavam com intervalos sorteados por igual, de 0 a 20 segundos. Parecia uma esteira. Passaram o sorteio pela conta da exponencial, com a mesma média de 10. Agora há momentos vazios e momentos de aperto, como num restaurante.

## 3. Dois guichês, um painel
**Exemplo nosso.** Uma repartição tinha um painel por guichê, um com 3 chegadas por hora, em média, e o outro com 2. Para decidir quantas cadeiras pôr na sala única, usaram um só molde, com média 5. Só vale porque as pessoas chegam sem combinar. Em dia de excursão, não vale.
