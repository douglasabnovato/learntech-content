# O atalho: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O contador que voltou ao zero
O Prometheus, um programa que vigia servidores, tem a função `increase`: quanto um contador cresceu num período. Parece ser só a leitura final menos a inicial. Mas, quando o servidor reinicia, o contador volta ao zero, e a subtração pura daria negativo.

O manual diz que a função se ajusta sozinha a essas quebras. Diz também que ela só deve ser usada com contadores, e que o resultado pode sair quebrado, porque ela estica a conta até cobrir o período inteiro.

Um exemplo nosso: o contador foi de 980 a 1.000, reiniciou e chegou a 30. A subtração direta dá −950. Por pedaços, são 20 antes e 30 depois: 50.

**Fonte:** manual do Prometheus, [funções de consulta](https://prometheus.io/docs/prometheus/latest/querying/functions/), em inglês.

## 2. O total de qualquer período, sem somar
**Exemplo nosso.** Uma loja guarda, em cada dia, o total vendido **até** ali: 120, 200, 350, 410 e 560. Quanto se vendeu do dia 3 ao dia 5?

Basta o acumulado do fim menos o de antes do começo: 560 menos 200, ou seja, 360. Para um ano inteiro, também são duas leituras e uma subtração. O erro comum é subtrair o próprio dia 3: a venda dele some da conta.

## 3. O hidrômetro trocado no meio do mês
**Exemplo nosso.** A leitura anterior era 4.812. No dia 20, com o marcador em 4.820, a companhia trocou o aparelho. No fim do mês, o novo marcava 5.

O sistema fez 5 menos 4.812 e travou. O atalho só vale onde não há quebra. São dois trechos: 8 no aparelho antigo e 5 no novo. O consumo foi de 13 metros cúbicos.
