# O preço que rende mais

A Banda Lira do Vale vai tocar no salão, para pagar os uniformes.

— Ingresso a 30 reais — disse o maestro Odilon. — Quanto mais caro, mais dinheiro.

— A 30, não vem ninguém — disse a Duda do trompete. — Põe a 5, e enche.

— Cheio e pobre — disse o maestro.

Os dois tinham metade da razão. A resposta estava no meio, e dá para achar com uma conta.

**Para quem é.** Para quem viu a fórmula de Bhaskara na escola e nunca soube para que servia.

## A ideia central: subir ajuda e atrapalha ao mesmo tempo

A banda olhou as festas passadas e **supôs** uma regra: a 0 real, viriam 180 pessoas; a cada real a mais, desistem 6.

pessoas = 180 − 6p, em que *p* é o preço

arrecadação = preço × pessoas = *p*(180 − 6p) = 180p − 6p²

O *p* aparece multiplicado por ele mesmo. É isso que faz uma **função de 2º grau**.

| Tipo | Forma | O que acontece a cada passo | Desenho |
|---|---|---|---|
| **1º grau** | *ax* + *b* | muda sempre o mesmo tanto | uma reta |
| **2º grau** | ax² + *bx* + *c* | o próprio tanto muda | uma **parábola** |

Se o número junto do quadrado é negativo, como o −6, a curva sobe, para e desce. Se é positivo, desce, para e sobe. O ponto onde vira é o **vértice**.

## Exemplo completo: que preço cobrar?

**1. Experimente alguns preços.**

```js
const pessoas = (p) => 180 - 6 * p;
const arrecada = (p) => p * pessoas(p);
for (const p of [5, 10, 15, 20, 25, 30]) {
  console.log(`${p} reais: ${pessoas(p)} pessoas, ${arrecada(p)} reais`);
}
```
```tela
5 reais: 150 pessoas, 750 reais
10 reais: 120 pessoas, 1200 reais
15 reais: 90 pessoas, 1350 reais
20 reais: 60 pessoas, 1200 reais
25 reais: 30 pessoas, 750 reais
30 reais: 0 pessoas, 0 reais
```

A 10 e a 20 reais, o mesmo dinheiro. A 5 e a 25, também. A curva é **simétrica**, e o meio dela é 15.

**2. Ache o meio sem tentar.** A arrecadação é zero em dois preços: 0 (de graça) e 30 (ninguém vem). O vértice fica no meio: (0 + 30) ÷ 2 = **15**.

A fórmula diz o mesmo: *x* = −*b* ÷ 2a = −180 ÷ (2 × −6) = 15.

**3. Quanto dá?** 15 × 90 = **1.350 reais**. É o máximo, se a regra estiver certa.

**4. E se o salão custar 1.200?** Que preços pagam o salão? É preciso resolver 180p − 6p² = 1.200. Passe tudo para um lado e divida por 6:

p² − 30p + 200 = 0

Procure dois números que somam 30 e multiplicam 200: **10 e 20**. Entre 10 e 20 reais, a festa se paga.

### Quando os números não ajudam

Existe a [fórmula para qualquer caso](https://en.wikipedia.org/wiki/Quadratic_formula), que no Brasil se chama de Bhaskara:

*x* = (−*b* ± √(b² − 4ac)) ÷ 2a

A parte dentro da raiz, o **delta**, avisa antes: positivo, duas respostas; zero, uma; negativo, nenhuma entre os números reais.

```js
function resolver(a, b, c) {
  const delta = b * b - 4 * a * c;
  if (delta < 0) return [];
  const raiz = Math.sqrt(delta);
  return [...new Set([(-b - raiz) / (2 * a), (-b + raiz) / (2 * a)])].sort((x, y) => x - y);
}
for (const custo of [1200, 1300, 1350, 1500]) {
  const precos = resolver(6, -180, custo).map((p) => p.toFixed(2));
  console.log(`custo ${custo}: ${precos.length ? precos.join(' e ') : 'nenhum preço paga'}`);
}
```
```tela
custo 1200: 10.00 e 20.00
custo 1300: 12.11 e 17.89
custo 1350: 15.00
custo 1500: nenhum preço paga
```

Com o salão a 1.500, delta negativo quer dizer algo bem concreto: **mude de salão**.

### A curva não sabe tudo

"Seis desistem por real" é uma suposição. Em preços que a banda nunca cobrou, é um palpite. A 40 reais, a conta diria −60 pessoas, e pessoas negativas não compram pipoca. Antes de confiar, pergunte: **de que preço até que preço** isto vale?

E o preço que rende mais nem sempre é o melhor. A 10 reais, são 30 pessoas a mais ouvindo a banda.

## Passo a passo: achar o melhor ponto

1. Escreva o que quer aumentar ou diminuir, como uma conta.
2. Escreva como uma parte depende da outra. Anote que é suposição.
3. Multiplique e junte: há um quadrado?
4. Negativo no quadrado: há um máximo. Positivo: um mínimo.
5. Ache o vértice: −*b* ÷ 2a, ou o meio entre os zeros.
6. Teste um valor de cada lado. Os dois têm de ser piores.
7. O ponto faz sentido? Está na faixa que você conhece?

## Para fazer hoje

- [ ] Pense em algo que piora se for pouco e piora se for muito, e escreva onde você acha que está o meio.
