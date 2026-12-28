# Somar até dar a volta

Um contador guarda números de −128 a 127. Está em 127, e alguém soma 1. O resultado é **−128**. Não é defeito: é o jeito como os computadores guardam números negativos. Quem conhece a regra evita a surpresa.

**Antes de começar:** ler e escrever binários está no [capítulo 1](/disciplinas/logica-computacional/o-mesmo-numero-com-outra-roupa).

## A ideia central: o hodômetro
Pense no contador de quilômetros de um carro antigo, com espaço limitado. Depois do 9999 vem 0000. Se você andar **para trás** a partir de 0000, aparece 9999. Então 9999 pode fazer o papel de −1. (É só uma imagem: nos carros de verdade, o contador não volta.)

Com oito bits é igual. Um a menos que `00000000` é `11111111`. Combinamos que esse é o −1. Esse combinado se chama **complemento de 2**.

| Bits | Valor |
|---|---|
| `01111111` | 127 |
| `00000001` | 1 |
| `00000000` | 0 |
| `11111111` | −1 |
| `11111110` | −2 |
| `10000000` | −128 |

O primeiro bit diz o sinal: começa com 1, é negativo.

## Somar
É como no papel, com uma diferença: 1 + 1 dá 0 e **vai 1**.

| Conta | Fica | Vai |
|---|---|---|
| 0 + 0 | 0 | 0 |
| 0 + 1 | 1 | 0 |
| 1 + 1 | 0 | 1 |
| 1 + 1 + 1 | 1 | 1 |

```
  vai um:  1111
  00001011   11
+ 00001101   13
  --------
  00011000   24
```

## Exemplo completo: 5 − 12 sem subtrair
O circuito só sabe somar. Então ele soma o **oposto**: 5 + (−12).

**1. Escreva 12 com oito bits:** `00001100`.

**2. Troque 0 por 1 e 1 por 0:** `11110011`.

**3. Some 1:** `11110100`. Este é o −12.

**4. Some com o 5:**

```
  00000101    5
+ 11110100  -12
  --------
  11111001   -7
```

**5. Leia o resultado.** Começa com 1: é negativo. Para saber quanto, faça o mesmo caminho: inverta, `00000110`, e some 1, `00000111`. É 7. Então vale **−7**.

O truque de inverter e somar 1 serve para ir e para voltar.

## Por que não usar só um bit de sinal?
Seria natural: `00000101` é 5, e `10000101` é −5. Há dois problemas. O zero teria duas formas, +0 e −0. E a soma comum daria errado: 5 + (−5) sairia `10001010`, que nesse sistema é −10.

No complemento de 2 há um zero só, e a **mesma** soma serve para positivos e negativos.

## Quando não cabe
Com oito bits e sinal, cabe de −128 a 127. Veja 100 + 50:

```
  01100100   100
+ 00110010    50
  --------
  10010110  -106
```

Dois positivos deram um negativo. Passou do limite.

> **Como perceber:** os dois têm o mesmo sinal, e o resultado tem o outro. Com sinais diferentes, nunca passa.

O "vai um" que sobra no fim **não** indica isso. Em 5 + (−5), sobra um e o resultado, 0, está certo.

## O limite na vida real
Muitos sistemas contam o tempo em segundos desde 1º de janeiro de 1970. Com 32 bits e sinal, o maior número é 2.147.483.647. Ele acaba em **19 de janeiro de 2038**, às 3h14min07s (horário de Greenwich). Um segundo depois, a conta dá a volta e vai parar em 1901. A cura é usar 64 bits, e muitos sistemas já usam.

## Passo a passo
Para escrever um negativo:
1. Escreva o positivo com todos os bits, sem esquecer os zeros da frente.
2. Inverta todos.
3. Some 1.

Para ler: se começa com 0, leia direto. Se começa com 1, inverta, some 1, leia e ponha o sinal de menos.

## Para fazer hoje
Escreva −7 com oito bits e some com 7. Tem de dar zero.
