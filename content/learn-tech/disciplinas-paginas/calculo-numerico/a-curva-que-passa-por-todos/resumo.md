# A curva que passa por todos

A temperatura foi medida às 8h, às 9h e às 10h. Quanto era às 9h30? Ligue os pontos com uma curva simples e leia. É interpolar. Com três pontos, costuma funcionar bem. Com vinte, a curva pode enlouquecer entre eles, e os pontos continuam todos certos.

**Antes de começar:** sistemas, do [capítulo 6](/disciplinas/calculo-numerico/eliminar-sem-se-queimar), e erro, do [capítulo 1](/disciplinas/calculo-numerico/o-computador-arredonda).

## A ideia central: um só polinômio
Por n + 1 pontos, com x todos diferentes, passa **um e só um** polinômio de grau até n. Se passassem dois, a diferença teria n + 1 raízes, e grau até n: só pode ser zero.

Há vários jeitos de achá-lo. Todos dão **o mesmo**. Mudam o trabalho e o arredondamento.

## Exemplo completo: os pontos (0, 1), (1, 3) e (2, 2)

**1. Por sistema.** p(x) = c + bx + ax². Três contas, três letras: **p(x) = 1 + 3,5x − 1,5x²**. Com muitos pontos, o sistema é mal condicionado.

**2. Lagrange.** Para cada ponto, um polinômio que vale 1 nele e 0 nos outros. Em x = 1,5:

| Ponto | O dele, em 1,5 | × y |
|---|---|---|
| (0, 1) | −0,125 | −0,125 |
| (1, 3) | 0,750 | 2,250 |
| (2, 2) | 0,375 | 0,750 |

Soma: **2,875**. Não pede sistema. Ponto novo? Refaça tudo.

**3. Newton, por diferenças divididas.** Cada coluna é (diferença da anterior) ÷ (distância entre os x das pontas):

| x | y | 1ª | 2ª |
|---|---|---|---|
| 0 | **1** | **2** | **−1,5** |
| 1 | 3 | −1 | – |
| 2 | 2 | – | – |

> p(x) = 1 + 2x − 1,5·x(x − 1)

Em 1,5: 1 + 3 − 1,125 = 2,875. **Ponto novo, (3, 4)?** Uma diagonal a mais, com 1 no fim: some 1·x(x − 1)(x − 2). Nada se perde.

**4. Newton-Gregory.** Com x igualmente espaçados, de passo h, não é preciso dividir na tabela. São as **diferenças ordinárias**, 2 e −3. Com s = (x − x₀)/h:

> p = 1 + 2s − 3·s(s − 1)/2

É a mesma conta, com menos divisões. **De onde vem?** Com passo h, a diferença dividida de ordem k é a ordinária dividida por k!·hᵏ. E x − x₀ = s·h, x − x₁ = (s − 1)·h… Os h se cortam. Com mais pontos, continua:

> p = y₀ + s·Δ + s(s − 1)/2!·Δ² + s(s − 1)(s − 2)/3!·Δ³ + …

Os Δ são o primeiro número de cada coluna.

## O erro
Se f é lisa, o erro em x é:

> (derivada de ordem n + 1, em c) ÷ (n + 1)! × (x − x₀)(x − x₁)…(x − xₙ)

para algum c no trecho. A fórmula fica aqui sem prova. O erro é zero nos pontos, cresce perto das **pontas** e dispara **fora** delas. Não se sabe quem é c. Usa-se o **maior** valor da derivada no trecho, e sai um teto.

**Exemplo:** sen(x), com pontos em 0, 0,5 e 1, lido em x = 0,25. A terceira derivada, sem sinal, não passa de 1. O teto é 1/6 × 0,25 × 0,25 × 0,75 = **0,0078**. O erro de verdade é **0,0070**.

Fora, já não se interpola: **extrapola**-se. É aposta.

## Mais grau não é melhor
f(x) = 1/(1 + 25x²), de −1 a 1, com pontos igualmente espaçados. É o **fenômeno de Runge**:

| Grau | Maior erro |
|---|---|
| 5 | 0,43 |
| 10 | 1,92 |
| 20 | 59,82 |

A função nunca passa de 1. **Dois consertos:** pontos mais juntos perto das pontas (os de Chebyshev: com grau 20, erro de cerca de 0,015), ou **vários** polinômios de grau baixo, emendados: as *splines*.

**Que grau escolher?** Olhe a tabela de diferenças. A coluna em que os números ficam quase iguais diz o grau. As seguintes são ruído.

A [demonstração](/laboratorio/a-curva-que-passa-por-todos) passa uma parábola por três pontos, monta a tabela de diferenças, aumenta o grau até a curva enlouquecer e junta os pontos nas pontas.

## Passo a passo: interpolar
1. Os x são diferentes? O dado é confiável? Interpolar passa **por cima** do erro de medida.
2. O ponto está **dentro** do trecho?
3. Escolha os 3 ou 4 pontos mais próximos dele.
4. Faça a tabela de diferenças e veja o grau.
5. Calcule. Acrescente um ponto: mudou pouco?
6. Desenhe.

## Para fazer hoje
Anote a temperatura em três horas do dia. Estime uma do meio. Depois confira na previsão.
