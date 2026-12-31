# Quando nada encaixa: exercícios resolvidos

Onde aparece `ln`, suponha x positivo. Os ângulos são sempre em radianos. Confira cada primitiva derivando.

## Seno e cosseno

### 1. O quadrado de um cosseno
**Enunciado.** Ache uma primitiva de `cos(3x)²`, trocando o quadrado pelo cosseno do dobro.

**Resolução.** O dobro de 3x é 6x, e o quadrado é (1 + cos(6x)) ÷ 2. Então `cos(3x)²` tem primitiva `x/2 + sen(6x)/12`.

### 2. O cubo de um cosseno
**Enunciado.** Ache uma primitiva de `cos(5x)³`. A potência é ímpar: separe um cosseno.

**Resolução.** O cubo é (1 − sen²)·cos. Com u = sen(5x), falta um 5: `cos(5x)³` tem primitiva `sen(5x)/5 − sen(5x)³/15`.

## Frações

### 3. Dois fatores simples
**Enunciado.** Ache uma primitiva de `1/(x² + x)`, separando em duas frações.

**Resolução.** A fração é 1/x − 1/(x + 1). Logo, `1/(x² + x)` tem primitiva `ln(x) − ln(x + 1)`.

### 4. O de baixo não se quebra
**Enunciado.** Ache uma primitiva de `1/(x² + 4)`. O de baixo não se quebra em fatores reais.

**Resolução.** É um arco-tangente: `1/(x² + 4)` tem primitiva `arctg(x/2)/2`.

### 5. Grau de cima maior
**Enunciado.** Ache uma primitiva de `x²/(x + 1)`. O grau de cima é maior que o de baixo.

**Resolução.** Divida: x − 1 + 1/(x + 1). `x²/(x + 1)` tem primitiva `x²/2 − x + ln(x + 1)`.

### 6. Mais uma fração
**Enunciado.** Ache uma primitiva de `(x + 3)/(x² + 3x + 2)`, com frações parciais.

**Resolução.** Embaixo, (x + 1)(x + 2). Em −1: A = 2. Em −2: B = −1. `(x + 3)/(x² + 3x + 2)` tem primitiva `2ln(x + 1) − ln(x + 2)`.

## A média e a escolha

### 7. A média de uma volta
**Enunciado.** Qual é a média de `sen(x)²` numa volta inteira, de 0 a `2π`?

**Resolução.** A integral de `sen(x)²` de 0 a `2π` é `π`. Dividida por 2π: **1/2**.

### 8. Que técnica?
**Enunciado.** Que técnica serve para cada uma: `x · sen(x)`, `x · sen(x²)` e `sen(x²)`?

**Resolução.** Na primeira, **por partes**. Na segunda, **substituição**, com u = x². Na terceira, **nenhuma**: só por número.
