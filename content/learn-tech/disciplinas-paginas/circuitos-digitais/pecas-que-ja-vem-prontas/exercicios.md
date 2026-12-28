# Peças que já vêm prontas: exercícios resolvidos

BCD é cada algarismo decimal guardado em quatro bits.

## Comparar e somar

### 1. Um só, e basta
**Enunciado.** Ao comparar `0111` com `1000`, que casa decide, e quem é maior?

**Resolução.** A primeira. O segundo é maior, apesar de ter menos uns.

### 2. Nove mais nove
**Enunciado.** Some 9 e 9 em BCD, com a correção de seis.

**Resolução.** 18 em binário é `1 0010`. Passou: mais 6, `1 1000`. Vai um e fica 8.

### 3. Trezentos e cinco
**Enunciado.** Escreva o número 305 em BCD. Quantos bits ele ocupa?

**Resolução.** `0011 0000 0101`: 12 bits. Em binário, bastam 9.

### 4. Por que três
**Enunciado.** Na conversão para decimal, uma casa vale 5 e vai deslocar. Por que somar 3 antes?

**Resolução.** Dobrada, daria 10, que não é algarismo. Com 8, dobra para 16: vai um e fica 0. Certo: 5 vezes 2 é 10.

## O placar

### 5. O sete
**Enunciado.** Que riscos do placar acendem quando entra o 7?

**Resolução.** Acendem **a**, **b** e **c**: o de cima e os dois da direita.

### 6. O risco que quase não apaga
**Enunciado.** O risco c do placar apaga em um algarismo só. Qual?

**Resolução.** No **2**. Por isso a expressão dele se diz fácil: C, ou não B, ou A.

## Fios e tamanho

### 7. Ninguém no fio
**Enunciado.** X está solto, e Y, também. Um circuito lê o fio e recebe 0. Pode confiar?

**Resolução.** Não. É Z: hoje leu 0, amanhã 1. Um resistor que puxa o fio para 1 dá a ele um valor de repouso.

### 8. Tabela grande demais
**Enunciado.** Quantas entradas teria a tabela de um comparador de 8 bits, sem peças?

**Resolução.** 16 fios: `2**16` dá 65.536 linhas. Em casas, são oito pedaços iguais. É por isso que se divide.
