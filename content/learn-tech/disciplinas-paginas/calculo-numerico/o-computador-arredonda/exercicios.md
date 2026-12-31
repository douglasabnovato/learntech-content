# O computador arredonda: exercícios resolvidos

Onde o enunciado não disser, a base é 10. A máquina de brinquedo tem 3 algarismos e arredonda.

## Bases

### 1. Treze em binário
**Enunciado.** Escreva o número 13 na base 2, dividindo por 2 e guardando os restos.

**Resolução.** 13 = 8 + 4 + 1. Na base 2, fica **1101**.

### 2. Menor que um
**Enunciado.** Escreva 0,375 na base 2, multiplicando por 2 a parte depois da vírgula.

**Resolução.** Dobrando: 0,75; 1,5; 1,0. Os inteiros são 0, 1 e 1: **0,011**.

### 3. De volta para a base 10
**Enunciado.** O número 101,01 está na base 2. Quanto ele vale na base 10?

**Resolução.** 4 + 1 + 1/4 = **5,25**.

### 4. Uma soma exata
**Enunciado.** Por que a soma 0,5 + 0,25 é exata no computador, e 0,1 + 0,2 não é?

**Resolução.** 0,5 e 0,25 são potências de 2, e a soma cabe. Já 0,1 e 0,2 não têm fim na base 2: chegam arredondados.

## Medir o erro

### 5. Erro absoluto e relativo
**Enunciado.** O valor certo é 200, e a conta deu 198. Quais são os erros absoluto e relativo?

**Resolução.** O absoluto é **2**. O relativo é 2 ÷ 200, ou **1%**.

### 6. A soma que some
**Enunciado.** Na máquina de brinquedo, com 3 algarismos, quanto dá 1.000 + 4?

**Resolução.** A soma, 1.004, tem 4 algarismos. Com 3, vira **1.000**: o 4 sumiu.

## O que cabe e o que não cabe

### 7. Frações com fim
**Enunciado.** Que frações têm escrita finita, com fim, na base 2?

**Resolução.** As que, simplificadas, têm embaixo uma **potência de 2**.

### 8. Dois erros numa conta só
**Enunciado.** Alguém usou π = 3,14 e somou só 10 termos de uma série. Que erros são esses?

**Resolução.** O π cortado é erro de **arredondamento**. A série parada no meio é erro de **truncamento**.
