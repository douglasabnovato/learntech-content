# As regras do jogo

A derivada da soma é a soma das derivadas. Então a do produto é o produto delas? Teste com x vezes x. As derivadas são 1 e 1, e o produto dá 1. Mas x vezes x é x², e a derivada é 2x. A regra bonita está errada.

**Antes de começar:** o que é a derivada, do [capítulo 4](/disciplinas/calculo-1/a-velocidade-de-agora).

## A ideia central: poucas peças e quatro encaixes
Ninguém calcula limite toda vez. Decora-se um punhado de derivadas e quatro jeitos de combinar.

**As peças.** Nelas, `exp(x)` é o número e, 2,718…, elevado a x, e `ln(x)` é o logaritmo de base e:

| Função | Derivada |
|---|---|
| `x⁵` | `5x⁴` |
| `1/x` | `−1/x²` |
| `raiz(x)` | `1/(2raiz(x))` |
| `sen(x)` | `cos(x)` |
| `cos(x)` | `−sen(x)` |
| `exp(x)` | `exp(x)` |
| `ln(x)` | `1/x` |

A primeira é um caso de x elevado a n: o expoente desce, e fica um a menos. A segunda e a terceira são a mesma regra, com expoentes −1 e 1/2.

**Os encaixes,** com u e v no lugar de duas funções:

- **soma:** (u + v)' = u' + v'
- **produto:** (uv)' = u'v + uv'
- **quociente:** (u/v)' = (u'v − uv') ÷ v²
- **cadeia:** a derivada de fora, **com o de dentro parado**, vezes a derivada de dentro.

## Por que o produto tem duas partes
Um retângulo de lados u e v. Os dois lados crescem um pouquinho. A área ganha uma tira em cima e outra do lado: uma vale u' vezes v, e a outra, u vezes v'. O cantinho entre as tiras é um pouquinho **de** um pouquinho, e some no limite.

## Exemplo completo: três encaixes
**Produto.** A derivada de `x⁴ · sen(x)`: 4x³ vezes sen(x), mais x⁴ vezes cos(x).

> `x⁴ · sen(x)` tem derivada `4x³ · sen(x) + x⁴ · cos(x)`

**Cadeia.** `(3x² + 1)⁴`. Por fora, algo à quarta: 4 vezes algo ao cubo. Por dentro: 6x.

> `(3x² + 1)⁴` tem derivada `24x · (3x² + 1)³`

**Quociente.** `sen(x)/x`:

> `sen(x)/x` tem derivada `(x · cos(x) − sen(x))/x²`

**Por que a cadeia multiplica?** Uma engrenagem gira 3 vezes para cada volta do pedal, e a roda, 2 para cada volta da engrenagem. A roda gira 6 por pedalada. Taxas em série se multiplicam.

## Como a máquina faz
Há um jeito elegante, com [números duais](https://en.wikipedia.org/wiki/Automatic_differentiation): cada número anda com a sua inclinação do lado, em um par. As contas seguem as regras acima. Na conta de `(3x² + 1)⁴` em x = 1, o par que sai é (256, 1536): o valor e a derivada, sem fórmula e sem aproximar. São poucas linhas:

```js
const soma = ([a, da], [b, db]) => [a + b, da + db];
const vezes = ([a, da], [b, db]) => [a * b, da * b + a * db]; // a regra do produto
const quarta = ([a, da]) => [a ** 4, 4 * a ** 3 * da];        // a regra da cadeia
const x = [1, 1];                    // o valor 1, que muda 1 para cada 1 de x
const dentro = soma(vezes([3, 0], vezes(x, x)), [1, 0]);
console.log(dentro);         // [ 4, 6 ]
console.log(quarta(dentro)); // [ 256, 1536 ]
```

Uma ideia vizinha ajusta os pesos de uma rede, em [Inteligência Artificial para Devs](/disciplinas/inteligencia-artificial-para-devs/varios-neuronios).

A [demonstração](/laboratorio/as-regras-do-jogo) faz crescer um retângulo, liga engrenagens em série, leva pares por uma conta e confere uma derivada errada.

## Passo a passo: derivar uma expressão
1. Qual é a **última** conta que você faria com um número na mão? Ela diz a regra.
2. Separe as partes e derive cada uma.
3. Encaixe.
4. Só então simplifique.
5. Confira num ponto: a derivada bate com (f(a + 0,001) − f(a)) ÷ 0,001?

## Para fazer hoje
Escolha dois exercícios e confira com uma calculadora, pelo passo 5.
