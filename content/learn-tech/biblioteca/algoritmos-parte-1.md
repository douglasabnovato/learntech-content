# Algoritmos, de Cormen, Leiserson, Rivest e Stein (parte 1): escolher pela conta, e não pela fama

**O que é.** Uma obra de referência da área, aqui na tradução da 2ª edição americana. Esta página cuida dos fundamentos: medir, ordenar, buscar e guardar. A parte 2 cuida de grafos e programação dinâmica.

**Para quem.** Quem já programa. O próprio prefácio pede alguma experiência com programação e com demonstrações matemáticas.

**O que foi lido para esta página.** O sumário, o prefácio, o começo do capítulo 1, o capítulo 2 inteiro (inserção, análise e intercalação) e as seções 11.1 e 11.2 (tabelas hash). O código está em JavaScript, e os números são nossos.

## A ideia central: quanto cresce quando dobra?
"Quanto tempo leva?" depende da máquina. "Quanto cresce?" depende do algoritmo. Por isso se joga fora o detalhe e se guarda o termo que manda.

Em 5n² + 100n, com n = 10, o segundo pedaço é maior: 1.000 contra 500. Com n = 1.000, o primeiro vale 5.000.000, e o segundo, 100.000. **Para entradas grandes, só o n² importa.**

| Crescimento | Mil itens | Um milhão de itens |
|---|---|---|
| log₂ n | 10 passos | 20 passos |
| n | mil | um milhão |
| n log₂ n | 10 mil | 20 milhões |
| n² | um milhão | um trilhão |

A 100 milhões de passos por segundo, a última linha leva 0,01 segundo com mil itens e **2 horas e 47 minutos** com um milhão.

**Pior caso.** Em geral, mede-se o pior. É uma promessa: nunca vai demorar mais que isso.

## Exemplo completo: ordenar de dois jeitos

### Inserção: como quem arruma cartas na mão
Pegue a próxima carta e deslize para a direita as maiores, até abrir o lugar dela.

```js
function insercao(original) {
  const v = [...original];
  let deslocamentos = 0;
  for (let j = 1; j < v.length; j++) {
    const carta = v[j];
    let i = j - 1;
    while (i >= 0 && v[i] > carta) {
      v[i + 1] = v[i];
      i--;
      deslocamentos++;
    }
    v[i + 1] = carta;
  }
  return { v, deslocamentos };
}
```

Com `[7, 3, 5, 1]`:

| Carta | Fica | Deslocou |
|---|---|---|
| 3 | 3 7 5 1 | 1 |
| 5 | 3 5 7 1 | 1 |
| 1 | 1 3 5 7 | 3 |

Total: **5**. Já ordenada, seria 0. Em ordem inversa, com n itens, é n(n − 1) ÷ 2: para mil itens, **499.500**.

**Como saber que está certo?** Ache uma frase que vale em toda volta: "tudo à esquerda de `j` já está em ordem". Vale no começo, porque um item sozinho está em ordem. Cada volta mantém. No fim, "à esquerda de `j`" é a lista toda. Essa frase se chama **invariante**, e serve para qualquer laço seu.

### Intercalação: dividir, resolver, juntar
Divida ao meio, ordene cada metade do mesmo jeito e junte as duas, escolhendo sempre a menor da frente.

```js
function intercalacao(v) {
  if (v.length <= 1) return [...v];
  const meio = Math.floor(v.length / 2);
  const a = intercalacao(v.slice(0, meio));
  const b = intercalacao(v.slice(meio));
  const junto = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) junto.push(a[i++]);
    else junto.push(b[j++]);
  }
  return [...junto, ...a.slice(i), ...b.slice(j)];
}
```

Dá para dividir mil itens ao meio cerca de 10 vezes, e cada nível custa mil passos: n log₂ n.

### Qual usar?
Suponha 3n² passos para a inserção e 40 · n · log₂ n para a intercalação. Dê vantagem à primeira: ela roda a 1 bilhão de passos por segundo, e a segunda, numa máquina dez vezes mais lenta. Com um milhão de itens:

- inserção, na máquina rápida: 3.000 segundos, ou **50 minutos**;
- intercalação, na máquina lenta: **8 segundos**.

Mas, na mesma máquina, até **85 itens** a inserção faz menos passos. Lista pequena ou quase em ordem: inserção. Lista grande: intercalação. Na prática, use a ordenação da sua linguagem, e agora você sabe o que pedir dela.

## Tabela hash: achar sem procurar
Numa lista, procura-se. Numa tabela hash, uma conta sobre a chave diz **em que gaveta olhar**. Duas chaves podem cair na mesma gaveta: é a **colisão**, e não dá para evitar sempre. A saída mais simples é guardar uma pequena lista em cada gaveta.

Em média, o tempo é constante. No pior caso, com tudo na mesma gaveta, volta a ser uma lista. Em JavaScript, são o `Map` e o `Set`.

```js
function temRepetido(lista) {
  const vistos = new Set();
  let passos = 0;
  for (const x of lista) {
    passos++;
    if (vistos.has(x)) return { achou: true, passos };
    vistos.add(x);
  }
  return { achou: false, passos };
}
```

Para mil itens diferentes: **mil** passos. Comparar todos com todos seriam 499.500. O preço é a memória.

## Passo a passo para escolher
1. Quantos itens hoje? E daqui a um ano?
2. Conte os laços um dentro do outro. Dois sobre a mesma lista: n².
3. É lento **de verdade**? Meça antes de trocar.
4. Procura muitas vezes? Guarde num `Map`.
5. A lista já está em ordem? Use isso.
6. Teste vazio, um item, repetidos, em ordem e ao contrário.

## Exercícios resolvidos
### 1. O dobro
Um programa n² leva 3 segundos com 10 mil itens. E com 20 mil?

<details>
<summary>Resposta do exercício 1</summary>

**12 segundos:** dobrar a entrada quadruplica. Com 100 mil, dez vezes mais, 300 segundos.

</details>

### 2. Busca binária
Numa lista **ordenada**, olhe o meio e jogue fora a metade que não serve.

<details>
<summary>Resposta do exercício 2</summary>

```js
function buscar(ordenada, alvo) {
  let ini = 0;
  let fim = ordenada.length - 1;
  while (ini <= fim) {
    const meio = ini + Math.floor((fim - ini) / 2);
    if (ordenada[meio] === alvo) return meio;
    if (ordenada[meio] < alvo) ini = meio + 1;
    else fim = meio - 1;
  }
  return -1;
}
```

Com um milhão de itens, no máximo **20** olhadas. Se a lista não estiver ordenada, erra calada.

</details>

### 3. E se eu trocar `<=` por `<`?

<details>
<summary>Resposta do exercício 3</summary>

Uma lista de um item nunca é olhada: `buscar([7], 7)` daria −1.

</details>

### 4. Vale a pena ordenar antes?
Você vai procurar uma única vez em mil itens.

<details>
<summary>Resposta do exercício 4</summary>

Não. Procurar custa até mil passos, e ordenar, cerca de 10 mil. Para procurar mil vezes, sim: um milhão contra cerca de 20 mil.

</details>

### 5. As gavetas
Sete gavetas, e a conta é o resto da divisão por 7. Onde ficam 10, 17, 3 e 8?

<details>
<summary>Resposta do exercício 5</summary>

Restos 3, 3, 3 e 1. **Três na mesma gaveta.** A ocupação média é 4 ÷ 7 = 0,57 por gaveta, mas a média esconde a colisão.

</details>

### 6. Dois que somam
Numa lista ordenada, há dois números que somam o alvo?

<details>
<summary>Resposta do exercício 6</summary>

```js
function doisQueSomam(ordenada, alvo) {
  let i = 0;
  let j = ordenada.length - 1;
  while (i < j) {
    const soma = ordenada[i] + ordenada[j];
    if (soma === alvo) return [ordenada[i], ordenada[j]];
    if (soma < alvo) i++;
    else j--;
  }
  return null;
}
```

Em `[1, 4, 6, 9, 13]`, com alvo 15: 1 + 13 = 14 é pouco, 4 + 13 = 17 é muito, 4 + 9 = 13 é pouco, 6 + 9 = **15**. Quatro passos, em vez de até dez pares.

</details>

### 7. O laço disfarçado
`for (const x of a) if (b.includes(x)) …`, com mil itens em cada lista. Quantos passos?

<details>
<summary>Resposta do exercício 7</summary>

Até **um milhão:** o `includes` é um laço escondido. Com `new Set(b)`, cerca de 2 mil.

</details>

### 8. Um invariante
Qual frase vale em toda volta de "achar o maior"?

<details>
<summary>Resposta do exercício 8</summary>

"`maior` é o maior entre os itens já vistos." No fim, todos foram vistos. E ela mostra o cuidado do começo: `maior` precisa ser um item da lista, e não 0.

</details>

### 9. Quase em ordem
Chegam três nomes novos no fim de uma lista de mil já ordenados. Inserção ou intercalação?

<details>
<summary>Resposta do exercício 9</summary>

Inserção. Uma passada confere os mil, e cada novo desloca no máximo cerca de mil: uns 4 mil passos no pior caso, contra cerca de 10 mil da intercalação.

</details>

## Onde encontrar
Cormen, Leiserson, Rivest e Stein, editora Elsevier/Campus. Lemos a tradução da 2ª edição americana, de 2002, 6ª tiragem. A obra original está na [página da MIT Press](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/), hoje na 4ª edição, em inglês.

## Para fazer hoje
- [ ] Achei um laço dentro de outro no meu código e contei os passos.
