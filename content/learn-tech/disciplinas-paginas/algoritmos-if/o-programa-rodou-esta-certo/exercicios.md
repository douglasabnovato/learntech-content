# O programa rodou. Está certo?: exercícios resolvidos

Em cada um, pense no caso que faria o programa errar. Só depois abra a resposta.

## Escolher o teste

### 1. O maior de dois
**Enunciado.** Um programa diz que o maior entre 7 e 7 é "nenhum". Que teste acharia isso, e qual a causa provável?

**Resolução.** O caso dos iguais. A causa é usar `a > b` e `b > a`, sem dizer o que fazer no empate.

### 2. Escolha os testes
**Enunciado.** Uma função recebe três lados e diz se formam um triângulo, e de que tipo. Escreva cinco casos.

**Resolução.** 3, 3, 3 (equilátero); 5, 5, 3 (isósceles); 3, 4, 5 (escaleno); 1, 2, 3 (não forma: 1 + 2 não passa de 3); 3, 5, 5 (isósceles, com os iguais em outra posição).

### 3. Por que o último?
**Enunciado.** O programa compara só o primeiro com o segundo. O que ele diz de 3, 5, 5?

**Resolução.** Diz "escaleno". Por isso o par igual tem de aparecer nas três posições.

## Achar a linha

### 4. Ache a linha
**Enunciado.** Média de 6, 8 e 10 deu 11. Os valores do meio: soma 24, quantidade 3, média 11.
```js
const media = quantidade + soma / quantidade;
```

**Resolução.** A soma e a quantidade estão certas, e a média, errada: o erro está nessa linha. 24 ÷ 3 = 8, e o "3 +" sobrou.

## Casos que enganam

### 5. Uma nota só
**Enunciado.** O que o programa das notas deve responder se a primeira coisa digitada já for 999?

**Resolução.** Zero notas, e **não há** maior nem menor. Escrever "maior: 0" seria inventar uma nota.

### 6. O teste que não testa
**Enunciado.** Um programa calcula o dobro. O teste usa 2 e espera 4. Que programas errados passam nele?

**Resolução.** `n * n` e `n + 2` também dão 4. Com 5, só o certo dá 10.

### 7. Quantos casos?
**Enunciado.** Uma função recebe um dia da semana, de 1 a 7. Quantos testes ela pede, contando os valores de fora?

**Resolução.** Nove: os 7 dias, o 0 e o 8. É pouco: teste tudo.

### 8. O fim que é valor
**Enunciado.** Num programa de temperaturas, 999 também marca o fim. E se o sinal fosse 0?

**Resolução.** Zero grau é uma temperatura possível, e o programa pararia no meio. O sinal de fim tem de ser um valor que **nunca** é dado. Melhor ainda: pergunte antes quantos são, ou aceite a resposta vazia.

### 9. Par, ímpar e o resto
**Enunciado.** Um programa da época fazia: "se `numero % 2` é 0, par; senão, ímpar". O que ele diz de 2,5?

**Resolução.** Ímpar, e está errado: 2,5 não é nem par nem ímpar. O "senão" recebeu tudo o que sobrou, até um texto que não é número. Primeiro pergunte se o número é inteiro, com `Number.isInteger(numero)`, e só depois se é par.
