# Achar um texto: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

As posições são contadas do zero.

## Força bruta

### 1. Contar comparações
**Enunciado.** Procure `PAGA` em `PAPAGAIO`, até o fim do texto. Quantas comparações são feitas?

**Resolução.** O padrão cabe nas posições de 0 a 4.

| Posição | Letras do texto | Comparações |
|---|---|---|
| 0 | PAPA | 3: falha no P, que deveria ser G |
| 1 | APAG | 1 |
| 2 | PAGA | 4: achou |
| 3 | AGAI | 1 |
| 4 | GAIO | 1 |

**Resposta:** 10 comparações. O padrão está na posição 2.

### 2. O pior caso
**Enunciado.** O texto tem 1.000 letras A, e o padrão tem 9 letras A e um B. Quantas comparações são feitas?

**Resolução.** O padrão cabe em 1.000 − 10 + 1 = 991 posições. Em todas, a falha só aparece na décima letra.

**Resposta:** 991 · 10 = 9.910.

## KMP

### 3. Montar a tabela
**Enunciado.** Monte a tabela de prefixos do KMP para o padrão `AABAAAB`.

**Resolução.**

| Trecho | Maior começo que é fim | Valor |
|---|---|---|
| A | nenhum | 0 |
| AA | A | 1 |
| AAB | nenhum | 0 |
| AABA | A | 1 |
| AABAA | AA | 2 |
| AABAAA | AA | 2 |
| AABAAAB | AAB | 3 |

**Resposta:** 0, 1, 0, 1, 2, 2, 3. No sexto, o programa tenta 3, falha, cai para 1 e chega a 2.

### 4. Usar a tabela
**Enunciado.** Procure `COCADA` em `COCO COCADA`. Quantas casas o padrão anda na primeira falha?

**Resolução.** A tabela é 0, 0, 1, 0, 0, 0. `COC` casa, e o quarto falha: O não é A. Casaram 3 letras, e a tabela diz 1. O padrão anda 3 − 1 = 2 casas, e o O é comparado de novo, agora com o O do padrão.

**Resposta:** 2 casas. No fim, o padrão é achado na posição 5, com 13 comparações.

### 5. Ocorrências que se cruzam
**Enunciado.** Onde está `ARA` em `ARARAQUARA`? O que o KMP faz depois de achar a primeira?

**Resolução.** Depois de achar, ele usa a última casa da tabela, que é 1: o último A já serve de começo da próxima.

**Resposta:** nas posições 0, 2 e 7.

## Horspool

### 6. Montar a tabela
**Enunciado.** Monte a tabela de saltos do Horspool para o padrão `CASACO`.

**Resolução.** As posições são de 0 a 5, e a última não conta. O salto é 5 menos a última posição em que a letra aparece. O C aparece na 0 e na 4: vale a 4. O A aparece na 1 e na 3: vale a 3. O S está na 2.

**Resposta:** C = 1, A = 2, S = 3 e todas as outras = 6, até o O.

### 7. Buscar
**Enunciado.** Com o Horspool, procure `TARU` em `TARTARUGA`. Quantas comparações ele faz?

**Resolução.** Os saltos são T = 3, A = 2, R = 1 e outras = 4.
1. Na posição 0, a última letra da janela é T, e o padrão termina em U. O salto do T é 3.
2. Na posição 3, a janela é TARU. As 4 letras são iguais.
3. O U só aparece no fim do padrão, e o salto dele é 4. O padrão não cabe mais.

**Resposta:** posição 3, com 5 comparações.

### 8. Quando ele perde
**Enunciado.** O texto tem 10 letras A, e o padrão é `BAAA`. Quantas comparações o Horspool faz?

**Resolução.** Ele compara de trás para a frente: três A iguais e, por último, o B, que falha. O salto do A é 1. São 7 posições, com 4 comparações em cada uma.

**Resposta:** 28, o mesmo que o pior caso da força bruta.

## Shift-And e Rabin-Karp

### 9. Os bits
**Enunciado.** Procure `OCO` em `COCO` com o Shift-And. Escreva o estado depois de cada letra, da primeira casa para a última.

**Resolução.** A máscara do O é 1 0 1, e a do C é 0 1 0.

| Letra | Depois de deslocar e ligar o primeiro | Estado |
|---|---|---|
| C | 1 0 0 | 0 0 0 |
| O | 1 0 0 | 1 0 0 |
| C | 1 1 0 | 0 1 0 |
| O | 1 0 1 | 1 0 1 |

**Resposta:** a última casa liga na posição 3 do texto. O padrão começa na 3 − 3 + 1 = 1.

### 10. Coincidência
**Enunciado.** Procure 25 em 1825, com restos da divisão por 7. Em que janelas é preciso conferir os algarismos?

**Resolução.** O resto de 25 é 4. As janelas são 18, com resto 4; 82, com resto 5; e 25, com resto 4.

**Resposta:** em duas. Na primeira, é coincidência. Na terceira, achou.

### 11. A janela anda
**Enunciado.** No exercício 10, calcule o resto do 82 a partir do resto do 18, sem usar o número 82.

**Resolução.** Sai o 1, que vale 10, e entra o 2: (4 − 10) · 10 + 2 = −58. Somando 9 · 7 = 63, dá 5.

**Resposta:** 5. Em C++, o resto de um número negativo é negativo ou zero. Por isso, o código soma antes de tirar.

### 12. Achar o erro
**Enunciado.** Este trecho funciona com textos sem acento e pode falhar com acento. Por quê?
```cpp
inicio += salto[texto[inicio + m - 1]];
```

**Resposta.** Em muitos computadores, `char` vai de −128 a 127. Uma letra com acento usa valores acima de 127, que viram negativos, e o índice sai do vetor. O certo é converter antes: `salto[static_cast<unsigned char>(texto[inicio + m - 1])]`.

## Sunday

### 13. Montar a tabela
**Enunciado.** Monte a tabela de saltos do Sunday para `BACON`. Compare com a do Horspool.

**Resolução.** No Sunday, o salto é a distância da letra até a casa **depois** do fim. No Horspool, até a última letra, que fica de fora.

| Letra | B | A | C | O | N | outras |
|---|---|---|---|---|---|---|
| Sunday | 5 | 4 | 3 | 2 | 1 | 6 |
| Horspool | 4 | 3 | 2 | 1 | 5 | 5 |

**Resposta:** sem letras repetidas, cada salto do Sunday é um a mais, menos o da última letra. O N vale 1 no Sunday e 5 no Horspool.

### 14. Buscar
**Enunciado.** Procure `BACON` em `BANANA COM BACON` com o Sunday. Em que posições o padrão para?

**Resolução.** As posições contam do zero, e a janela tem 5 letras.

| Começo | Janela | Letra seguinte | Salto |
|---|---|---|---|
| 0 | `BANAN` | A | 4 |
| 4 | `NA CO` | M | 6 |
| 10 | ` BACO` | N | 1 |
| 11 | `BACON` | não há | |

**Resposta:** 0, 4, 10 e 11, onde achou. São 4 paradas. A força bruta passaria por 12.
