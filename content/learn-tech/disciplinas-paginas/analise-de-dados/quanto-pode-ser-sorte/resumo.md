# Quanto pode ser sorte

"A venda média é de 23 reais e 40 centavos", disse o Caio. "Em quantas vendas?", perguntou a Selma. "Doze." "Então", disse ela, "você não sabe os centavos. Talvez nem saiba os reais."

**Para quem é.** Quem já calcula médias e quer saber quanto confiar nelas. **Para ir mais fundo:** de onde sai a curva do sino, em [Somando muitos](/disciplinas/probabilidade/somando-muitos).

## A ideia central: outra semana daria outro número
Se você repetisse a coleta, a média mudaria um pouco. Quanto? Esse balanço tem nome: **erro padrão**. Para a média:

> erro padrão = desvio padrão ÷ raiz de n

O **desvio** diz quanto as vendas diferem entre si. O **erro padrão** diz quanto a **média** balançaria de uma amostra para outra. O primeiro não some com mais dados. O segundo diminui.

Em volta da média, põe-se um **intervalo de confiança**. Com 95%, para amostras não muito pequenas, são cerca de 2 erros padrão para cada lado.

## Exemplo completo: doze vendas
```js
const vendas = [18, 25, 12, 40, 22, 15, 31, 9, 27, 35, 20, 26.8];
const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
const desvio = (v) => { const m = media(v); return Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / (v.length - 1)); };
const T = { 11: 2.201, 23: 2.069, 47: 2.012 };   // da tabela t, para 95%: n - 1 → fator
function intervalo(v) {
  const f = T[v.length - 1], ep = desvio(v) / Math.sqrt(v.length);
  if (!f) throw new Error(`ponha na tabela T o fator para ${v.length - 1}`);
  return { media: +media(v).toFixed(1), erro: +ep.toFixed(2), de: +(media(v) - f * ep).toFixed(1), ate: +(media(v) + f * ep).toFixed(1) };
}
console.log(intervalo(vendas));
```
```tela
{ media: 23.4, erro: 2.68, de: 17.5, ate: 29.3 }
```

Com doze vendas, o fator não é 2: é 2,2. Com poucos dados, o próprio desvio é incerto, e a **tabela t** alarga o intervalo para compensar.

A frase honesta é: "a venda média fica por volta de 23 reais; com estes dados, algo entre 17 e 29".

## O que "95%" quer dizer
Não é "há 95% de chance de a média verdadeira estar aqui". O [manual do NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm) explica: este intervalo contém ou não contém. Os 95% são do **método**: repetindo a coleta muitas vezes, cerca de 95% dos intervalos acertariam. Dá para ver, criando uma loja em que sabemos a resposta:

```js
function sorteador(semente) {
  return () => {
    semente = (semente + 0x6D2B79F5) | 0;
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const acaso = sorteador(6);
const sino = () => Math.sqrt(-2 * Math.log(1 - acaso())) * Math.cos(2 * Math.PI * acaso());
const verdade = 25;
let acertos = 0;
for (let i = 0; i < 5000; i++) {
  const semana = Array.from({ length: 12 }, () => verdade + 9 * sino());
  const { de, ate } = intervalo(semana);
  if (de <= verdade && verdade <= ate) acertos++;
}
console.log(`${acertos} de 5000 intervalos contêm a média verdadeira: ${(acertos / 50).toFixed(1)}%`);
```
```tela
4778 de 5000 intervalos contêm a média verdadeira: 95.6%
```

Um em cada vinte erra. Você não sabe se o seu é esse.

## Quando não há fórmula: sortear de novo
E para a mediana? Há um truque geral, o [*bootstrap*](https://en.wikipedia.org/wiki/Bootstrapping_%28statistics%29): use a sua amostra como se fosse a loja, sorteie dela, **com repetição**, outra amostra do mesmo tamanho. Faça isso muitas vezes e veja quanto o resultado balança.

```js
const mediana = (v) => { const f = [...v].sort((a, b) => a - b), m = f.length / 2; return f.length % 2 ? f[Math.floor(m)] : (f[m - 1] + f[m]) / 2; };
function balanco(v, conta, vezes = 5000) {
  const r = Array.from({ length: vezes }, () => conta(v.map(() => v[Math.floor(acaso() * v.length)]))).sort((a, b) => a - b);
  return [r[Math.floor(vezes * 0.025)], r[Math.floor(vezes * 0.975)]].map((x) => +x.toFixed(1));
}
console.log('mediana', mediana(vendas), '→', balanco(vendas, mediana));
console.log('média  ', media(vendas).toFixed(1), '→', balanco(vendas, media));
```
```tela
mediana 23.5 → [ 16.5, 29 ]
média   23.4 → [ 18.3, 28.5 ]
```

Ele não cria informação. Se a amostra é torta, o *bootstrap* repete a torteza. E, com poucos dados, costuma dar intervalos um pouco estreitos demais.

## Porcentagem também tem margem
A conta da margem de uma pesquisa está em [Somando muitos](/disciplinas/probabilidade/somando-muitos). Aqui fica o que ajuda no balcão. No pior caso, perto de 50%, há um atalho: a margem de 95% é mais ou menos **1 ÷ raiz de n**. Com 100 pessoas, 10 pontos; com 1.000, 3 pontos.

O atalho falha perto de 0% e de 100%. Ninguém reclamou em 30 vendas? A margem não é zero. Uma regra prática diz que a taxa real pode chegar a uns **3 ÷ n**: aqui, 10%.

## Passo a passo: dizer a incerteza
1. Pergunte antes: a amostra foi sorteada? O intervalo só mede o **acaso**, e não o viés.
2. Escreva n junto da média.
3. Calcule desvio e erro padrão. Não troque um pelo outro.
4. Com menos de umas 30 observações, use a tabela t.
5. Arredonde pelo erro.
6. Escreva em palavras: "por volta de, algo entre".
7. A decisão muda dentro do intervalo? Se não muda, já basta.

## Para fazer hoje
- [ ] Pegue uma média que você usa e escreva em quantos valores ela se apoia.
