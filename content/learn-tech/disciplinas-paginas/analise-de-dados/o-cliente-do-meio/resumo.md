# O cliente do meio

"Nosso cliente gasta 41 reais", anunciou o Caio. A Dona Nair passou o dia no balcão procurando essa pessoa. Quase todo mundo gastou menos de vinte. Uma escola tinha comprado 300 reais em cartolina, e a média foi atrás dela.

**Para quem é.** Quem usa média para tudo. **Para ir mais fundo:** a média e a variação como contas de chance, em [Quanto dá em média](/disciplinas/probabilidade/quanto-da-em-media) e em [Quanto isso balança](/disciplinas/probabilidade/quanto-isso-balanca).

## A ideia central: um número para o centro, outro para o espalhamento
Resumir é perder informação de propósito. Para perder pouco, são precisos pelo menos **dois** números: onde fica o meio e quanto os valores se afastam dele, o que os livros chamam de **dispersão**.

| Medida | Como se acha | Um valor muito alto… |
|---|---|---|
| **média** | soma dividida pela quantidade | puxa bastante |
| **mediana** | o do meio, com todos em fila | quase não mexe |
| **moda** | o mais comum | não mexe |
| **desvio padrão** | distância típica até a média | puxa bastante |
| **intervalo entre quartis** | a faixa da metade central | quase não mexe |

**Quartis** cortam a fila em quatro partes. Até o primeiro está **cerca de** um quarto dos valores; até o terceiro, cerca de três quartos.

## Exemplo completo: um dia de balcão
```js
const vendas = [8, 12, 15, 9, 14, 300, 11, 18, 12, 11];
const emFila = (v) => [...v].sort((a, b) => a - b);
const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
function corte(v, p) {                       // o valor abaixo do qual está a parte p
  const f = emFila(v), i = (f.length - 1) * p, de = Math.floor(i);
  return f[de] + (i - de) * ((f[de + 1] ?? f[de]) - f[de]);
}
const mediana = (v) => corte(v, 0.5);
const desvio = (v) => { const m = media(v); return Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / (v.length - 1)); };
const resumo = (v) => ({ n: v.length, media: +media(v).toFixed(1), mediana: mediana(v), desvio: +desvio(v).toFixed(1), quartis: [corte(v, 0.25), corte(v, 0.75)] });
console.log('com a escola:', resumo(vendas));
console.log('sem a escola:', resumo(vendas.filter((x) => x < 100)));
```
```tela
com a escola: { n: 10, media: 41, mediana: 12, desvio: 91, quartis: [ 11, 14.75 ] }
sem a escola: { n: 9, media: 12.2, mediana: 12, desvio: 3.1, quartis: [ 11, 14 ] }
```

A escola mais que triplicou a média e multiplicou o desvio por quase trinta. A mediana ficou em 12.

E qual é a certa? **Depende da pergunta:**

- "Quanto entra no caixa por venda?" A **média**. Média vezes quantidade dá o total, e a escola pagou de verdade.
- "Quanto gasta quem está no meio da fila dos que **compram**?" A **mediana**. Metade gasta até isso, e metade, disso para cima.

O erro não é usar a média. É dizer "o cliente típico" e mostrar a média.

## O `sort` que não ordena números
O JavaScript ordena como **texto**, se você não disser o contrário:

```js
console.log([8, 12, 300, 9].sort());
console.log([8, 12, 300, 9].sort((a, b) => a - b));
```
```tela
[ 12, 300, 8, 9 ]
[ 8, 9, 12, 300 ]
```

A mediana da primeira lista sairia errada, sem nenhum aviso.

## O valor estranho
Uma regra comum marca o que passa de **uma vez e meia** o intervalo entre quartis, para fora deles. É só um alarme:

```js
function estranhos(v) {
  const [q1, q3] = [corte(v, 0.25), corte(v, 0.75)], folga = 1.5 * (q3 - q1);
  return { de: q1 - folga, ate: q3 + folga, fora: v.filter((x) => x < q1 - folga || x > q3 + folga) };
}
console.log(estranhos(vendas));
```
```tela
{ de: 5.375, ate: 20.375, fora: [ 300 ] }
```

O 300 da escola é verdadeiro. O 4.000 da borracha era erro. O alarme toca nos dois. Só quem conhece a loja sabe a diferença. Tirar um valor porque "atrapalha a conta" é mudar o resultado, e precisa ser dito.

## Dividir por n ou por n menos 1?
O nosso `desvio` divide por `n - 1`. É o costume quando os dados são uma **amostra** e queremos falar do todo: as distâncias medidas até a média da própria amostra saem um pouco pequenas, e a divisão por menos corrige. Se você tem **todos** os valores e só quer descrevê-los, divida por `n`. Com muitos dados, quase não muda.

## Passo a passo: resumir uma coluna
1. Ponha em fila e olhe as pontas.
2. Calcule média e mediana. Estão longe uma da outra? Há valores puxando.
3. Mostre um centro **e** uma medida de espalhamento.
4. Use média com desvio, ou mediana com quartis.
5. Confira cada valor estranho na origem.
6. Diga quantos valores entraram.
7. Escolha pela pergunta, e não pelo número mais bonito.

## Para fazer hoje
- [ ] Ache uma média numa notícia ou num relatório. Pergunte: quem puxa esse número?
