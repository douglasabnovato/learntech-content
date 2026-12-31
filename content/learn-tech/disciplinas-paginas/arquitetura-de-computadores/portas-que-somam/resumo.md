# Portas que somam

O número do placar é feito de sete risquinhos de luz. Para o de baixo, à esquerda, Davi escreveu a regra com 16 perguntas. A de Lia tem 3. As duas acendem igual. Num circuito, cada pergunta a menos é peça, energia e defeito a menos. Num programa, é uma condição que alguém consegue ler.

**Para quem é.** Quem leu o [capítulo 4](/disciplinas/arquitetura-de-computadores/sim-nao-e-ou). A receita "da tabela para a expressão" e as leis de De Morgan estão em [Da frase ao circuito](/disciplinas/logica-computacional/da-frase-ao-circuito). Elas dizem o que acontece quando o "não" entra num parêntese: o E vira OU, e o OU vira E. **Para ir mais fundo:** a multiplicação, em [Números que não cabem](/disciplinas/organizacao-de-computadores/numeros-que-nao-cabem).

## A ideia central: mesma tabela, mesmo circuito
Dois circuitos são equivalentes quando respondem igual em **todos** os casos. Como os casos são poucos, o computador confere:

```js
function iguais(f, g, letras) {
  for (let n = 0; n < 2 ** letras; n++) {
    const casos = Array.from({ length: letras }, (_, i) => (n >> (letras - 1 - i)) & 1);
    if (Boolean(f(...casos)) !== Boolean(g(...casos))) return `diferentes em ${casos.join('')}`;
  }
  return 'iguais';
}
console.log(iguais((a, b) => a || (a && b), (a) => a, 2));
console.log(iguais((a, b) => a || (!a && b), (a, b) => a || b, 2));
console.log(iguais((a, b, c) => (a && b) || (!a && c), (a, b, c) => b || c, 3));
```
```tela
iguais
iguais
diferentes em 010
```

As duas primeiras são regras que encurtam muito. A terceira é uma simplificação errada, e a resposta mostra **onde** ela falha: A = 0, B = 1, C = 0.

As regras que mais ajudam:

| Se aparece | Troque por | Em palavras |
|---|---|---|
| `A ou (A e B)` | `A` | se A já basta, o resto sobra |
| `A ou (não A e B)` | `A ou B` | o "não A" é óbvio ali |
| `(A e B) ou (A e não B)` | `A` | tanto faz o B |
| `A ou não A` | `1` | sempre |
| `A e não A` | `0` | nunca |

## Exemplo completo: o risquinho de baixo
O algarismo chega em quatro fios, D C B A, que valem 8, 4, 2 e 1. O risquinho de baixo, à esquerda, acende em **0, 2, 6 e 8**.

**1. A receita.** Uma linha para cada caso que acende. São quatro linhas com quatro letras: 16 perguntas.

**2. Olhe o que não muda.** Todos são pares: A é sempre 0. Dos pares, só o 4 fica de fora.

**3. Os casos que não existem.** De 10 a 15 nunca chegam ao placar, que só mostra de 0 a 9. Tanto faz o que o circuito responda. Isso dá **liberdade** para encurtar.

**4. O desenho ajuda.** Ponha os casos num quadro em que vizinhos mudam **uma letra só** (repare na ordem 00, 01, 11, 10). É o **mapa de Karnaugh**. O `x` é "tanto faz":

| D C \ B A | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 1 | 0 | 0 | 1 |
| **01** | 0 | 0 | 0 | 1 |
| **11** | x | x | x | x |
| **10** | 1 | 0 | x | x |

Junte vizinhos em grupos de 2, 4 ou 8. O quadro dá a volta: a primeira coluna é vizinha da última, e a primeira linha, da última.

- Coluna `10` inteira: A = 0 e B = 1. Fica `não A e B`.
- Os quatro cantos: A = 0 e C = 0. Fica `não A e não C`.

**5. Resultado.** `não A e (B ou não C)`. Três letras. Confira nos dez algarismos:

```js
const acende = (n) => { const A = n & 1, B = (n >> 1) & 1, C = (n >> 2) & 1; return !A && (B || !C); };
console.log([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(acende).join(' '));
```
```tela
0 2 6 8
```

## O somador
Somar dois bits dá duas respostas: o que **fica** (XOR) e o que **vai** (E). É o meio somador. Para encadear, é preciso receber também o "vai um" da direita: é o **somador completo**.

```js
function somador(a, b, vem) {
  const meio = a ^ b;
  return { fica: meio ^ vem, vai: (a & b) | (meio & vem) };
}
function somar4(x, y) {
  let vem = 0, total = 0;
  for (let i = 0; i < 4; i++) {
    const { fica, vai } = somador((x >> i) & 1, (y >> i) & 1, vem);
    total |= fica << i; vem = vai;
  }
  return total | (vem << 4);
}
let erros = 0;
for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) if (somar4(x, y) !== x + y) erros++;
console.log(somar4(9, 7), 'erros em 256 contas:', erros);
```
```tela
16 erros em 256 contas: 0
```

Dentro de `somador` há 5 portas. Nenhum `+` foi usado para somar os bits. Cada bit espera o "vai um" do vizinho, e por isso um somador comprido feito assim é lento. Muitos circuitos de verdade calculam o "vai um" adiantado.

## Portas que lembram
Até aqui, a saída depende só do que entra **agora**: é o circuito **combinacional**. Mas o placar lembra. Como, se só há portas?

Ligando a saída de uma na entrada da outra, em círculo. Duas NÃO OU bastam para guardar 1 bit: um fio **liga**, outro **apaga**, e com os dois em 0 ele **mantém**.

```js
const nor = (a, b) => (a || b ? 0 : 1);
let q = 0, nq = 1;
function guardar(liga, apaga) {
  for (let i = 0; i < 3; i++) { q = nor(apaga, nq); nq = nor(liga, q); }
  return q;
}
console.log([[1, 0], [0, 0], [0, 0], [0, 1], [0, 0]].map(([l, a]) => guardar(l, a)).join(' '));
```
```tela
1 1 1 0 0
```

Ligou, manteve, manteve, apagou, manteve. É o circuito **sequencial**: a resposta depende do que já aconteceu. Memória é isso, repetido milhões de vezes.

## Passo a passo: encurtar sem quebrar
1. Escreva a tabela, com os casos que não existem marcados.
2. Procure o que não muda entre os casos que dão 1.
3. Junte os que diferem em uma letra só.
4. Compare a nova com a antiga em **todos** os casos.
5. Ficou curta e difícil de explicar? Dê nome aos pedaços. Quem lê depois também conta.

## Para fazer hoje
- [ ] Ache um `if` com três condições ou mais. Escreva a tabela. Alguma linha nunca acontece?
