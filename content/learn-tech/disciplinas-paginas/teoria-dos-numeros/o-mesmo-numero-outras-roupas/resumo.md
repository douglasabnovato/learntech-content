# O mesmo número, outras roupas

Some os algarismos de 8.523: dá 18. É múltiplo de 9, então 8.523 também é. Por que isso funciona com 9, e não com 7? A resposta está em como escrevemos os números, e não nos números.

**Antes de começar:** divisão com resto, do [capítulo 2](/disciplinas/teoria-dos-numeros/o-que-sobra).

## A ideia central: cada casa vale uma potência
8.523 quer dizer 8 × 10³ + 5 × 10² + 2 × 10 + 3. O 10 é uma escolha. Com qualquer b a partir de 2, todo natural se escreve de **um jeito só** com algarismos de 0 a b − 1.

**Como achar:** divida por b e guarde o resto. Divida o quociente. Repita até dar 0. Os restos, **de baixo para cima**, são os algarismos. O resto é um só em cada passo, e por isso a escrita é uma só.

## Exemplo completo: 156 em três bases

| Base 2 | Base 7 | Base 16 |
|---|---|---|
| 10011100 | 312 | 9C |

Base 7: 156 = 7 × 22 + **2**; 22 = 7 × 3 + **1**; 3 = 7 × 0 + **3**. De baixo para cima: 312. Confira: `3 * 7^2 + 1 * 7 + 2` = `156`.

De 2 para 16 não é preciso conta: junte de quatro em quatro. 1001 é 9, e 1100 é 12, que se escreve C. Dá certo porque 16 é 2⁴.

A [demonstração](/laboratorio/o-mesmo-numero-outras-roupas) troca o 156 de base e tira os noves e os onzes de um número, casa por casa.

## Os critérios
O truque é o resto de 10, 100, 1.000…

| Por | Olhe | Porque |
|---|---|---|
| 2, 5 | o último algarismo | 10 é múltiplo |
| 4 | os dois últimos | 100 é múltiplo |
| 8 | os três últimos | 1.000 é múltiplo |
| **3, 9** | a **soma** dos algarismos | 10 = 9 + 1, 100 = 99 + 1, 1.000 = 999 + 1 |
| 11 | a soma **alternada** | 10 é 11 − 1, 100 é 99 + 1, 1.001 é 11 × 91 |

**O do 9, com um exemplo.** 8.523 = 8 × (999 + 1) + 5 × (99 + 1) + 2 × (9 + 1) + 3. Tire o que é múltiplo de 9. Sobra 8 + 5 + 2 + 3. O número e a soma têm o **mesmo resto** por 9. O critério dá até o resto, e não só "sim" ou "não".

**O do 11.** Da direita para a esquerda, alterne os sinais. Em 9.273: 3 − 7 + 2 − 9 = −11. **É múltiplo**: `9273` = `11 * 843`.

Em outra base, os critérios mudam: na base 16, a soma dos algarismos testa o **15**. No [capítulo 7](/disciplinas/teoria-dos-numeros/a-conta-do-relogio), tudo isto cabe em uma linha.

## Passo a passo: trocar de base
1. Divida pela base nova. Guarde o resto.
2. Continue com o quociente, até 0.
3. Leia os restos de baixo para cima.
4. Resto de 10 ou mais? Use letras: A é 10, B é 11…
5. Volte: some algarismo × potência. Bateu?

## Para fazer hoje
Escreva a sua idade em base 2 e em base 16.
