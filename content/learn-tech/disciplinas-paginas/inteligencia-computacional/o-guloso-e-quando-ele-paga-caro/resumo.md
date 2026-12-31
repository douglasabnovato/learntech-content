# O guloso, e quando ele paga caro

Pegue o melhor agora, e não olhe para trás. É o jeito mais rápido de decidir, e às vezes é perfeito. Outras vezes, a economia de hoje é a conta de amanhã. Dá para saber antes?

**Antes de começar:** as quatro peças, do [capítulo 1](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos).

## A ideia central: escolher sem voltar atrás
O método **guloso** monta a solução pedaço por pedaço. Em cada passo, pega o que parece melhor. Nunca desfaz. Por isso é veloz, e por isso erra.

## Exemplo completo: três casos pequenos

**O troco.** Com moedas de 1, 3 e 4, dar 6:

- o guloso pega a maior que cabe: 4, 1, 1. São **3** moedas;
- o melhor: 3, 3. São **2**.

Com as moedas brasileiras de centavos (5, 10, 25, 50), o guloso acerta. O mesmo método, outro caso.

```js
function troco(moedas, valor) {
  const dadas = [];
  for (const m of [...moedas].sort((a, b) => b - a))
    while (valor >= m) {
      dadas.push(m);
      valor -= m;
    }
  return dadas;
}
console.log(troco([1, 3, 4], 6)); // [ 4, 1, 1 ]
console.log(troco([5, 10, 25, 50], 40)); // [ 25, 10, 5 ]
```

**A rua.** O carteiro está no 0. As casas ficam em 1, −2, 5 e −10. Indo sempre à mais perto:

- 1, −2, 5, −10: anda 1 + 3 + 7 + 15 = **26**;
- melhor: 1, 5, −2, −10: anda **20**.

**A carga.** São 10 horas de caminhão:

| Cliente | Horas | Valor | Valor por hora |
|---|---|---|---|
| A | 6 | 30 | 5 |
| B | 5 | 24 | 4,8 |
| C | 5 | 24 | 4,8 |

O guloso pega A, que rende mais por hora. Sobram 4 horas, e não cabe mais nada: **30**. B e C juntos dariam **48**.

Nos três, a escolha fazia sentido **sozinha**. O que faltou foi ver o que ela impedia.

## Ligar pontos: o atalho que ninguém pediu
Três bairros precisam de cabo. Há uma praça no meio, a X, que não precisa:

| Trecho | Custo |
|---|---|
| A–B | 4 |
| B–C | 4 |
| A–C | 4 |
| A–X | 2 |
| B–X | 2,5 |
| C–X | 2,5 |

O guloso começa em A e puxa sempre o bairro mais perto do que já está ligado. Pela praça, B fica a 4,5. Direto, a 4. Ele vai direto, e faz o mesmo com C: **8**.

O melhor passa pela praça: 2 + 2,5 + 2,5 = **7**. Para os dois primeiros, ela não compensa. Só compensa para três, e o guloso não vê três.

Este é o [problema de Steiner](https://en.wikipedia.org/wiki/Steiner_tree_problem): ligar **alguns** pontos, podendo usar os outros. É difícil em geral. Mas se **todos** os pontos forem obrigatórios, fica fácil: pegue sempre o trecho mais barato que não feche um círculo, e o guloso é perfeito. O que complica é ter de escolher por onde passar.

O conserto usual: depois do guloso, tente pôr cada ponto livre na lista dos obrigatórios, um por vez, e refaça. Com X obrigatória, ele acha o 7. E mesmo sem conserto há garantia: dá sempre menos que o dobro do melhor. Com só **dois** pontos obrigatórios, o problema é o caminho mais curto, de [Algoritmos, capítulo 10](/disciplinas/algoritmos-e-complexidade/o-caminho-mais-barato-e-a-volta-completa).

## Num mapa maior
No mapa de 15 pontos do [capítulo 1](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos), ir sempre ao mais perto dá 427,4. O melhor possível é 373,5. São **14%** a mais. Junte estas linhas ao programa de lá:

```js
function maisPerto(d) {
  const rota = [0];
  while (rota.length < d.length) {
    const daqui = d[rota.at(-1)];
    let melhor = -1;
    for (let i = 1; i < d.length; i++)
      if (!rota.includes(i) && (melhor < 0 || daqui[i] < daqui[melhor])) melhor = i;
    rota.push(melhor);
  }
  return rota;
}
console.log(tamanho(maisPerto(d), d).toFixed(1)); // 427.4
```

Nos mapas 1, 2, 3 e 5, os números são 12%, 13%, 0% e 3%.

O estrago costuma ficar no fim. Os pontos deixados para trás, "um pouco longe", precisam ser buscados um a um.

## Por que começar por ele mesmo assim
- Dá uma resposta na hora.
- É a régua: um método caro que não ganha do guloso não serve.
- É o ponto de partida dos outros, que vão consertá-lo.

A [demonstração](/laboratorio/o-guloso-e-quando-ele-paga-caro) dá o troco, anda na rua, enche o caminhão e liga os três bairros, com a escolha de cada passo e o que ela impediu.

## Passo a passo: um guloso decente
1. Escolha o critério: o mais perto, o que rende mais, o que vence antes.
2. Monte à mão um caso de 4 itens e tente **enganar** o critério.
3. Tente dois ou três critérios. Fique com o melhor resultado de cada caso.
4. Confira as regras a cada passo, e não só no fim.
5. Compare com o exato em casos pequenos.

## Para fazer hoje
Pegue uma regra "sempre o melhor primeiro" que você usa. Invente um caso de quatro itens que a engane.
