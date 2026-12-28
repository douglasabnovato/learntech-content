# Juntar sem ninguém dizer o nome

São nove ruas e três caminhões. Ivone quer dividir as ruas por jeito de juntar lixo reciclável, e não por mapa. Ninguém disse quais ruas são parecidas nem quantos tipos existem. Só há duas anotações por rua: sacos de papel e sacos de plástico por semana.

**Para quem é.** Quem tem dados sem resposta certa.

## A ideia central: perto dos seus, longe dos outros
Sem rótulo, o programa não aprende "o nome". Ele procura **forma** nos dados. O pedido mais comum é o de **agrupar**: itens do mesmo grupo devem estar perto uns dos outros.

O método mais conhecido é o **k-médias** (*k-means*). Você diz quantos grupos quer, k, e ele repete dois passos:

1. cada ponto vai para o **centro** mais próximo;
2. cada centro vai para a **média** dos seus pontos.

Quando nenhum centro anda, acabou.

## Exemplo completo: as nove ruas
```js
const ruas = [[3, 2], [4, 3], [2, 3], [12, 4], [13, 3], [11, 5], [5, 14], [4, 13], [6, 15]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
function agrupar(centros) {
  while (true) {
    const dono = ruas.map((r) => {
      const ds = centros.map((c) => dist(r, c));
      return ds.indexOf(Math.min(...ds));
    });
    const novos = centros.map((c, i) => {
      const meus = ruas.filter((_, j) => dono[j] === i);
      if (!meus.length) return c;
      return [0, 1].map((k) => meus.reduce((s, r) => s + r[k], 0) / meus.length);
    });
    if (novos.every((n, i) => dist(n, centros[i]) === 0)) {
      const aperto = ruas.reduce((s, r, j) => s + dist(r, novos[dono[j]]) ** 2, 0);
      return { dono: dono.join(' '), aperto: Math.round(aperto * 10) / 10 };
    }
    centros = novos;
  }
}
console.log('começo espalhado:', agrupar([ruas[0], ruas[3], ruas[6]]));
console.log('começo amontoado:', agrupar([ruas[0], ruas[1], ruas[2]]));
```
```tela
começo espalhado: { dono: '0 0 0 1 1 1 2 2 2', aperto: 10.7 }
começo amontoado: { dono: '0 0 2 1 1 1 1 1 1', aperto: 232.5 }
```

O primeiro achou três grupos de três: ruas com pouco de tudo, ruas de papel e ruas de plástico. O segundo parou num resultado muito pior: dois grupos dividem as ruas pequenas, e o terceiro ficou com papel e plástico misturados. O programa não avisa. O **aperto**, a soma das distâncias ao quadrado até o centro, é que mostra: 10,7 contra 232,5.

Daí o costume: rodar várias vezes, com começos diferentes, e ficar com o menor aperto.

## Quantos grupos?
O aperto sempre cai quando k cresce. Com um grupo por rua, dá zero, e não serve para nada. Aqui dá para testar todos os começos que saem das próprias ruas e ver onde ele **para de cair muito**:

```js
function melhorCom(k) {
  let melhor = Infinity;
  (function escolher(i, centros) {
    if (centros.length === k) { melhor = Math.min(melhor, agrupar(centros).aperto); return; }
    for (; i < ruas.length; i++) escolher(i + 1, [...centros, ruas[i]]);
  })(0, []);
  return melhor;
}
console.log([1, 2, 3, 4, 5].map((k) => `${k}: ${melhorCom(k)}`).join(' | '));
```
```tela
1: 374.9 | 2: 134.8 | 3: 10.7 | 4: 7.7 | 5: 4.7
```

De 2 para 3, despenca. De 3 para 4, quase nada. É o "cotovelo". Mas a conta não dá a última palavra: se só há dois caminhões, k é 2.

## Quando o grupo não é redondo
O k-médias pensa em bolas em volta de um centro. Uma fila de casas ao longo de um rio não é uma bola. Outra ideia é a de **densidade**: conte quantos vizinhos cada ponto tem num raio. Quem tem bastante gente em volta é miolo de grupo, e miolos vizinhos se emendam. Quem não é miolo nem está perto de um é **ponto solto**, e ninguém é obrigado a entrar num grupo.

```js
const casas = [[0, 0], [1, 0], [2, 1], [3, 1], [4, 2], [5, 2], [6, 3], [1, 8]];
const vizinhas = casas.map((c) => casas.filter((o) => o !== c && dist(c, o) <= 1.5).length);
console.log(vizinhas.join(' '));
```
```tela
1 2 2 2 2 2 1 0
```

As sete primeiras formam uma corrente. A última não tem ninguém no raio de 1,5: pode ser um erro de cadastro, ou justamente a casa que interessa. O método conhecido dessa família é o **DBSCAN**.

## Menos colunas
Com trinta anotações por rua, ninguém enxerga nada. **Reduzir a dimensão** é trocar muitas colunas por poucas, perdendo o mínimo. O caso mais simples: "sacos" e "quilos" sobem e descem juntos, e uma das duas basta. O método mais usado, a **análise de componentes principais** (PCA), procura a direção em que os dados mais se espalham e mede tudo ao longo dela. O preço: a coluna nova é uma mistura e não tem nome.

## Passo a passo: agrupar com os pés no chão
1. Para que servirão os grupos? Sem uso, pare aqui.
2. Olhe os valores vazios e os zeros.
3. Ponha as colunas na mesma escala.
4. Rode com vários começos e guarde o de menor aperto.
5. Teste alguns valores de k e veja o cotovelo.
6. Abra cinco itens de cada grupo. Dá para dar um nome ao grupo? Se não, desconfie.

## Para fazer hoje
- [ ] Ponha moedas e botões na mesa e separe em três montes sem dizer a regra. Peça a alguém que adivinhe o que você olhou.
