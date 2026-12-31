# Espremer entre dois

Duas pessoas andam lado a lado, e você vai no meio. As duas entram na mesma porta. Onde você vai parar? Há limites que não se resolvem com álgebra, e se resolvem assim: prendendo a função entre duas mais simples.

**Antes de começar:** limite, do [capítulo 2](/disciplinas/calculo-1/perto-nao-e-igual), e as regras, do [capítulo 5](/disciplinas/calculo-1/as-regras-do-jogo).

## A ideia central: o confronto
Se g(x) ≤ f(x) ≤ h(x) perto de um ponto, e g e h têm o **mesmo** limite ali, f também tem, e é o mesmo. É o **teorema do confronto**, ou do sanduíche.

**Um caso rápido.** x²·cos(5/x), em 0. O cosseno fica louco: oscila cada vez mais depressa. Mas nunca sai de −1 a 1. Então a função está entre −x² e x². As duas vão a 0. Ela também: **0**.

## Exemplo completo: o seno perto do zero
Num círculo de raio 1, com um ângulo x pequeno e positivo, compare três áreas: o triângulo de dentro, a fatia do círculo e o triângulo de fora.

> sen(x)/2 < x/2 < tg(x)/2

Divida tudo por sen(x)/2 e vire as frações:

> cos(x) < sen(x)/x < 1

Para x negativo vale o mesmo: as três são pares.

O cosseno vai a 1. Preso no meio, o limite de `sen(x)/x` em 0 é `1`. É o **primeiro limite fundamental**. Só vale em radianos: é na fatia que o ângulo vira área.

## O segundo: juros sobre juros
Um real a 100% ao ano. Rendendo uma vez, vira 2. Rendendo 50% duas vezes, 2,25. E se render o tempo todo?

| Vezes no ano | Vira |
|---|---|
| 1 | 2,00000 |
| 10 | 2,59374 |
| 100 | 2,70481 |
| 1.000 | 2,71692 |
| 1.000.000 | 2,71828 |

Não explode: chega a **e**, 2,71828… O limite de (1 + 1/n)ⁿ, com n sem fim, é a definição desse número. Dele sai que o limite de `(exp(x) − 1)/x` em 0 é `1`, e é por isso que a exponencial é a própria derivada.

## Assíntotas: a reta de que se aproxima
- **Em pé:** onde a função foge. Em geral, o de baixo é zero e o de cima não.
- **Deitada:** o limite muito longe é um número.
- **Inclinada:** muito longe, a diferença até uma reta vai a zero.

Em (2x² + 1)/(x² − 1): em pé, **x = 1 e x = −1**; deitada, **y = 2**. Em (x² + 1)/x = x + 1/x: em pé, x = 0; inclinada, **y = x**.

Uma função **pode** cruzar a deitada. A proibição é lenda.

## As derivadas que faltavam
Com os dois limites e as regras, sai o resto da tabela:

| Função | Derivada |
|---|---|
| `tg(x)` | `1/cos(x)²` |
| `1/tg(x)` | `−1/sen(x)²` |
| `1/cos(x)` | `sen(x)/cos(x)²` |
| `1/sen(x)` | `−cos(x)/sen(x)²` |
| `2ˣ` | `2ˣ · ln(2)` |
| `ln(x)/ln(2)` | `1/(x · ln(2))` |
| `arcsen(x)` | `1/raiz(1 − x²)` |
| `arccos(x)` | `−1/raiz(1 − x²)` |
| `senh(x)` | `cosh(x)` |
| `cosh(x)` | `senh(x)` |
| `tgh(x)` | `1/cosh(x)²` |
| `argsenh(x)` | `1/raiz(x² + 1)` |

A segunda, a terceira e a quarta são a **cotangente**, a **secante** e a **cossecante**. No geral, para a positivo: aˣ tem derivada aˣ·ln(a), e o logaritmo de base a (a diferente de 1), 1/(x·ln(a)).

`argsenh` é a inversa do seno hiperbólico. As inversas saem como no [capítulo 6](/disciplinas/calculo-1/uma-coisa-puxa-a-outra): derive a ligação.

**x em cima e embaixo.** Em x elevado a x, nenhuma das duas regras serve. Escreva como exp(x·ln(x)) e use a cadeia: `xˣ` tem derivada `xˣ · (ln(x) + 1)`.

A [demonstração](/laboratorio/espremer-entre-dois) espreme uma função que oscila, prende o seno entre dois vizinhos, rende juros cada vez mais vezes e segue uma curva até as retas de que ela se aproxima.

## Passo a passo: um limite teimoso
1. Tente a álgebra do [capítulo 2](/disciplinas/calculo-1/perto-nao-e-igual).
2. Há seno sobre x? Faça aparecer o primeiro fundamental.
3. Há (1 + algo pequeno) elevado a algo grande? O segundo.
4. Há algo limitado vezes algo que some? Confronto.
5. Para usar o confronto, escreva as **duas** desigualdades.
6. Confira com três valores.

## Para fazer hoje
Na calculadora, em radianos, faça sen(0,1)/0,1. Agora em graus. O que mudou?
