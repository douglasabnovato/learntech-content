# O mesmo número, com outra roupa: exercícios resolvidos

Faça no papel e confira voltando: o caminho de volta tem de dar o número do começo.

## Trocar de base

### 1. Para decimal
**Enunciado.** O número `10110` está em binário. Quanto ele vale em decimal?

**Resolução.** As casas ligadas são a 16, a 4 e a 2. A soma, 16 + 4 + 2, dá **22**.

### 2. Para binário
**Enunciado.** Escreva o número 45 em binário, sem calculadora.

**Resolução.** 45 é 32 + 8 + 4 + 1. Ligando só essas casas, fica `101101`.

### 3. Para hexadecimal
**Enunciado.** Passe o binário `111101` para hexadecimal, juntando os bits de quatro em quatro.

**Resolução.** Da direita: `1101` é D. Sobra `11`, que é 3. Fica `3D`, que vale 61.

## Cores e permissões

### 4. A cor
**Enunciado.** A cor `#1A2B3C` tem três partes de dois algarismos. Quanto vale cada parte em decimal?

**Resolução.** Vermelho: 1 × 16 + 10 = 26. Verde: 2 × 16 + 11 = 43. Azul: 3 × 16 + 12 = 60.

### 5. Mais clara
**Enunciado.** Qual é mais clara: `#333333` ou `#CCCCCC`?

**Resolução.** `#CCCCCC`: 204 de cada, contra 51. Quanto mais luz, mais claro.

### 6. A permissão
**Enunciado.** Um arquivo no Linux está com a permissão `640`. O que cada algarismo quer dizer?

**Resolução.** Dono: 4 + 2, lê e escreve. Grupo: 4, só lê. Outros: nada.

## O que cabe em cada base

### 7. Existe?
**Enunciado.** O número `1028` pode estar em octal? E `12G`, pode estar em hexadecimal?

**Resolução.** Não e não. Em octal, o maior algarismo é 7. Em hexadecimal, a última letra é F.

### 8. Quantos cabem?
**Enunciado.** Quantos valores cabem em 1 byte? E o maior?

**Resolução.** 2⁸ = **256** valores, de 0 a **255**. O zero conta, e por isso o maior é um a menos.

### 9. Par ou ímpar
**Enunciado.** Como saber se um número é par ou ímpar só olhando o binário dele?

**Resolução.** Pelo último bit. Todas as casas valem números pares, menos a do 1.

### 10. Dobrar
**Enunciado.** O que acontece com o valor quando se põe um 0 no fim de `101`?

**Resolução.** `1010`: 5 vira 10. Cada bit andou uma casa, e cada casa vale o dobro.
