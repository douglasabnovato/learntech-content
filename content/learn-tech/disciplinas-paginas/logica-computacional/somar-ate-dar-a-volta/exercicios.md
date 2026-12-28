# Somar até dar a volta: exercícios resolvidos

Todos usam oito bits com sinal, menos quando o enunciado diz outra coisa.

## Ida e volta

### 1. Some
**Enunciado.** Some os binários `00010110` e `00000111`, anotando cada "vai um". Confira em decimal.

**Resolução.** Dá `00011101`. Em decimal, 22 + 7 = 29: a conta confere.

### 2. Escreva −20
**Enunciado.** Escreva o número −20 com oito bits, em complemento de 2.

**Resolução.** 20 é `00010100`. Invertido, `11101011`. Mais 1, `11101100`.

### 3. Leia
**Enunciado.** Que número com sinal está escrito nos oito bits `11100000`?

**Resolução.** Inverta: `00011111`. Mais 1: `00100000`, que é 32. Vale **−32**.

## Cabe ou passa?

### 4. Quanto dá
**Enunciado.** Quanto dá 30 − 50 em binário, somando o oposto de 50?

**Resolução.** −50 é `11001110`. Com `00011110`, a soma é `11101100`. É o −20 do exercício 2.

### 5. Passa?
**Enunciado.** Com oito bits e sinal, quais destas contas passam do limite: 90 + 40, −90 + 40 e −90 − 40?

**Resolução.** 130 passa. −50 cabe. −130 passa.

### 6. O oposto de −128
**Enunciado.** Inverta os bits de `10000000`, que vale −128, e some 1. O que aparece, e por quê?

**Resolução.** Dá `10000000` de novo. O +128 não cabe em oito bits: há um negativo a mais que os positivos, porque o zero ocupa o lugar de um deles.

### 7. Quantos bits?
**Enunciado.** Para guardar qualquer número de −1.000 a 1.000, com sinal, bastam 10 bits?

**Resolução.** Não: com 10 vai de −512 a 511. Com **11**, de −1.024 a 1.023.

## O tipo diz como ler

### 8. O −1 maior
**Enunciado.** Como se escreve o número −1 com 16 bits, em complemento de 2?

**Resolução.** Dezesseis uns. Para passar um negativo de 8 para 16 bits, repita o primeiro bit à esquerda.

### 9. Lido sem sinal
**Enunciado.** Os oito bits `11111111` valem −1 ou valem 255? Como saber?

**Resolução.** Os dois. Os bits são os mesmos, e o **tipo** diz como ler.
