# O atalho

Somar mil fatias, para depois tomar o limite, é trabalho para a vida toda. Há um atalho: para saber quanto se andou, olhe o marcador no começo e no fim, e subtraia. Só isso. O difícil é ter o marcador.

**Antes de começar:** a integral, do [capítulo 1](/disciplinas/calculo-2/somar-fatias).

## A ideia central: acumular e medir a taxa são contrários
Seja A(x) a área acumulada até x. Ande um pouquinho: entra uma fatia, de altura f(x). Então a taxa com que a área cresce **é a altura**: A' = f.

Logo, para achar a área, procure uma função cuja derivada seja f. Ela se chama **primitiva**, F. Então:

> se f é contínua de a até b, e F' = f, a integral de f, de a até b, é F(b) − F(a)

É o **teorema fundamental do Cálculo**. Ele liga duas coisas que pareciam não ter nada em comum: inclinação e área.

## As primitivas que já se conhecem
É a tabela de derivadas, lida ao contrário:

| Função | Uma primitiva |
|---|---|
| `x²` | `x³/3` |
| `1/x` | `ln(x)` |
| `cos(x)` | `sen(x)` |
| `sen(x)` | `−cos(x)` |
| `exp(x)` | `exp(x)` |
| `1/(1 + x²)` | `arctg(x)` |

A de 1/x, assim escrita, vale para x positivo. Para x negativo, é ln|x|.

Diz-se **uma** primitiva porque há muitas: some 7, e a derivada é a mesma. Por isso se escreve "+ C". Na integral definida, o C some na subtração.

## Exemplo completo
De 1 a 3, quanto acumula `3x² + 2x`?

> `3x² + 2x` tem primitiva `x³ + x²`

Em 3, vale 36. Em 1, vale 2. A diferença é 34: a integral de `3x² + 2x` de 1 a 3 é `34`.

Confira sempre **derivando** a primitiva. É mais fácil do que achá-la.

## A armadilha do buraco
De −1 a 1, a área sob 1/x². Uma primitiva é −1/x. Em 1, −1; em −1, 1. A subtração dá **−2**. Área negativa de uma função que só tem valores positivos?

O teorema pede que a função seja contínua no trecho, e 1/x² não é, em 0. O atalho não avisou. A integral ali é **imprópria**, e diverge: não há número. Olhe a função **antes** de aplicar. O caso certo está no [capítulo 5](/disciplinas/calculo-2/ate-o-infinito).

A [demonstração](/laboratorio/o-atalho) mostra que a área cresce à taxa da altura, usa o atalho, cai no buraco de 1/x² e separa o que a caixa-d'água ganhou do que passou pelo cano.

## Passo a passo: calcular
1. A função é contínua no trecho todo?
2. Ache uma primitiva.
3. Derive para conferir.
4. Valor no fim **menos** valor no começo. Use parênteses.
5. O sinal e o tamanho fazem sentido?

## Para fazer hoje
Pegue duas contas de água seguidas. Refaça a subtração das leituras.
