# Pontos e ligações

A ponte da rua de baixo caiu. Dalva abre o mapa: "Dá para chegar a todos os pontos de entrega? Quem ficou isolado?" As distâncias não importam agora. Só importa **quem está ligado a quem**.

**Para quem é.** Quem quer representar mapas, amizades ou dependências num programa. **Para ir mais fundo:** as matrizes, os tipos de grafo e os dois percursos em C++, em [Grafos](/disciplinas/estrutura-de-dados-1/grafos).

## A ideia central: esqueça o desenho
Um **grafo** são pontos (**vértices**) e ligações (**arestas**). O desenho pode mudar inteiro, e o grafo continua o mesmo. O que o define é a lista de ligações.

| Situação | Pontos | Ligações |
|---|---|---|
| entregas | lugares | ruas |
| amizades | pessoas | "são amigos" |
| um programa | arquivos | "precisa de" |

Na última, a ligação tem **sentido**: A precisa de B, e B pode não precisar de A. É um grafo **dirigido**.

## Exemplo completo: quem ficou isolado
```js
const ruas = [['Depósito', 'Praça'], ['Depósito', 'Escola'], ['Praça', 'Escola'], ['Escola', 'Posto'], ['Feira', 'Creche']];
function montar(ligacoes) {
  const mapa = new Map();
  for (const [a, b] of ligacoes) {
    if (!mapa.has(a)) mapa.set(a, []);
    if (!mapa.has(b)) mapa.set(b, []);
    mapa.get(a).push(b);
    mapa.get(b).push(a);
  }
  return mapa;
}
const mapa = montar(ruas);
for (const [lugar, vizinhos] of mapa) console.log(`${lugar}: ${vizinhos.join(', ')}`);
```
```tela
Depósito: Praça, Escola
Praça: Depósito, Escola
Escola: Depósito, Praça, Posto
Posto: Escola
Feira: Creche
Creche: Feira
```

Cada rua aparece duas vezes, uma em cada ponta. Isto é a **lista de adjacência**. Agora, a visita:

```js
function alcanca(mapa, inicio) {
  const vistos = new Set([inicio]);
  const fila = [inicio];
  for (const lugar of fila) {
    for (const v of mapa.get(lugar)) {
      if (!vistos.has(v)) { vistos.add(v); fila.push(v); }
    }
  }
  return [...vistos];
}
const chego = alcanca(mapa, 'Depósito');
console.log('chego:', chego.join(', '));
console.log('isolados:', [...mapa.keys()].filter((l) => !chego.includes(l)).join(', '));
```
```tela
chego: Depósito, Praça, Escola, Posto
isolados: Feira, Creche
```

A Feira e a Creche ainda se falam, mas estão num pedaço separado. O conjunto `vistos` é o coração do programa. Sem ele, Depósito → Praça → Depósito → Praça… não acabaria nunca.

## Largura ou profundidade
A visita acima usa uma **fila**, em que sai primeiro quem chegou primeiro: primeiro os vizinhos, depois os vizinhos deles. É a busca em **largura**. Troque a fila por uma **pilha**, em que sai primeiro quem chegou por último, ou por recursão, e a visita vai até o fim de um caminho antes de voltar. É a busca em **profundidade**.

```js
function fundo(mapa, lugar, vistos = new Set()) {
  vistos.add(lugar);
  for (const v of mapa.get(lugar)) if (!vistos.has(v)) fundo(mapa, v, vistos);
  return vistos;
}
const quadra = montar([['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'F']]);
console.log('largura:', alcanca(quadra, 'A').join(' '));
console.log('profundidade:', [...fundo(quadra, 'A')].join(' '));
```
```tela
largura: A B C D E F
profundidade: A B D F C E
```

| \ | Largura | Profundidade |
|---|---|---|
| guarda | uma fila | uma pilha |
| boa para | menos trechos até um lugar | achar voltas, pôr tarefas em ordem |
| memória | cresce com os pontos à espera | cresce com o caminho mais comprido |

As duas passam uma vez por ponto e por ligação: custo da ordem de **pontos + ligações**. Isso vale porque `vistos` é um conjunto, que responde de imediato. Com uma lista e `includes`, cada pergunta percorreria a lista inteira. E as duas, no pior caso, guardam no máximo todos os pontos.

## Tabela ou lista?
A outra forma de guardar é uma tabela com uma linha e uma coluna por ponto: 1 se há ligação, 0 se não. É a **matriz de adjacência**.

```js
const pontos = [...mapa.keys()];
for (const a of pontos) console.log(pontos.map((b) => (mapa.get(a).includes(b) ? 1 : 0)).join(' '), a);
```
```tela
0 1 1 0 0 0 Depósito
1 0 1 0 0 0 Praça
1 1 0 1 0 0 Escola
0 0 1 0 0 0 Posto
0 0 0 0 0 1 Feira
0 0 0 0 1 0 Creche
```

Ela responde "A liga a B?" numa olhada. Mas ocupa n² casas, quase todas com 0. Uma cidade de 10 mil esquinas, com quatro ruas cada, gastaria 100 milhões de casas para guardar 20 mil ruas. Por isso, no mapa, usa-se a lista.

## Conte as pontas
O **grau** de um ponto é quantas ligações ele tem. Somando todos, dá sempre o **dobro** das ligações, porque cada uma tem duas pontas. É uma conferência de graça.

E há uma pergunta antiga. Em 1736, Euler estudou as sete pontes de Königsberg: dá para passar por todas, uma vez cada, e voltar ao começo? **Não dá.** Para voltar, cada ponto precisa de uma entrada e uma saída, e outra, e outra: grau **par**. Lá, os quatro pontos tinham grau ímpar.

## Passo a passo: do problema ao grafo
1. O que é ponto? O que é ligação?
2. A ligação tem sentido? Tem peso?
3. Quantos pontos e quantas ligações? Escolha lista ou tabela.
4. Confira: soma dos graus = 2 × ligações.
5. Marque quem já foi visto **ao entrar** na fila.
6. Teste com um ponto isolado e com uma volta.

## Para fazer hoje
- [ ] Desenhe os cômodos da sua casa como pontos e as portas como ligações. Alguma porta é ponte?
