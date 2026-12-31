# Trocar a função por um polinômio

O processador sabe somar e multiplicar. exp, seno e logaritmo precisam virar isso. O polinômio de Taylor faz a troca. Mas usá-lo do jeito do livro custa caro, e longe do centro dá absurdo. Este capítulo é sobre usá-lo **bem**.

**Antes de começar:** a fórmula de Taylor e o erro dela, em [Cálculo I](/disciplinas/calculo-1/a-curva-que-imita-a-outra).

## A ideia central: três cuidados
1. **Escolha o grau pelo erro** que se aceita, antes de calcular.
2. **Traga o x para perto** do centro.
3. **Calcule o polinômio** do jeito barato.

## Exemplo completo: o seno, com seis casas
**Perto.** Pelas voltas e pelas simetrias, todo seno se reduz a um seno ou cosseno com x entre −π/4 e π/4, ou seja, até 0,7854.

**O grau.** O termo que se corta, no seno, é x elevado a n, dividido por n!:

| Primeiro termo cortado | Quanto vale em 0,7854 |
|---|---|
| x⁵/120 | 0,0025 |
| x⁷/5040 | 0,000037 |
| x⁹/362880 | 0,00000031 |

Para errar menos de 0,000001, corte a partir do x⁹. Bastam **quatro** termos: x − x³/6 + x⁵/120 − x⁷/5040.

**O jeito barato.** Pôr em evidência, de dentro para fora. É o **método de Horner**. Com 2x³ − 6x² + 2x − 1:

> ((2x − 6)x + 2)x − 1

Em x = 3: 2·3 − 6 = 0; 0·3 + 2 = 2; 2·3 − 1 = **5**. São 3 multiplicações, e não 6. E com menos contas, menos arredondamento.

## Longe do centro
A soma de exp(x) em x = −20, com poucos termos:

| Até o grau | Dá |
|---|---|
| 10 | 1.859.624 |
| 20 | 21.277.210 |
| 40 | 4.442 |

O certo é 0,000000002. **O conserto:** exp(x) = exp(x/2) × exp(x/2). Divida x por 2 várias vezes, até ficar, sem o sinal, menor que 1. Calcule. Eleve ao quadrado o mesmo número de vezes.

## Derivada no computador
A derivada é (f(x + h) − f(x))/h com h pequeno. **Quanto menor, melhor?** Com exp(x) em 1, o erro é:

| h | Erro |
|---|---|
| 10⁻² | 1,4 × 10⁻² |
| 10⁻⁴ | 1,4 × 10⁻⁴ |
| 10⁻⁸ | **6,6 × 10⁻⁹** |
| 10⁻¹² | 4,3 × 10⁻⁴ |
| 10⁻¹⁶ | 2,7 |

Até 10⁻⁸ melhora: é o **truncamento** caindo. Depois piora: é o **cancelamento** do [capítulo 2](/disciplinas/calculo-numerico/quanto-erro-cabe-na-conta). No fim, x + h é igual a x para o computador, e a derivada dá zero. Os dois erros puxam para lados opostos, e o melhor h está no meio.

A forma **central**, (f(x + h) − f(x − h))/(2h), erra bem menos: por Taylor, os termos em h se cancelam. Com h = 10⁻², 4,5 × 10⁻⁵.

A [demonstração](/laboratorio/trocar-a-funcao-por-um-polinomio) acrescenta termos ao seno, calcula um polinômio de dentro para fora, conserta exp(−20) e procura o melhor passo para uma derivada.

## Passo a passo: aproximar uma função
1. Em que intervalo vou usar? Com que erro?
2. Dá para reduzir o intervalo com uma propriedade?
3. Prenda o erro e ache o grau.
4. Escreva em Horner.
5. Teste nas **pontas** do intervalo, onde é pior.
6. Compare com a biblioteca.

## Para fazer hoje
Calcule a derivada de x² em 3, na calculadora, com h = 0,1 e depois com h = 0,000000001. O que acontece?
