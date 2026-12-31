# Infinitos de tamanhos diferentes

Há infinitos programas. Há infinitas perguntas de sim ou não. Dá para fazer um programa para cada pergunta? Não: **faltam programas**. Este capítulo mostra isso com uma tabela e um truque que cabe numa linha.

**Antes de começar:** conjuntos, em [Matemática e Lógica, capítulo 1](/disciplinas/matematica-e-logica/quem-esta-em-cada-lista), e função bijetora, no [capítulo 4 de lá](/disciplinas/matematica-e-logica/uma-entrada-uma-saida).

## A ideia central: contar é pôr em fila
Duas coleções têm o mesmo tamanho quando dá para formar pares, um de cada, sem sobrar ninguém. Vale para dedos e copos, e vale para o infinito.

Um conjunto é **enumerável** quando cabe numa fila: primeiro, segundo, terceiro... Todo elemento precisa ter um lugar, mesmo que longe.

**Os inteiros cabem?** Se a fila for 0, 1, 2, 3..., os negativos nunca chegam. Intercale: 0, 1, −1, 2, −2... Agora todos têm lugar.

**Os pares de naturais cabem?** Por linha, a primeira nunca acaba. Ande pelas diagonais, em que a soma é fixa: (0,0); (1,0), (0,1); (2,0), (1,1), (0,2)... Nesta fila, que começa no lugar 0:

- `lugarDoPar(2, 1)` dá 7;
- `parNoLugar(8)` dá `[1, 2]`.

**Os textos cabem?** Um texto se define assim: o texto vazio é um texto; um texto seguido de uma letra é um texto; nada mais é. É uma **definição recursiva**, e ela já traz a prova por indução, de [Matemática e Lógica, capítulo 7](/disciplinas/matematica-e-logica/por-que-e-sempre-assim). Para a fila, vá por tamanho e, no mesmo tamanho, por ordem alfabética. Com as letras `a` e `b`: vazio, a, b, aa, ab, ba, bb, aaa...

- `lugarDoTexto('ba', 'ab')` dá 5.

Estas são as contas das duas filas, na ida e na volta:

```js
const lugarDoPar = (x, y) => ((x + y) * (x + y + 1)) / 2 + y;
function parNoLugar(n) {
  let soma = 0;
  while (((soma + 1) * (soma + 2)) / 2 <= n) soma++;
  const y = n - (soma * (soma + 1)) / 2;
  return [soma - y, y];
}
function lugarDoTexto(texto, letras) {
  let n = 0;
  for (const c of texto) n = n * letras.length + letras.indexOf(c) + 1;
  return n;
}
function textoNoLugar(n, letras) {
  let texto = '';
  for (; n > 0; n = Math.floor(n / letras.length)) texto = letras[--n % letras.length] + texto;
  return texto;
}
console.log(parNoLugar(8), textoNoLugar(5, 'ab')); // [ 1, 2 ] ba
```

Um programa é um texto. Logo, **os programas cabem numa fila**.

## Exemplo completo: o que não cabe
Uma linguagem é um conjunto de textos. Para descrevê-la, responda sim (1) ou não (0) para cada texto da fila: uma sequência sem fim de `0` e `1`.

Suponha que alguém pôs **todas** as sequências numa fila. O começo dela:

| Fila \ texto | texto 1 | texto 2 | texto 3 | texto 4 |
|---|---|---|---|---|
| 1ª | **0** | 1 | 0 | 1 |
| 2ª | 1 | **1** | 1 | 1 |
| 3ª | 0 | 0 | **0** | 0 |
| 4ª | 0 | 0 | 1 | **1** |

Leia a diagonal, 0101, e troque tudo: **1010**. A sequência nova difere da 1ª no lugar 1, da 2ª no lugar 2, e assim por diante. Ela **não está na fila**. E a fila tinha todas. Contradição.

É a **diagonalização**. O mesmo truque mostra que os números reais, ℝ, não cabem numa fila, nem os subconjuntos dos naturais, P(ℕ): uma sequência de `0` e `1` diz quais naturais estão dentro. As linguagens não são enumeráveis, e os programas são. Logo, há linguagens que nenhum programa reconhece. O [capítulo 6](/disciplinas/linguagens-formais/o-mapa-do-que-da-e-do-que-nao-da) mostra uma pergunta concreta sem programa: a da parada. Repare que o `teimoso` de lá é a mesma troca: ele faz o contrário do que está na diagonal.

A [demonstração](/laboratorio/infinitos-de-tamanhos-diferentes) intercala os inteiros, anda pelas diagonais dos pares, troca a diagonal de uma fila e acrescenta as setas que faltam.

## Relações: pares com significado
O **produto cartesiano** de dois conjuntos são todos os pares, um de cada, como os pontos de um [gráfico](/disciplinas/matematica-e-logica/ler-um-grafico). Uma **relação** é uma escolha de alguns desses pares: "depende de", "mora com", "é menor que". Desenhe uma seta por par, e você tem um **grafo dirigido**. A tabela de passos de um autômato é uma relação.

Quatro perguntas sobre uma relação num conjunto só:

| Propriedade | Em palavras | "tem a mesma idade" | "depende de" |
|---|---|---|---|
| **reflexiva** | cada um com si mesmo | sim | não |
| **simétrica** | se vai, volta | sim | não |
| **antissimétrica** | se vai e volta, é o mesmo | não | sim, se não há círculo |
| **transitiva** | se a liga em b, e b em c, então a liga em c | sim | só se contar as indiretas |

**Contar as indiretas** é o **fecho transitivo**: acrescente os pares que faltam. Se a depende de b, b de c, e c de d, as 3 setas viram **6**. Some "cada um com si mesmo", e é o fecho **reflexivo e transitivo**: aqui, **10** pares. É o ⇒\* das gramáticas: "chega a este texto com zero ou mais trocas".

Reflexiva, antissimétrica e transitiva ao mesmo tempo: é uma **ordem**. O "menor ou igual" dos números é uma, e "está contido em", dos conjuntos, também. Nesta, há pares que não se comparam: por isso ela é uma ordem **parcial**.

## Equivalência: separar em grupos
Reflexiva, simétrica e transitiva ao mesmo tempo: é uma relação de **equivalência**. Ela reparte o conjunto em grupos, sem sobra e sem ninguém em dois.

Isso explica a redução de estados do [capítulo 3](/disciplinas/linguagens-formais/conferir-a-maquina-antes-de-ligar). Diga que dois textos são equivalentes se, **seja qual for** o final que se acrescente, os dois são aceitos ou os dois são recusados. Os grupos são os estados da menor máquina:

| Linguagem | Grupos |
|---|---|
| quantidade par de zeros | 2 |
| termina em `110` | 4 |
| parênteses fechados certo | não acaba: `(`, `((`, `(((` são todos diferentes |

Número finito de grupos, máquina finita. Infinitos grupos, nenhuma. É outro jeito de provar o que o [capítulo 4](/disciplinas/linguagens-formais/o-que-falta-quando-falta-memoria) provou, e este serve **nos dois sentidos**.

## Passo a passo: posso agrupar por isto?
1. Escreva a regra: "a e b são o mesmo se...".
2. Cada um é igual a si mesmo? Cuidado com campo vazio.
3. Trocar a ordem muda a resposta?
4. Procure três: a com b, b com c, e a **sem** c.
5. Achou? Não é equivalência. Escolha um representante, ou outra regra.

## Para fazer hoje
Ache no seu sistema um lugar que junta registros "iguais". Escreva a regra e procure três que a quebrem.
