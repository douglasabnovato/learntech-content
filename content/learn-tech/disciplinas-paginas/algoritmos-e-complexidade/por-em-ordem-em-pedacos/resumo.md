# Pôr em ordem, em pedaços

Duas mil caixas para pôr em ordem de vencimento. Do jeito do capítulo anterior, são dois milhões de comparações. Dalva divide: "Cada equipe ordena um monte, e depois a gente junta." Juntar dois montes que já estão em ordem é rápido: só se olham as caixas da frente.

**Para quem é.** Quem entendeu a [recursão](/disciplinas/algoritmos-e-complexidade/caixa-dentro-de-caixa) e a [ordenação simples](/disciplinas/algoritmos-e-complexidade/por-em-ordem-uma-caixa-por-vez). **Para ir mais fundo:** a escolha do pivô e o método que o Python usa, em [Quicksort e Timsort](/disciplinas/estrutura-de-dados-2/quicksort-e-timsort); e a intercalação em listas ligadas, em [Listas: partir e ordenar](/disciplinas/laboratorio-de-programacao-2/listas-partir-e-ordenar).

## A ideia central: dividir para conquistar
Comparar todas com todas custa n². Dois montes de metade custam, juntos, a **metade** disso. Se cada monte também for dividido, e assim por diante, sobra pouco. Dois métodos usam a ideia, com o trabalho em lugares opostos:

| \ | Dividir | Juntar |
|---|---|---|
| **intercalação** (*merge sort*) | fácil: no meio | trabalhoso: comparar as frentes |
| **quicksort** | trabalhoso: separar menores e maiores | nada a fazer |

## Exemplo completo: juntar dois montes
```js
let comparou = 0;
function juntar(a, b, antes) {
  const saida = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    comparou++;
    if (antes(b[j], a[i])) saida.push(b[j++]);
    else saida.push(a[i++]);
  }
  return [...saida, ...a.slice(i), ...b.slice(j)];
}
console.log(juntar([5, 12, 40], [18, 27, 33], (x, y) => x < y), comparou);
```
```tela
[ 5, 12, 18, 27, 33, 40 ] 5
```

Repare na pergunta: a da direita só passa à frente se for **menor**. No empate, sai a da esquerda, que chegou antes. É isso que faz o método ser estável. Se a pergunta fosse "a da esquerda é menor?", no empate sairia a da direita, e a ordem de chegada se perderia.

Com `juntar` pronta, o resto são três linhas:

```js
function intercalacao(lista, antes) {
  if (lista.length < 2) return lista;
  const meio = Math.floor(lista.length / 2);
  return juntar(intercalacao(lista.slice(0, meio), antes), intercalacao(lista.slice(meio), antes), antes);
}
console.log(intercalacao([40, 12, 33, 5, 27, 18], (x, y) => x < y));
```
```tela
[ 5, 12, 18, 27, 33, 40 ]
```

O preço é a memória: ela monta listas novas, com até n itens a mais.

## Separar em volta de uma caixa
O **quicksort**, criado por C. A. R. Hoare, escolhe uma caixa, o **pivô**, e separa: menores para um lado, maiores para o outro. O pivô já fica no lugar definitivo.

```js
function rapido(lista, antes, escolher) {
  function ordenar(ini, fim) {
    while (ini < fim) {
      const p = escolher(ini, fim);
      [lista[p], lista[fim]] = [lista[fim], lista[p]];
      let fronteira = ini;
      for (let i = ini; i < fim; i++) {
        comparou++;
        if (antes(lista[i], lista[fim])) { [lista[i], lista[fronteira]] = [lista[fronteira], lista[i]]; fronteira++; }
      }
      [lista[fronteira], lista[fim]] = [lista[fim], lista[fronteira]];
      if (fronteira - ini < fim - fronteira) { ordenar(ini, fronteira - 1); ini = fronteira + 1; }
      else { ordenar(fronteira + 1, fim); fim = fronteira - 1; }
    }
  }
  ordenar(0, lista.length - 1);
  return lista;
}
```

Tudo acontece na própria lista. A chamada fica com o lado menor, e o laço, com o maior: assim, a pilha não estoura.

## Saltos longos: o Shell
Na inserção, uma caixa pequena no fim anda uma casa por vez. O método de Donald Shell faz a inserção **com saltos**: compara cada caixa com a que está, por exemplo, 40 casas antes. Depois diminui o salto, até 1. A última volta é a inserção comum, numa lista quase pronta.

```js
function shell(lista, antes) {
  let salto = 1;
  while (salto < lista.length / 3) salto = 3 * salto + 1;
  for (; salto >= 1; salto = Math.floor(salto / 3)) {
    for (let i = salto; i < lista.length; i++) {
      const caixa = lista[i];
      let j = i;
      while (j >= salto && (comparou++, antes(caixa, lista[j - salto]))) { lista[j] = lista[j - salto]; j -= salto; }
      lista[j] = caixa;
    }
  }
  return lista;
}
```

## Os quatro, lado a lado
Mil caixas, em três situações. O embaralhamento usa uma conta fixa, para o resultado se repetir:

```js
const mil = Array.from({ length: 1000 }, (_, i) => i);
function embaralhar(lista) {
  let x = 2024;
  for (let i = lista.length - 1; i > 0; i--) {
    x = (x * 48271) % 2147483647;
    const j = x % (i + 1);
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}
const casos = { 'em ordem': [...mil], 'ao contrário': [...mil].reverse(), embaralhada: embaralhar([...mil]) };
const menor = (a, b) => a < b;
const jeitos = {
  intercalação: (l) => intercalacao(l, menor),
  'quicksort, pivô no começo': (l) => rapido(l, menor, (ini) => ini),
  'quicksort, pivô no meio': (l) => rapido(l, menor, (ini, fim) => Math.floor((ini + fim) / 2)),
  shell: (l) => shell(l, menor),
};
for (const [nome, jeito] of Object.entries(jeitos)) {
  const contas = Object.values(casos).map((l) => {
    comparou = 0;
    const pronta = jeito([...l]);
    return pronta.every((v, i) => v === i) ? comparou : 'ERRADO';
  });
  console.log(`${nome}: ${contas.join(' | ')}`);
}
```
```tela
intercalação: 4932 | 5044 | 8722
quicksort, pivô no começo: 499500 | 499500 | 11561
quicksort, pivô no meio: 7987 | 8406 | 11730
shell: 5457 | 8550 | 13180
```

As colunas são: em ordem, ao contrário, embaralhada. **Com o pivô no começo, a lista em ordem é a pior possível**: 499.500, o mesmo que comparar todas com todas. Muita gente repete que "o quicksort vai mal com listas quase em ordem". Vai mal **com esse pivô**. Com o do meio, essa lista vira a melhor. Mas, para qualquer regra fixa de escolha, existe uma lista que dá n².

## Dá para fazer melhor que n log n?
**Só comparando**, não. Mil caixas podem estar em 1.000! ordens diferentes, e cada comparação, no máximo, corta as possibilidades pela metade. São precisas, no pior caso, ao menos log₂(1.000!) comparações, cerca de 8.530.

Mas nem sempre é preciso comparar. Se o vencimento é um mês de 1 a 12, faça 12 montes e ponha cada caixa no seu. Uma passada, sem comparação. É a ordenação por **contagem**, e gasta n + 12.

## Passo a passo: escolher
1. Dá para usar a da linguagem? Use.
2. O empate importa? Ela precisa ser estável.
3. Os dados já vêm em trechos prontos? Junte, em vez de ordenar.
4. A chave tem poucos valores? Conte.
5. Falta memória, e a ordem dos iguais não importa? Quicksort, com bom pivô.
6. Alguém de fora escolhe os dados? Evite o que tem pior caso n².

## Para fazer hoje
- [ ] Divida um baralho em dois montes, ordene cada um e junte olhando só as cartas de cima.
