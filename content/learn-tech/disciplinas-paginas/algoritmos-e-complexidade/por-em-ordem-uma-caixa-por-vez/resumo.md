# Pôr em ordem, uma caixa por vez

Chegaram seis caixas, cada uma com os dias que faltam para vencer. Dalva quer a que vence primeiro na frente. Três voluntários, três jeitos: um troca vizinhas, outro procura sempre a menor, e o terceiro encaixa cada caixa no lugar.

**Para quem é.** Quem quer entender o que uma ordenação faz antes de chamar `sort`. **Para ir mais fundo:** os mesmos métodos em C++, com números de listas sorteadas, em [Introdução à ordenação](/disciplinas/estrutura-de-dados-1/introducao-a-ordenacao).

## A ideia central: uma parte pronta que cresce
Os três jeitos têm a mesma forma: há uma parte **já em ordem**, e cada volta aumenta essa parte em uma caixa. O que muda é onde está o trabalho:

- **bolha:** compara vizinhas e troca; a maior vai parar no fim;
- **seleção:** procura a menor do que falta e põe na frente;
- **inserção:** pega a próxima e abre espaço entre as que já estão em ordem.

## Exemplo completo: os três, contando
Contamos duas coisas: **comparações** e **gravações** na lista. Uma troca são duas gravações.

```js
function bolha(l, antes, c) {
  for (let fim = l.length - 1, trocou = true; trocou && fim > 0; fim--) {
    trocou = false;
    for (let i = 0; i < fim; i++) {
      c.comparou++;
      if (antes(l[i + 1], l[i])) { [l[i], l[i + 1]] = [l[i + 1], l[i]]; c.gravou += 2; trocou = true; }
    }
  }
}
function selecao(l, antes, c) {
  for (let i = 0; i < l.length - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < l.length; j++) { c.comparou++; if (antes(l[j], l[menor])) menor = j; }
    if (menor !== i) { [l[i], l[menor]] = [l[menor], l[i]]; c.gravou += 2; }
  }
}
function insercao(l, antes, c) {
  for (let i = 1; i < l.length; i++) {
    const caixa = l[i];
    let j = i;
    while (j > 0) {
      c.comparou++;
      if (!antes(caixa, l[j - 1])) break;
      l[j] = l[j - 1]; c.gravou++; j--;
    }
    if (j !== i) { l[j] = caixa; c.gravou++; }
  }
}
const metodos = { bolha, selecao, insercao };
function medir(entrada) {
  for (const [nome, metodo] of Object.entries(metodos)) {
    const lista = [...entrada], c = { comparou: 0, gravou: 0 };
    metodo(lista, (a, b) => a < b, c);
    const certo = lista.every((x, i) => i === 0 || lista[i - 1] <= x);
    console.log(nome, c.comparou, c.gravou, certo ? 'em ordem' : 'ERRADO');
  }
}
medir([40, 12, 33, 5, 27, 18]);
```
```tela
bolha 14 20 em ordem
selecao 15 8 em ordem
insercao 13 15 em ordem
```

Agora, 200 caixas em três situações: já em ordem, ao contrário e em ordem com a última fora do lugar.

```js
const emOrdem = Array.from({ length: 200 }, (_, i) => i + 1);
console.log('já em ordem'); medir(emOrdem);
console.log('ao contrário'); medir([...emOrdem].reverse());
console.log('só a última fora'); medir([...emOrdem.slice(1), 1]);
```
```tela
já em ordem
bolha 199 0 em ordem
selecao 19900 0 em ordem
insercao 199 0 em ordem
ao contrário
bolha 19900 39800 em ordem
selecao 19900 200 em ordem
insercao 19900 20099 em ordem
só a última fora
bolha 19900 398 em ordem
selecao 19900 398 em ordem
insercao 397 200 em ordem
```

O que os números contam:

- A **seleção** compara sempre 19.900 vezes, n(n − 1)/2, chegue a lista como chegar. Em troca, grava pouco.
- A **inserção** é a melhor quando falta pouco: 397 comparações com uma caixa fora do lugar.
- A **bolha** percebe a lista pronta numa passada só. Mas uma caixa pequena no fim anda **uma casa por passada**, e ela se perde: mesmo com uma só fora do lugar, compara 19.900 vezes.

Os números contam só as comparações entre caixas. No pior caso, os três são da ordem de n². O melhor da bolha e o da inserção é n. O da seleção é n² também.

## Quem empata, em que ordem fica?
Duas caixas vencem no mesmo dia. A que chegou primeiro deveria sair primeiro. Um método é **estável** quando mantém a ordem de chegada entre iguais.

```js
const caixas = [{ dia: 20, de: 'Ana' }, { dia: 20, de: 'Beto' }, { dia: 7, de: 'Cida' }];
for (const [nome, metodo] of Object.entries(metodos)) {
  const lista = [...caixas];
  metodo(lista, (a, b) => a.dia < b.dia, { comparou: 0, gravou: 0 });
  console.log(nome, lista.map((c) => c.de).join(', '));
}
```
```tela
bolha Cida, Ana, Beto
selecao Cida, Beto, Ana
insercao Cida, Ana, Beto
```

A seleção levou a Cida para a frente **trocando de lugar com a Ana**, que pulou por cima do Beto. A troca de longe é o que tira a estabilidade.

Estabilidade serve para ordenar por dois campos: primeiro por quem doou, depois por dia. Com um método estável, dentro de cada dia, os nomes continuam em ordem.

## Passo a passo: pôr em ordem de verdade
1. Diga por qual campo, e em que sentido.
2. Diga o que fazer no empate.
3. A lista original pode mudar? Se não, copie antes.
4. Use a ordenação da linguagem, com a comparação escrita.
5. Teste: vazia, um item, iguais, em ordem, ao contrário.
6. Confira duas coisas: está em ordem **e** tem os mesmos itens de antes.

## Para fazer hoje
- [ ] Ponha sete cartas em ordem na mesa. Qual dos três jeitos você usou sem pensar?
