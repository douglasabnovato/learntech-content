# A árvore que não entorta

As etiquetas novas do depósito saem numeradas: 1, 2, 3, 4… Cada caixa entra à direita da anterior, e a árvore de Renan virou uma fila comprida. "Ela precisa se arrumar sozinha", diz Dalva. E precisa se arrumar **sem** parar o depósito.

**Para quem é.** Quem viu a [árvore de busca](/disciplinas/algoritmos-e-complexidade/procurar-descendo) e o pior caso dela. **Para ir mais fundo:** a remoção, a rubro-negra e a *splay*, em [Árvores que se equilibram](/disciplinas/estrutura-de-dados-2/arvores-que-se-equilibram).

## A ideia central: um giro muda a forma, e não a ordem
Se o 3 está embaixo do 2, e o 2 embaixo do 1, basta fazer o 2 subir:

```
   1                    2
    \                  / \
     2        →       1   3
      \
       3
```

O percurso em ordem continua 1, 2, 3. A altura caiu de 3 para 2. Isso é um **giro**, e custa o mesmo em qualquer árvore, grande ou pequena: só mudam dois ou três apontadores.

Falta saber **quando** girar.

## A regra: no máximo um de diferença
Em 1962, Adelson-Velsky e Landis propuseram: em **todo** nó, a altura dos dois lados só pode diferir em **um**. As iniciais deram nome à árvore: **AVL**.

O **balanço** de um nó é a altura da direita menos a da esquerda. Pode ser −1, 0 ou 1. Chegou a 2 ou −2, gira.

## Exemplo completo: mil etiquetas em ordem
Cada nó guarda a própria altura, para não ser preciso medir tudo de novo:

```js
const alt = (no) => (no === null ? 0 : no.alt);
const balanco = (no) => alt(no.dir) - alt(no.esq);
const medir = (no) => { no.alt = 1 + Math.max(alt(no.esq), alt(no.dir)); return no; };
let giros = 0;
function subirDireita(no) {
  const novo = no.dir;
  no.dir = novo.esq; novo.esq = no;
  giros++; medir(no); return medir(novo);
}
function subirEsquerda(no) {
  const novo = no.esq;
  no.esq = novo.dir; novo.dir = no;
  giros++; medir(no); return medir(novo);
}
function acertar(no) {
  medir(no);
  if (balanco(no) === 2) {
    if (balanco(no.dir) < 0) no.dir = subirEsquerda(no.dir);
    return subirDireita(no);
  }
  if (balanco(no) === -2) {
    if (balanco(no.esq) > 0) no.esq = subirDireita(no.esq);
    return subirEsquerda(no);
  }
  return no;
}
function inserir(no, n) {
  if (no === null) return { n, esq: null, dir: null, alt: 1 };
  if (n < no.n) no.esq = inserir(no.esq, n);
  else if (n > no.n) no.dir = inserir(no.dir, n);
  return acertar(no);
}
let raiz = null;
for (let n = 1; n <= 1000; n++) raiz = inserir(raiz, n);
console.log({ altura: raiz.alt, raiz: raiz.n, giros });
```
```tela
{ altura: 10, raiz: 512, giros: 990 }
```

Altura 10, e não 1.000. É a menor possível para mil nós. E foram menos giros do que inserções.

Confira também a regra e a ordem, em vez de confiar:

```js
const emOrdem = (no) => (no === null ? [] : [...emOrdem(no.esq), no.n, ...emOrdem(no.dir)]);
const regra = (no) => no === null || (Math.abs(balanco(no)) <= 1 && regra(no.esq) && regra(no.dir));
console.log(regra(raiz), emOrdem(raiz).every((n, i) => n === i + 1));
```
```tela
true true
```

## Em linha e em joelho
Quando o balanço estoura, olhe os três nós do caminho:

| Os três estão | Exemplo | Conserto |
|---|---|---|
| em **linha** | 1, 2, 3 | um giro: o do meio sobe |
| em **joelho** | 1, 3, 2 | dois giros: o de baixo sobe duas vezes |

```js
for (const ordem of [[1, 2, 3], [1, 3, 2], [3, 1, 2]]) {
  giros = 0;
  const a = ordem.reduce(inserir, null);
  console.log(ordem.join(' '), '->', `raiz ${a.n}, giros ${giros}`);
}
```
```tela
1 2 3 -> raiz 2, giros 1
1 3 2 -> raiz 2, giros 2
3 1 2 -> raiz 2, giros 2
```

Os livros dão nome aos quatro casos. A linha pode ser para um lado ou para o outro, e o joelho também:

| Entraram | Balanço do nó e do filho | Nome usual | Aqui |
|---|---|---|---|
| 1, 2, 3 | 2 e 1 | rotação simples **à esquerda** | `subirDireita` |
| 3, 2, 1 | −2 e −1 | rotação simples **à direita** | `subirEsquerda` |
| 1, 3, 2 | 2 e −1 | rotação dupla direita-esquerda | `subirEsquerda` no filho e `subirDireita` no nó |
| 3, 1, 2 | −2 e 1 | rotação dupla esquerda-direita | `subirDireita` no filho e `subirEsquerda` no nó |

Cuidado com dois tropeços de nome. O livro diz para onde o **nó de cima desce**; o nosso código diz que **filho sobe**. E muitos textos medem o balanço ao contrário, esquerda menos direita: lá, todos os sinais trocam.

Na **inserção**, conserta-se o nó desregulado **mais fundo**, o primeiro que se encontra na volta. Isso basta: aquele pedaço volta à altura de antes, e os de cima se acertam. Na **remoção**, o pedaço pode ficar mais baixo, e o conserto às vezes sobe até a raiz.

## E se for deixada quase torta?
A regra deixa uma folga de um. Qual é a pior árvore que ela aceita? A de altura h com **menos** nós: uma raiz, a pior de altura h − 1 de um lado e a pior de h − 2 do outro.

```js
const menosNos = [0, 1];
for (let h = 2; h <= 40; h++) menosNos.push(1 + menosNos[h - 1] + menosNos[h - 2]);
console.log(menosNos.slice(1, 9).join(' '));
console.log(menosNos.findLastIndex((n) => n <= 1000), menosNos.findLastIndex((n) => n <= 1_000_000));
```
```tela
1 2 4 7 12 20 33 54
14 28
```

Com mil nós, a altura nunca passa de 14, contra 10 da perfeita. Com um milhão, 28 contra 20. Essas árvores são chamadas de **árvores de Fibonacci**, porque os números crescem como os da sequência. Mesmo a pior é da ordem de log n: é essa a **promessa** da AVL.

## Arrumar tudo de uma vez
Às vezes não é preciso manter a árvore sempre arrumada: monta-se à noite e só se consulta de dia. O algoritmo **DSW** (de Day, Stout e Warren) faz isso com giros, em dois tempos:

1. **desmancha** a árvore numa fila, girando até ninguém ter filho à esquerda;
2. **dobra** a fila, girando um nó sim, um não, várias vezes. No fim, a altura é a menor possível.

Gasta tempo da ordem de n e não precisa de outra lista. Se há memória sobrando, há um jeito mais simples: percorra em ordem, guarde numa lista e monte a árvore pelo meio.

## Passo a passo: conferir uma árvore equilibrada
1. O percurso em ordem sai crescente?
2. Todo nó respeita a diferença de um?
3. A altura guardada é igual à medida de novo?
4. Insira em ordem, ao contrário e em zigue-zague.
5. Remova até esvaziar, conferindo a cada vez.
6. Em produção, prefira a da biblioteca.

## Para fazer hoje
- [ ] Desenhe 1, 2, 3, 4, 5, 6, 7 entrando numa AVL. Quantos giros você fez?
