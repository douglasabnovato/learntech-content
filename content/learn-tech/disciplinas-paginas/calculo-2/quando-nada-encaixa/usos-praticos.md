# Quando nada encaixa: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A função que nasceu de uma integral sem fórmula
A integral de `exp(−x²)` não se escreve com as funções comuns. A saída foi dar nome a ela: `math.erf`, no Python, é essa área multiplicada por um número fixo. O manual a indica para contas de estatística, como a da curva normal.

Há também `math.erfc`, que é 1 menos `math.erf`. Parece à toa. O manual explica: para um x grande, `math.erf` fica tão perto de 1 que a subtração perde as casas que importam.

**Fonte:** manual do Python, [math.erf](https://docs.python.org/3/library/math.html#math.erf), em inglês.

## 2. A tomada de 127 volts passa de 127
**Exemplo nosso.** Uma pessoa comprou uma peça que aguenta até 150 volts, para uma tomada de 127. A peça queimou.

A tensão da tomada sobe e desce como um seno. O 127 é o valor eficaz: vem da média do **quadrado**, que é a metade do quadrado do pico. Logo, o pico é 127 vezes a raiz de 2, perto de 180 volts. A peça via 180 muitas vezes por segundo.

## 3. O laço que virou uma subtração
**Exemplo nosso.** Um programa somava 1/(n² + n), com n de 1 a 1 milhão. A página demorava a abrir.

Pelas frações parciais, cada parcela é 1/n menos 1/(n + 1). Ao somar, o fim de uma cancela o começo da outra, e sobra 1 menos 1/1.000.001. Um milhão de contas viraram uma. Antes de comprar uma máquina mais rápida, tente reescrever.
