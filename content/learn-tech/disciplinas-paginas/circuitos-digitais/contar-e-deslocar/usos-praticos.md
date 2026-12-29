# Contar e deslocar: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O dia em que a semana voltou a zero
O sinal do GPS diz em que **semana** se está, com **dez bits**. Dez bits vão até 1.023, e depois volta a zero: a cada 1.024 semanas, ou perto de 19,6 anos.

Aconteceu em agosto de 1999 e em abril de 2019. O aparelho que não foi feito para isso pode parar, ou achar que voltou cerca de 20 anos no tempo. O contador não estragou. Ele deu a volta, como todo contador dá.

**Fonte:** [A volta da semana do GPS, Wikipédia](https://en.wikipedia.org/wiki/GPS_week_number_rollover), em inglês

## 2. O teste que esperava 49 dias
**Exemplo nosso.** Um aparelho contava milésimos de segundo em 32 bits, e dava a volta em 49 dias. Ninguém ia esperar isso na bancada. Mandaram o contador começar perto do fim, e a virada aconteceu em dez segundos. O defeito apareceu na primeira tarde.

## 3. O número que não existia
**Exemplo nosso.** Um painel lia um contador em fila e disparava quando via 4. Às vezes disparava de 7 para 8. O 4 passava por ali, por um instante. Trocaram o contador por um em que todos os bits viram juntos.
