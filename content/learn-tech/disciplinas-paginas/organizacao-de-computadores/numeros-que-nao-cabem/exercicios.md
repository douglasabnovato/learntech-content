# Números que não cabem: exercícios resolvidos

"Com sinal" quer dizer que o primeiro bit diz se o número é negativo.

## Bits e tamanhos

### 1. Seis vezes cinco
**Enunciado.** Multiplique 6 por 5 só com deslocamentos e somas, em binário.

**Resolução.** O 5 é `101`: parcelas 6 e 24, com a do meio vazia. Dá 30.

### 2. De 8 para 16 bits
**Enunciado.** Passe o −5, guardado em 8 bits com sinal, para 16 bits.

**Resolução.** `11111011` vira `1111111111111011`: repete-se o sinal. Completar com zeros daria 251.

### 3. Trezentos em 8 bits
**Enunciado.** O 300 cortado para 8 bits, sem sinal, vira quanto?

**Resolução.** Sobra o resto da divisão por 256: 44. O 300 é `100101100`, e o primeiro bit se perdeu.

### 4. O contrário de −128
**Enunciado.** Troque o sinal de −128 em 8 bits. O que acontece?

**Resolução.** Troca: `01111111`. Mais 1: `10000000`, o próprio −128. O 128 não existe nesse combinado.

## Médias e comparações

### 5. A média que estoura
**Enunciado.** A média `(a + b) / 2` pode falhar com inteiros de 32 bits?

**Resolução.** Pode: a soma estoura antes da divisão. Use `a + (b - a) / 2`, quando os dois são positivos.

### 6. Comparar com folga
**Enunciado.** Como comparar `0.1 + 0.2` com `0.3` do jeito certo?

**Resolução.** Veja se a diferença é pequena: `Math.abs(a - b) < 1e-9`. A tolerância depende do tamanho dos números e do uso.

## Frações e dinheiro

### 7. Este dá exato?
**Enunciado.** Um meio mais um quarto, 0,5 + 0,25: a máquina dá 0,75 exato?

**Resolução.** Dá. São 1/2 e 1/4, que em binário têm fim: 0,1 e 0,01. Somam 0,11. O problema não é a vírgula, é a fração que não é soma de metades de metades.

### 8. Preço em centavos
**Enunciado.** Por que guardar o preço em centavos, num inteiro, resolve o problema?

**Resolução.** Inteiros pequenos são guardados exatos. O arredondamento passa a ocorrer só onde você manda, como na divisão das parcelas.
