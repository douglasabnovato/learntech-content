# Um desenho antes da conta

O Caio mostrou um gráfico: as vendas de maio eram uma torre ao lado da casinha de abril. "Dobrou!" A Selma, vizinha que estuda ADS, apontou para o canto. O eixo não começava no zero. Começava em 9.800. As vendas tinham ido de 10.000 para 10.200.

**Para quem é.** Quem vai mostrar números a alguém, ou acreditar nos de outra pessoa.

## A ideia central: o resumo esconde, o desenho mostra
Um gráfico serve primeiro a **você**, para ver a forma dos dados antes de resumir. Depois serve aos outros, para verem o que você viu.

| Pergunta | Desenho |
|---|---|
| Quanto de cada tipo? | **barras**, começando no zero |
| Como se espalham os valores? | **histograma**: barras por faixa |
| Como mudou no tempo? | **linha** |
| Duas medidas andam juntas? | **pontos** |
| Como se comparam vários grupos? | **caixas** (*boxplot*), com mediana e quartis |

## Exemplo completo: quatro listas, o mesmo resumo
Em 1973, o estatístico Francis Anscombe montou [quatro conjuntos de dados](https://en.wikipedia.org/wiki/Anscombe%27s_quartet). Aqui estão eles, com a conta e o desenho:

```js
const x = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
const conjuntos = {
  I: [x, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]],
  II: [x, [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]],
  III: [x, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]],
  IV: [[8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]],
};
const media = (v) => v.reduce((s, a) => s + a, 0) / v.length;
function ligacao(a, b) {                     // correlação: de -1 a 1
  const [ma, mb] = [media(a), media(b)];
  const s = (f) => a.reduce((t, _, i) => t + f(a[i] - ma, b[i] - mb), 0);
  return s((p, q) => p * q) / Math.sqrt(s((p) => p * p) * s((_, q) => q * q));
}
for (const [nome, [a, b]] of Object.entries(conjuntos))
  console.log(nome.padEnd(3), 'médias', media(a).toFixed(1), media(b).toFixed(1), '| correlação', ligacao(a, b).toFixed(2));
```
```tela
I   médias 9.0 7.5 | correlação 0.82
II  médias 9.0 7.5 | correlação 0.82
III médias 9.0 7.5 | correlação 0.82
IV  médias 9.0 7.5 | correlação 0.82
```

Os quatro parecem iguais. Agora em pontos:

```js
function pontos([a, b]) {
  const tela = Array.from({ length: 6 }, () => Array(17).fill('·'));
  a.forEach((v, i) => { tela[5 - Math.min(5, Math.floor((b[i] - 3) / 1.7))][v - 3] = 'o'; });
  return tela.map((l) => l.join('')).join('\n');
}
for (const nome of ['I', 'II', 'III', 'IV']) console.log(nome + '\n' + pontos(conjuntos[nome]));
```
```tela
I
·················
·········o·o·····
······o·o········
···o·o·o··o······
··o·o············
·o···············
II
·················
·················
·····ooooooo·····
····o············
··oo·············
·o···············
III
··········o······
·················
·········o·o·····
····ooooo········
·ooo·············
·················
IV
················o
·················
·····o···········
·····o···········
·····o···········
·················
```

O primeiro é uma nuvem em torno de uma reta. O segundo é uma curva. O terceiro é uma reta com um ponto fora. No quarto, um ponto só cria a "ligação" inteira; os outros dez estão na mesma coluna, e alguns se cobrem. A conta não avisou nada disso.

## O histograma da papelaria
```js
const vendas = [8, 12, 15, 9, 14, 11, 18, 12, 11, 45, 52, 48, 55, 13, 10, 50];
function faixas(v, largura) {
  const caixas = new Map();
  for (const a of v) { const de = Math.floor(a / largura) * largura; caixas.set(de, (caixas.get(de) ?? 0) + 1); }
  for (let de = 0; de <= Math.max(...v); de += largura) console.log(`${String(de).padStart(2)} a ${de + largura - 1}: ${'#'.repeat(caixas.get(de) ?? 0)}`.trimEnd());
}
faixas(vendas, 10);
console.log('média:', media(vendas).toFixed(1));
```
```tela
 0 a 9: ##
10 a 19: #########
20 a 29:
30 a 39:
40 a 49: ##
50 a 59: ###
média: 23.9
```

A faixa "10 a 19" vai de 10 até antes de 20. São **dois** públicos: quem leva umas poucas coisas e quem leva a lista escolar. A média cai no vazio entre eles, onde não há ninguém.

Mude a largura da faixa e o desenho muda. Largas demais escondem os dois grupos; estreitas demais viram ruído. Experimente mais de uma.

## Quatro jeitos de enganar sem mentir
- **Cortar o eixo** das barras. A barra compara pelo **comprimento**, e por isso começa no zero. Numa linha, cortar pode ser útil; avise.
- **Escolher o pedaço.** "As vendas caem desde fevereiro." Numa papelaria, caem todo ano.
- **Dois eixos** com escalas diferentes. Quem desenha escolhe onde as linhas se cruzam.
- **Volume e perspectiva.** Dobrar a altura **e** a largura de um desenho faz a área parecer quatro vezes maior.

## Para todo mundo ler
Não use só a cor para separar grupos: há quem não a distinga. Ponha o nome ao lado da linha. Escreva o que o gráfico mostra no **título**: "Metade das vendas fica abaixo de 14 reais" ajuda mais que "Vendas". E ofereça a tabela.

## Passo a passo: do dado ao desenho
1. Escreva a pergunta.
2. Escolha o desenho pela tabela.
3. Faça um esboço feio, só para você.
4. Procure grupos, buracos, curvas e pontos sozinhos.
5. Confira o eixo e a unidade.
6. Ponha a conclusão no título.
7. Mostre a alguém por cinco segundos. O que a pessoa entendeu?

## Para fazer hoje
- [ ] Ache um gráfico de barras numa notícia. O eixo começa no zero?
