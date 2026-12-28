# Dez por cento de quê?

O uniforme da banda custava 200 reais. A loja subiu 10%. A Duda reclamou, e a loja, gentil, deu 10% de desconto.

— Voltou ao preço de antes — disse o maestro Odilon, contente.

A Duda olhou a etiqueta. 198.

— Ficou mais barato! — disse ele, mais contente ainda.

— Ficou estranho, maestro.

**Para quem é.** Para quem calcula 10% de cabeça e desconfia do resto.

## A ideia central: porcentagem sempre é **de** alguma coisa

Por cento quer dizer "em cada cem". 10% é 10 ÷ 100, ou 0,10. Sozinha, a porcentagem não é um valor: falta dizer **de quê**. Esse "de quê" se chama **base**.

- Subir 10% de 200 é somar 20: 220.
- Baixar 10% de **220** é tirar **22**: 198.

O número 10 era o mesmo. A base mudou.

### O jeito curto: multiplicar uma vez

| Quero | Multiplico por |
|---|---|
| aumentar 10% | 1,10 |
| descontar 10% | 0,90 |
| aumentar 3,5% | 1,035 |
| descontar 25% | 0,75 |

Para mudanças seguidas, multiplique os fatores: 1,10 × 0,90 = 0,99. Ficou em 99% do preço, ou 1% **menos**.

## Exemplo completo: desfazer e comparar

```js
let preco = 200;
for (const [nome, fator] of [['sobe 10%', 1.10], ['desce 10%', 0.90]]) {
  preco *= fator;
  console.log(`${nome}: ${preco.toFixed(2)}`);
}
for (const alta of [10, 25, 50, 100])
  console.log(`para desfazer uma alta de ${alta}%, desconto de ${(100 * alta / (100 + alta)).toFixed(1)}%`);
```
```tela
sobe 10%: 220.00
desce 10%: 198.00
para desfazer uma alta de 10%, desconto de 9.1%
para desfazer uma alta de 25%, desconto de 20.0%
para desfazer uma alta de 50%, desconto de 33.3%
para desfazer uma alta de 100%, desconto de 50.0%
```

Depois de dobrar de preço, basta um desconto de 50% para voltar ao começo. É assim que se faz uma "metade do preço" que não dá nada a ninguém.

### Por cento e pontos percentuais

Na banda, 40% tocavam metais. Agora são 44%. Subiu quanto?

- **4 pontos percentuais:** 44 − 40.
- **10%:** 4 é um décimo de 40.

As duas frases estão certas, e dizem coisas [diferentes](https://en.wikipedia.org/wiki/Percentage_point). Quem quer assustar escolhe a maior. Escreva qual é a sua.

## Razão e proporção: comparar dividindo

**Razão** é uma divisão que compara. A banda tem 45 sopros e 15 percussões: 45 ÷ 15 = 3. São 3 sopros **para cada** percussão. Escreve-se 3 : 1.

**Proporção** é a igualdade entre duas razões. 45 : 15 = 3 : 1.

Repartir em proporção é o uso mais comum. Três bandas dividem um cachê de 6.000 conforme o número de músicos:

```js
const musicos = { 'Lira do Vale': 60, 'Santa Cecília': 30, 'União': 60 };
const cache = 6000;
const todos = Object.values(musicos).reduce((a, b) => a + b, 0);
for (const [banda, n] of Object.entries(musicos))
  console.log(`${banda}: ${n} de ${todos} = ${(100 * n / todos).toFixed(0)}%, recebe ${cache * n / todos}`);
```
```tela
Lira do Vale: 60 de 150 = 40%, recebe 2400
Santa Cecília: 30 de 150 = 20%, recebe 1200
União: 60 de 150 = 40%, recebe 2400
```

Some as partes: 6.000. Se não fechar, há erro ou arredondamento. Com centavos, decida antes quem fica com o que sobra.

## Passo a passo: não cair em porcentagem

1. Pergunte: **de quê?** Escreva a base.
2. Transforme em fator: 1 **mais** a taxa, para aumentar; 1 **menos** a taxa, para descontar.
3. Mudanças seguidas? Multiplique os fatores. Nunca some as taxas.
4. Comparando porcentagens? Diga se são pontos ou por cento.
5. Peça os números de antes e de depois.
6. Estime de cabeça: 10% é andar uma casa com a vírgula, para a esquerda; 5% é a metade disso.
7. Confira ao contrário: o resultado dividido pelo fator volta ao começo?

## Para fazer hoje

- [ ] Ache uma porcentagem numa notícia ou propaganda e escreva: de quê?
