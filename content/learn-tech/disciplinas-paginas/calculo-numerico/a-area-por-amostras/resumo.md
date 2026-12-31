# A área por amostras

O carro não gravou a distância, só a velocidade, uma vez por segundo. Quanto ele andou? É uma área, e só se conhecem alguns pontos. E mesmo com a fórmula na mão, há funções que não têm primitiva para escrever. As duas perguntas têm a mesma saída.

**Antes de começar:** integral, em [Cálculo II](/disciplinas/calculo-2/somar-fatias), e interpolação, do [capítulo 8](/disciplinas/calculo-numerico/a-curva-que-passa-por-todos).

## A ideia central: integre o polinômio, e não a função
Interpole com poucos pontos, e integre o polinômio, que é fácil. Com pontos igualmente espaçados, são as fórmulas de **Newton-Cotes**:

| Regra | Polinômio | Um trecho, de passo h |
|---|---|---|
| **trapézio** | reta, 2 pontos | h/2 × (f₀ + f₁) |
| **Simpson** | parábola, 3 pontos | h/3 × (f₀ + 4f₁ + f₂) |

Em vez de subir o grau, que dá o problema de Runge, **repita** a regra em muitos pedaços.

- **Trapézio repetido:** as pontas valem 1, e o meio, 2. Vezes h/2.
- **Simpson repetido:** 1, 4, 2, 4, 2, …, 4, 1. Vezes h/3. O número de pedaços tem de ser **par**.

## Exemplo completo: a velocidade
Medidas inventadas:

| Segundo | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| m/s | 0 | 12 | 20 | 24 | 25 |

- **Trapézio:** 1/2 × (0 + 24 + 40 + 48 + 25) = **68,5 m**.
- **Simpson:** 1/3 × (0 + 48 + 40 + 96 + 25) = **69,7 m**.

A curva tem a concavidade para baixo, como um arco, e as retas passam por baixo dela: o trapézio dá menos.

## Os erros

| Regra | Erro, até | Exata para |
|---|---|---|
| trapézio | (b − a)·h²/12 × maior segunda derivada | grau 1 |
| Simpson | (b − a)·h⁴/180 × maior quarta derivada | grau **3** |

Os "maiores" são sem o sinal, e as duas fórmulas ficam sem prova. Dividir h por 2 divide o erro do trapézio por perto de 4, e o de Simpson, por perto de **16**. Na integral de exp(x), de 0 a 1, que vale 1,718282:

| Pedaços | Trapézio | Simpson |
|---|---|---|
| 2 | 1,753931 | 1,718861 |
| 4 | 1,727222 | 1,718319 |
| 8 | 1,720519 | 1,718284 |

**Quantos pedaços?** Para errar menos de 0,0001, a segunda derivada vai até o número e, 2,718. Então h² tem de ser menor que 0,0012/2,718, e são **48** pedaços. Com Simpson, **4**.

## Quadratura de Gauss
E se você puder **escolher** os pontos? Com 2 pontos bem escolhidos, em [−1, 1]:

> f(−0,57735) + f(0,57735)

É exata até grau **3**. O número é 1 ÷ raiz(3). Com 3 pontos, até grau **5**:

| Ponto | Peso |
|---|---|
| −0,77460 | 5/9 |
| 0 | 8/9 |
| 0,77460 | 5/9 |

Com n pontos, até grau 2n − 1: são n lugares e n pesos, 2n escolhas. Essa conta de escolhas é o motivo, e não a prova, que fica de fora.

**Em outro trecho,** troque de variável: x = (a + b)/2 + (b − a)/2 · t, e multiplique tudo por (b − a)/2. Para exp(x), de 0 a 1:

- 2 pontos: **1,717896**;
- 3 pontos: **1,718281**.

Três contas de Gauss ganham de nove do trapézio. Mas é preciso poder calcular f **onde se quiser**. Com a tabela do carro, não dá.

A [demonstração](/laboratorio/a-area-por-amostras) mede a distância do carro pelas duas regras, dobra os pedaços e vê o erro cair, escolhe os pontos de Gauss e resolve uma tabela com pedaços de sobra.

## Passo a passo: integrar
1. Tem fórmula ou só tabela?
2. Tabela, espaço igual, pedaços em número par: Simpson.
3. Espaço desigual: trapézio, trecho a trecho.
4. Fórmula lisa: Gauss.
5. Há bico ou salto? **Parta** ali.
6. Vai ao infinito, ou foge num ponto? Troque a variável antes.
7. Dobre os pedaços. Mudou pouco? A diferença estima o erro.

```js
function simpson(f, a, b, pedacos) { // pedacos tem de ser par
  const h = (b - a) / pedacos;
  let soma = f(a) + f(b);
  for (let i = 1; i < pedacos; i++) soma += f(a + i * h) * (i % 2 ? 4 : 2);
  return (soma * h) / 3;
}
const area = simpson(Math.exp, 0, 1, 4);
console.log(area.toFixed(6)); // 1.718319
```

## Para fazer hoje
Anote a velocidade no ônibus a cada 10 segundos, por um minuto. Quantos metros ele andou?
