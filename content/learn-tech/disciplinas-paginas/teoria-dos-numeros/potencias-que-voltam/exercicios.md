# Potências que voltam: exercícios resolvidos

Nas contas em destaque, `*` é vezes e `^` é elevado a. φ(n) conta os números de 1 a n que são primos com n.

## Reduzir o expoente

### 1. Mil, por sete
**Enunciado.** Ache o resto de 3¹⁰⁰⁰ por 7, com o pequeno teorema de Fermat.

**Resolução.** 1000 = 166 × 6 + 4: `3^1000 ≡ 4 (mod 7)`.

### 2. Fi de vinte
**Enunciado.** Calcule φ(20) e, com ele, o resto de 3¹⁰⁰ por 20.

**Resolução.** 2 × 4 = **8**. 100 deixa 4, e 81 deixa 1: `3^100 ≡ 1 (mod 20)`.

### 3. Fi de cem
**Enunciado.** Calcule φ(100), usando que 100 é 4 × 25.

**Resolução.** φ(4) × φ(25) = 2 × 20 = **40**.

## Inverso e fatorial

### 4. O inverso por potência
**Enunciado.** Ache o inverso de 5, módulo 13, com o teorema de Fermat.

**Resolução.** 5¹¹: `5^11 ≡ 8 (mod 13)`, e 5 × 8 = 40 = 39 + 1.

### 5. Dez fatorial
**Enunciado.** Ache o resto de 10! por 11, sem calcular o fatorial.

**Resolução.** Por Wilson, 10! deixa −1, que é o mesmo que **10**.

### 6. Quando não se aplica
**Enunciado.** O resto de 2¹⁰ por 10 dá 1? O teorema de Euler se aplica?

**Resolução.** Não: 1024 deixa **4**. O mdc de 2 e 10 é 2, e Euler não se aplica.

## Dois primos e mais

### 7. Dois primos diferentes
**Enunciado.** Quanto é φ(p·q), com p e q primos diferentes?

**Resolução.** É **(p − 1)(q − 1)**: multiplicam-se os dois φ. Guarde para o [capítulo 10](/disciplinas/teoria-dos-numeros/um-cadeado-aberto-na-praca).

### 8. Sessenta e seis
**Enunciado.** Mostre que n¹¹ − n é múltiplo de 66, para todo n.

**Resolução.** 66 = 2 × 3 × 11. Por 11, é Fermat. Por 3: n³ ≡ n, então n¹¹ ≡ n. Por 2, têm a mesma paridade.
