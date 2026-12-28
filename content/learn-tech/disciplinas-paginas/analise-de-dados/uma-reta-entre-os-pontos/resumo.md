# Uma reta entre os pontos

O Caio distribuiu folhetos em dez semanas e anotou as vendas. Pôs uma reta no gráfico e anunciou: "Cada cem folhetos rendem 91 reais. Se eu distribuir dez mil, ganho 9.100!" No bairro moram oito mil pessoas.

**Para quem é.** Quem tem duas medidas e quer prever uma pela outra.

## A ideia central: a reta que erra menos
A **regressão linear** procura a reta que passa mais perto dos pontos:

> previsto = começo + inclinação × x

"Mais perto" tem um sentido exato: some os **quadrados** dos erros, na vertical, e escolha a reta com a menor soma. Os erros têm nome: **resíduos**, o que se viu menos o que a reta previa.

- A **inclinação** diz quanto y muda, em média, quando x aumenta 1. Ela também tem margem, como a média do [capítulo 6](/disciplinas/analise-de-dados/quanto-pode-ser-sorte): outras dez semanas dariam outra reta.
- O **começo** é o valor da reta em x = 0. Às vezes, não quer dizer nada.

## Exemplo completo: folhetos e vendas
```js
const folhetos = [50, 100, 150, 200, 250, 300, 350, 400, 450, 500];
const vendas = [620, 640, 710, 700, 790, 850, 830, 930, 940, 1050];
const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
function reta(x, y) {
  const [mx, my] = [media(x), media(y)];
  const inclina = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0) / x.reduce((s, v) => s + (v - mx) ** 2, 0);
  const comeco = my - inclina * mx;
  const prever = (v) => comeco + inclina * v;
  const residuos = y.map((v, i) => v - prever(x[i]));
  const r2 = 1 - residuos.reduce((s, e) => s + e * e, 0) / y.reduce((s, v) => s + (v - my) ** 2, 0);
  return { comeco, inclina, prever, residuos, r2 };
}
const r = reta(folhetos, vendas);
console.log(`vendas = ${r.comeco.toFixed(0)} + ${r.inclina.toFixed(2)} × folhetos | R² = ${r.r2.toFixed(2)}`);
console.log('com 320 folhetos:', r.prever(320).toFixed(0));
console.log('resíduos:', r.residuos.map((e) => Math.round(e)).join(' '));
```
```tela
vendas = 555 + 0.91 × folhetos | R² = 0.96
com 320 folhetos: 847
resíduos: 19 -6 18 -38 7 21 -44 10 -26 39
```

O **R²** diz que parte da variação das vendas a reta acompanha: de 0, nada, a 1, tudo. Ele **não** diz que a reta é o desenho certo nem que uma coisa causa a outra.

## Olhe o que sobrou
Os resíduos devem parecer bagunça. O [manual do NIST](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm) recomenda olhá-los em gráfico, e não só confiar no R². Um desenho neles é um aviso:

```js
const x = [1, 2, 3, 4, 5, 6, 7, 8];
const curva = reta(x, x.map((v) => v * v));
console.log('R²:', curva.r2.toFixed(2));
console.log('sinais:', curva.residuos.map((e) => (e > 0 ? '+' : '-')).join(' '));
```
```tela
R²: 0.95
sinais: + + - - - - + +
```

R² de 0,95 parece ótimo. Mas os sinais formam um desenho: a reta erra para menos nas pontas e para mais no meio. É uma **curva**, e a reta não serve.

## Três tombos
**Sair do mapa.** Os dados vão de 50 a 500 folhetos. Para 10.000, a reta responde, mas ninguém mediu nada ali. Prever fora da faixa é **extrapolar**. Quanto mais longe, menos vale.

**Trocar "junto" por "por causa".** O Caio distribuiu mais folhetos perto da volta às aulas. As vendas subiriam sem folheto nenhum. Para saber a causa, sorteie as semanas, como no [capítulo 7](/disciplinas/analise-de-dados/a-promocao-funcionou).

**Um ponto que manda em tudo.** Uma semana com 5.000 folhetos puxaria a reta sozinha. Refaça sem ela e veja o quanto muda. É o quarto conjunto do [capítulo 3](/disciplinas/analise-de-dados/um-desenho-antes-da-conta).

## A volta à média
Depois de uma semana excelente, a próxima costuma ser pior. Depois de uma péssima, melhor. Não é castigo nem prêmio: o resultado extremo teve um pouco de sorte, e a sorte não se repete por encomenda.

O psicólogo Daniel Kahneman [conta um caso](https://en.wikipedia.org/wiki/Regression_toward_the_mean) com instrutores de voo. Um deles disse que, depois de um elogio, a manobra seguinte costumava sair pior, e, depois de uma bronca, melhor. Era a volta à média: depois de uma manobra muito boa, a seguinte tende a ser mais comum, com ou sem elogio.

O mesmo engano faz parecer que toda medida tomada **no pior momento** funciona.

## Passo a passo: uma reta honesta
1. Desenhe os pontos. Parecem uma reta?
2. Ajuste.
3. Leia a inclinação em voz alta, com unidades.
4. Desenhe os resíduos. Há curva, leque ou ponto sozinho?
5. Tire o ponto mais estranho e refaça. Mudou muito?
6. Escreva a faixa em que a previsão vale.
7. Escreva "anda junto com", e não "causa", se não houve sorteio.

## Para fazer hoje
- [ ] Pense numa medida que melhorou logo depois do pior momento. O que teria acontecido sem ela?
