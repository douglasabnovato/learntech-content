# O caminho mais barato e a volta completa

"Qual é o caminho mais rápido até a Creche?" Renan responde na hora. "E qual é a melhor ordem para passar por **todos** os pontos e voltar?" Parece a mesma pergunta. A primeira se resolve num mapa do país inteiro. A segunda dá trabalho com trinta paradas.

**Para quem é.** Quem viu [pontos e ligações](/disciplinas/algoritmos-e-complexidade/pontos-e-ligacoes) e quer pôr distância nelas.

## A ideia central: chegar é fácil, dar a volta é difícil
Para chegar, uma conta feita serve de degrau para a próxima: se o melhor caminho até a Creche passa pela Escola, ele usa o melhor caminho **até a Escola**. Nada se refaz.

Para dar a volta por todos, isso não vale. A melhor ordem depende do conjunto inteiro, e uma boa escolha agora pode custar caro no fim.

## Exemplo completo: do depósito a cada lugar
Os números são minutos. O método é o de **Dijkstra**: feche sempre o lugar aberto com o menor tempo e veja se, por ele, os vizinhos ficam mais perto.

```js
const minutos = {
  Depósito: { Praça: 4, Escola: 9 },
  Praça: { Depósito: 4, Escola: 3, Feira: 10 },
  Escola: { Depósito: 9, Praça: 3, Feira: 5, Creche: 12 },
  Feira: { Praça: 10, Escola: 5, Creche: 4 },
  Creche: { Escola: 12, Feira: 4 },
};
function caminhos(mapa, inicio) {
  const tempo = Object.fromEntries(Object.keys(mapa).map((l) => [l, Infinity]));
  const veioDe = {};
  const abertos = new Set(Object.keys(mapa));
  tempo[inicio] = 0;
  while (abertos.size > 0) {
    const aqui = [...abertos].reduce((a, b) => (tempo[b] < tempo[a] ? b : a));
    abertos.delete(aqui);
    console.log(`fecha ${aqui} com ${tempo[aqui]}`);
    for (const [v, m] of Object.entries(mapa[aqui])) {
      if (tempo[aqui] + m < tempo[v]) { tempo[v] = tempo[aqui] + m; veioDe[v] = aqui; }
    }
  }
  return { tempo, veioDe };
}
const { tempo, veioDe } = caminhos(minutos, 'Depósito');
const rota = (l) => (l in veioDe ? [...rota(veioDe[l]), l] : [l]);
console.log(rota('Creche').join(' > '), tempo.Creche);
```
```tela
fecha Depósito com 0
fecha Praça com 4
fecha Escola com 7
fecha Feira com 12
fecha Creche com 16
Depósito > Praça > Escola > Feira > Creche 16
```

Acompanhe os tempos. `∞` é "ainda não sei chegar":

| Fechou | Praça | Escola | Feira | Creche |
|---|---|---|---|---|
| Depósito | 4 | 9 | ∞ | ∞ |
| Praça | **4** | 7 | 14 | ∞ |
| Escola | | **7** | 12 | 19 |
| Feira | | | **12** | 16 |
| Creche | | | | **16** |

A Escola começou com 9, direto, e caiu para 7, pela Praça. O caminho com menos trechos nem sempre é o mais rápido.

**Por que fechar é definitivo?** Porque qualquer outro caminho passaria por um lugar aberto, que já está pelo menos tão longe, e só somaria tempo. Isso depende de não haver tempo **negativo**. Com desconto no caminho, use outro método. Um exemplo: de A a B são 2, de A a C são 3, de C a B são −2 e de B a D, 1. O método fecha B com 2 e põe D em 3. Mas, passando por C, chega-se a B com 1 e a D com **2**.

**Quanto custa?** Este código procura o menor olhando todos os abertos, a cada vez: cerca de V × V passos, com V lugares. Em mapas grandes, uma fila de prioridade entrega o menor mais depressa, e o custo fica da ordem de (V + E) log V, com E ligações.

## A volta completa
A entrega de hoje sai do Depósito, passa por quatro lugares e volta. Eis os minutos entre cada par, já pelo melhor caminho, em outro bairro:

```js
const nomes = ['Depósito', 'Abrigo', 'Bairro Novo', 'Colégio', 'Dona Lia'];
const m = [
  [0, 10, 12, 11, 14],
  [10, 0, 13, 5, 8],
  [12, 13, 0, 9, 19],
  [11, 5, 9, 0, 10],
  [14, 8, 19, 10, 0],
];
const volta = (ordem) => ordem.reduce((t, p, i) => t + m[p][ordem[(i + 1) % ordem.length]], 0);
function maisProximo() {
  const ordem = [0];
  while (ordem.length < m.length) {
    const aqui = ordem[ordem.length - 1];
    const faltam = m.map((_, i) => i).filter((i) => !ordem.includes(i));
    ordem.push(faltam.reduce((a, b) => (m[aqui][b] < m[aqui][a] ? b : a)));
  }
  return ordem;
}
function todas(ordem, faltam, melhor) {
  if (faltam.length === 0) { melhor.vistas++; if (volta(ordem) < melhor.minutos) Object.assign(melhor, { minutos: volta(ordem), ordem }); }
  for (const p of faltam) todas([...ordem, p], faltam.filter((x) => x !== p), melhor);
  return melhor;
}
const mostrar = (ordem) => `${ordem.map((p) => nomes[p]).join(' > ')} (${volta(ordem)})`;
console.log('mais próximo:', mostrar(maisProximo()));
const melhor = todas([0], [1, 2, 3, 4], { minutos: Infinity, vistas: 0 });
console.log('a melhor:', mostrar(melhor.ordem), 'entre', melhor.vistas);
```
```tela
mais próximo: Depósito > Abrigo > Colégio > Bairro Novo > Dona Lia (57)
a melhor: Depósito > Bairro Novo > Colégio > Abrigo > Dona Lia (48) entre 24
```

Ir sempre ao **vizinho mais próximo** é rápido de calcular e parece sensato. Aqui, ele deixa a Dona Lia para o fim, do outro lado do bairro, e paga 19 minutos por um trecho que a melhor volta não usa. Testar **todas** as ordens acha a melhor, mas quantas são?

```js
const ordens = (n) => { let f = 1n; for (let i = 2n; i < BigInt(n); i++) f *= i; return f / 2n; };
for (const n of [5, 10, 15, 20]) console.log(n, ordens(n).toLocaleString('pt-BR'));
```
```tela
5 12
10 181.440
15 43.589.145.600
20 60.822.550.204.416.000
```

Com n lugares, contando o Depósito, são (n − 1)! ÷ 2: o começo é fixo, e ir ou voltar pelo mesmo desenho dá o mesmo tempo. Por isso a tela mostrou 24 ordens para 5 lugares, e só 12 são voltas diferentes.

Este é o problema do **caixeiro-viajante**. Ninguém conhece um método que ache sempre a melhor volta em tempo polinomial. Isso **não** quer dizer que só se resolvam casos pequenos: há métodos que descartam multidões de ordens sem testá-las. Um deles, e o que fazer quando nem ele basta, está em [Inteligência Computacional](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos).

## Não misture os dois
| \ | Chegar | Dar a volta |
|---|---|---|
| pergunta | de A até B | por todos, e de volta |
| método | Dijkstra | exato para poucos; aproximado para muitos |
| garantia | o melhor | o melhor, ou "bom o bastante" |
| cresce como | polinômio | explode |

## Passo a passo: que problema é este?
1. É ir de um lugar a outro, ou passar por todos?
2. As ligações têm peso? Se não, a busca em largura basta.
3. Há peso negativo? Então, Dijkstra não serve.
4. É volta por todos? Conte os lugares. Até uns 10, teste todas.
5. Passou disso, combine com quem pediu o que é "bom o bastante".
6. Guarde sempre a resposta simples, para comparar.

## Para fazer hoje
- [ ] Anote as três paradas da sua próxima saída. Quantas ordens existem, e qual é a mais curta?
