# Da regra à árvore: uma calculadora que entende a ordem

Quanto é `2+3*4`? Você responde 14 sem pensar. Lendo da esquerda para a direita, daria 20. A ordem certa não está nas contas: está na **gramática**. Aqui escrevemos uma, erramos de propósito e terminamos com uma calculadora de verdade. O que acontece com a conta **depois** de lida, até o processador, está em [Introdução à Computação, capítulo 2](/disciplinas/introducao-a-computacao/a-mesma-conta-em-quatro-alturas).

**Antes de começar:** por que é preciso pilha ou recursão, do [capítulo 4](/disciplinas/linguagens-formais/o-que-falta-quando-falta-memoria).

## A ideia central: a gramática escolhe a árvore
Uma **gramática** é uma lista de trocas. Começa num nome e troca até só restar texto. Esta parece boa (`n` é um número qualquer):

```text
E → E + E
E → E * E
E → n
```

Ela gera `n+n*n` de **dois** jeitos:

- `(2+3)*4`: a soma embaixo, a multiplicação em cima: 20;
- `2+(3*4)`: o contrário: 14.

Uma gramática que dá duas árvores para o mesmo texto é **ambígua**. O texto é aceito, e o significado fica indefinido. Para `n+n+n+n`, já são cinco árvores.

**Árvore e sequência de trocas** não são a mesma coisa. Com `n+n`, posso trocar primeiro o `E` da esquerda ou o da direita, e a árvore é igual. Por isso se combina uma ordem: a **derivação mais à esquerda** troca sempre o primeiro nome, e a **mais à direita**, o último. Cada árvore tem uma só de cada. Ambígua, então, é a gramática com duas derivações **mais à esquerda** para o mesmo texto.

Ligue cada texto em andamento aos que saem dele com uma troca: é o **grafo da gramática**. Com `S → ( S ) | ε`, do `S` saem `( S )` e o texto vazio; do `( S )` saem `( ( S ) )` e `( )`; e assim por diante. Ele quase sempre é infinito, e por isso ninguém o desenha inteiro. Ler um texto é procurar um caminho nele. Quem parte do primeiro nome é **descendente**; quem parte do texto e volta é **ascendente**.

A [demonstração](/laboratorio/da-regra-a-arvore) desenha as duas árvores de `2+3*4`, lê a conta com três funções, junta `8-3-2` pela esquerda e mostra quatro erros.

## O conserto: um andar para cada força

```text
E → E + T  |  E - T  |  T   soma e subtração juntam termos
T → T * F  |  F       o termo junta fatores
F → n  |  ( E )       o fator é número, ou recomeça entre parênteses
```

Para somar, é preciso ter termos prontos. Logo, a multiplicação acontece antes. Agora há **uma** árvore só para cada texto.

E como o `E` está à esquerda do sinal, as contas do mesmo nível se juntam da esquerda para a direita: `8-3-2` é 3, e não 7.

## Exemplo completo: três funções
Cada andar vira uma função. Mas há um problema: uma função que começa chamando a si mesma nunca para. É a **recursão à esquerda**. A saída é ler o primeiro e repetir enquanto houver sinal. Veja o `while` de `soma` e de `termo`:

```js
const CONTAS = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b };
function pedacos(texto) {
  const lista = [...texto.matchAll(/\d+(\.\d+)?|\S/g)].map((m) => ({ valor: m[0], posicao: m.index }));
  const estranho = lista.find((p) => !/^(\d.*|[-+*/()])$/.test(p.valor));
  if (estranho) throw new Error(`não conheço "${estranho.valor}" na posição ${estranho.posicao}`);
  return lista;
}
function arvore(texto) {
  const p = pedacos(texto);
  let i = 0;
  const e = (...sinais) => sinais.includes(p[i]?.valor);
  const falha = (falta) => {
    throw new Error(p[i] ? `esperava ${falta}, veio "${p[i].valor}" na posição ${p[i].posicao}` : `esperava ${falta}, e o texto acabou`);
  };
  function soma() {                      // soma  → termo { (+|-) termo }
    let a = termo();
    while (e('+', '-')) a = [p[i++].valor, a, termo()];
    return a;
  }
  function termo() {                     // termo → fator { (*|/) fator }
    let a = fator();
    while (e('*', '/')) a = [p[i++].valor, a, fator()];
    return a;
  }
  function fator() {                     // fator → número | ( soma ) | - fator
    if (/^\d/.test(p[i]?.valor)) return Number(p[i++].valor);
    if (e('-')) { i++; return ['-', 0, fator()]; }
    if (!e('(')) falha('um número ou "("');
    i++;
    const a = soma();
    if (!e(')')) falha('")"');
    i++;
    return a;
  }
  const a = soma();
  if (i < p.length) falha('o fim');
  return a;
}
const calcular = (a) => (typeof a === 'number' ? a : CONTAS[a[0]](calcular(a[1]), calcular(a[2])));
console.log(calcular(arvore('2+3*4'))); // 14
```

Como tirar qualquer recursão à esquerda está no [capítulo 8](/disciplinas/linguagens-formais/arrumar-a-gramatica), e como trocar as funções por uma tabela, no [capítulo 9](/disciplinas/linguagens-formais/a-tabela-que-le-o-programa). O `fator` também aceita o sinal de menos na frente, como em `-2*3`. São três etapas, as mesmas de um compilador:

| Etapa | Entra | Sai |
|---|---|---|
| pedaços | `2+3*4` | `2` `+` `3` `*` `4` |
| árvore | os pedaços | `["+", 2, ["*", 3, 4]]` |
| conta | a árvore | 14 |

A primeira é uma máquina finita, dos capítulos 1 e 2. A segunda precisa da recursão. O Python descreve a [mesma divisão](https://docs.python.org/3/reference/lexical_analysis.html).

## Metade do trabalho são os erros

| Texto | Resposta |
|---|---|
| `2+` | esperava um número ou "(", e o texto acabou |
| `2 $ 3` | não conheço "$" na posição 2 |
| `2 3` | esperava o fim, veio "3" na posição 2 |
| `(2+3` | esperava ")", e o texto acabou |

A gramática dá a mensagem quase de graça: em cada ponto, o programa sabe o que podia vir.

**Nunca use `eval`** para isso, como já avisa [Padrões de Projeto em Java](/disciplinas/padroes-de-projeto-em-java/o-roteiro-e-a-visita). Ele executa qualquer programa que a pessoa escrever. A nossa calculadora só conhece números e quatro contas.

## Passo a passo
1. Escreva dez textos com a resposta esperada, e cinco errados.
2. Ordene as operações da mais fraca para a mais forte.
3. Faça uma regra para cada força. A mais fraca fica em cima.
4. Troque a recursão à esquerda por repetição.
5. Escreva uma função por regra.
6. No fim, confira que não sobrou texto.

## Para fazer hoje
Rode a calculadora com `-2*3` e com `2--3`. Escreva antes o que espera. O segundo é erro ou é 5?
