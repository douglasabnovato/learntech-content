# Dividir a conta entre muitos

A prefeitura pediu à companhia o consumo médio por bairro. Os papéis antigos, de antes dos medidores novos, estavam em três caixas. A Iolanda deu uma caixa para cada pessoa: Davi, Rute e ela mesma.

Uma hora depois, cada um trouxe a sua média do bairro Lagoa: 10, 20 e 60. A Rute somou, dividiu por três e escreveu 30.

— Espera — disse o Davi. — Na sua caixa havia quantas casas da Lagoa?
— Uma só, a de 60.
— Na minha, eram oito.

Os três contaram certo. A conta de juntar é que estava errada.

**Para quem é.** Para quem quer entender o que acontece quando várias máquinas dividem um trabalho.

## A ideia central: cada um conta a sua parte, e a junção precisa dar certo
Dividir o trabalho tem três tempos. O nome mais famoso para eles é [MapReduce](https://en.wikipedia.org/wiki/MapReduce), que nasceu no Google e virou nome comum:

| Tempo | O que faz | Com as caixas |
|---|---|---|
| **mapear** | cada máquina lê o seu pedaço e solta pares *chave, valor* | cada pessoa anota "Lagoa, 12 mil litros" |
| **embaralhar** (*shuffle*) | os pares da mesma chave viajam para o mesmo lugar | todos os papéis da Lagoa vão para uma mesa |
| **reduzir** | cada mesa junta os valores da sua chave | a mesa da Lagoa faz a conta final |

O segundo tempo costuma ser o mais caro, porque o dado **viaja pela rede**. Boa parte do trabalho de quem programa com muitas máquinas é fazer viajar menos.

Para viajar menos, cada máquina pode adiantar a conta do seu pedaço. Só funciona se der para **juntar pedaços sem mudar o resultado**. Soma, contagem, máximo e mínimo permitem. Média, não. A saída é levar a **soma e a quantidade**, e dividir só no fim.

## Exemplo completo: três máquinas e cinco bairros
Trinta mil leituras inventadas, dez mil em cada máquina. O sorteio usa sempre a mesma sequência, para dar o mesmo resultado em qualquer computador.

```js
let semente = 42;
const sorteio = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
const bairros = ['Centro', 'Lagoa', 'Morro', 'Porto', 'Vila'];
const pedacos = [0, 1, 2].map(() => Array.from({ length: 10_000 }, () => {
  const b = bairros[Math.floor(sorteio() * 5)];
  return { bairro: b, litros: Math.round(200 + bairros.indexOf(b) * 50 + sorteio() * 300) };
}));

const mapear = (pedaco) => pedaco.map((l) => [l.bairro, { soma: l.litros, n: 1 }]);
const juntar = (a, b) => ({ soma: a.soma + b.soma, n: a.n + b.n });
const porChave = (pares) => {
  const mesa = new Map();
  for (const [chave, v] of pares) mesa.set(chave, mesa.has(chave) ? juntar(mesa.get(chave), v) : v);
  return [...mesa];
};

const direto = pedacos.flatMap(mapear);
const adiantado = pedacos.flatMap((p) => porChave(mapear(p)));
console.log('viajam sem adiantar:', direto.length, '| adiantando:', adiantado.length);

const a = porChave(direto).sort(), b = porChave(adiantado).sort();
console.log('mesmo resultado:', JSON.stringify(a) === JSON.stringify(b));
for (const [bairro, v] of b) console.log(bairro.padEnd(7), v.n, (v.soma / v.n).toFixed(1));
```
```tela
viajam sem adiantar: 30000 | adiantando: 15
mesmo resultado: true
Centro  6156 349.4
Lagoa   5985 398.1
Morro   5952 446.3
Porto   5856 496.7
Vila    6051 548.7
```

O mesmo resultado, com quinze pares na rede no lugar de trinta mil. A função `porChave` serve para os dois lados: para adiantar em cada máquina e para reduzir no fim. Quem adianta se chama *combiner*.

A média da Rute, agora com a conta certa:

```js
const caixas = [{ soma: 80, n: 8 }, { soma: 60, n: 3 }, { soma: 60, n: 1 }];
const medias = caixas.map((c) => c.soma / c.n);
console.log('médias de cada caixa:', medias.join(', '));
console.log('média das médias:', medias.reduce((s, m) => s + m) / 3);
const total = caixas.reduce(juntar);
console.log('média certa:', (total.soma / total.n).toFixed(1));
```
```tela
médias de cada caixa: 10, 20, 60
média das médias: 30
média certa: 16.7
```

### Dez máquinas não vão dez vezes mais depressa
Sempre sobra uma parte que ninguém divide: preparar a lista, esperar o último, escrever o resultado. A [lei de Amdahl](https://en.wikipedia.org/wiki/Amdahl%27s_law) calcula o teto. Se metade do trabalho pode ser dividida, nem mil máquinas passam do dobro.

```js
const ganho = (parteDivisivel, maquinas) => 1 / ((1 - parteDivisivel) + parteDivisivel / maquinas);
for (const p of [0.5, 0.95]) {
  console.log(`${p * 100}% divisível:`, [10, 100, 1000].map((m) => ganho(p, m).toFixed(1) + 'x').join(' '));
}
```
```tela
50% divisível: 1.8x 2.0x 2.0x
95% divisível: 6.9x 16.8x 19.6x
```

E a conta supõe pedaços iguais. Se um bairro tiver metade da cidade, a mesa dele trabalha enquanto as outras esperam. O nome disso é **desbalanceamento** (*skew*).

## Passo a passo: dividir uma conta
1. Escreva a conta para uma máquina e confira com poucos dados.
2. Escolha a **chave**: por bairro, por dia, por casa.
3. Pergunte se dá para juntar pedaços. Se não dá, ache o que levar: soma e quantidade, por exemplo.
4. Adiante a conta em cada pedaço antes de mandar pela rede.
5. Veja se uma chave tem dados demais.
6. Compare o resultado dividido com o de uma máquina só, numa amostra.

## Para fazer hoje
- [ ] Ache um relatório que mostre "média das médias" e refaça a conta com soma e quantidade.
