# A curva que imita a outra: exercícios resolvidos

"De verdade" é o valor da calculadora. Os ângulos estão em radianos.

## Imitar

### 1. Exponencial de um décimo
**Enunciado.** Quanto é exp(0,1) pela imitação de grau 2? Compare com o valor de verdade.

**Resolução.** A imitação é 1 + x + x²/2, e 1 + 0,1 + 0,005 dá **1,105**. De verdade: 1,10517.

### 2. Cosseno de dois décimos
**Enunciado.** Quanto é o cosseno de 0,2 pela imitação de grau 2? Compare com o valor de verdade.

**Resolução.** A imitação é 1 − x²/2, e 1 − 0,02 dá **0,98**. De verdade: 0,98007.

### 3. A raiz de um e pouco
**Enunciado.** Escreva a imitação da raiz de 1 + x, até o grau 2, e use-a em 0,1.

**Resolução.** As derivadas em 0 são 1/2 e −1/4: **1 + x/2 − x²/8**. Em 0,1: 1,04875. De verdade: 1,04881.

## Quantos termos

### 4. Um erro de um milésimo
**Enunciado.** Para achar o número e com erro menor que 0,001, sabendo que ele é menor que 3, que grau basta?

**Resolução.** 3 ÷ (n + 1)! < 0,001. Com 5, 0,0042. Com **6**, 0,0006.

### 5. Imitar um polinômio
**Enunciado.** Qual é a imitação de 2x² − 3x + 1 perto de 0, até o grau 2?

**Resolução.** É **ele mesmo**: o valor e as duas derivadas em 0 já dizem tudo sobre ele.

## Usar a imitação

### 6. Um limite pela imitação
**Enunciado.** Para onde vai (x − sen(x)) ÷ x³ quando x vai a 0? Use a imitação do seno.

**Resolução.** x − (x − x³/6 + …) = x³/6 − …: o limite é **1/6**.

### 7. O termo que falta
**Enunciado.** Por que a imitação do seno perto de 0 não tem o termo x²?

**Resolução.** A segunda derivada é −sen(x), que vale **0** em 0.

### 8. Um seno de cem
**Enunciado.** Como calcular o seno de 100 radianos com o polinômio, se ele só é bom perto de 0?

**Resolução.** Tire voltas de 2π primeiro: sobram **5,752**. Ou, melhor, −0,531.
