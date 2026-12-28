# Comprimir e indexar

## A ideia do capítulo em quatro linhas
- **Comprimir** é escrever a mesma coisa com menos bits. Isso só funciona se houver algo repetido ou previsível.
- Há três formas de aproveitar a repetição: contar letras iguais seguidas, dar códigos curtos às letras comuns e apontar para o que já passou.
- **Indexar** é o contrário: gastar mais espaço para achar mais rápido.
- Um **índice invertido** guarda, para cada palavra, a lista dos documentos em que ela aparece.

## Com perda e sem perda
- **Sem perda:** o texto volta igual, letra por letra. É o que serve para textos e programas.
- **Com perda:** volta algo parecido, sem o que quase ninguém percebe. Serve para fotos, som e vídeo.

Este capítulo só trata da compressão sem perda.

## Contar repetições
Em inglês, *run-length encoding*, ou RLE. Uma sequência de letras iguais vira o número e a letra: `AAAABBBCCD` vira `4A3BCCD`.

Com duas letras ou menos, não vale a pena: `2C` tem o mesmo tamanho de `CC`, e `1D` é maior que `D`.

Esta forma de escrever tem um limite: **o texto não pode ter algarismos**. Eles se confundiriam com as contagens. Formatos de verdade marcam as contagens de outro jeito.

## Huffman
### A ideia
Sem comprimir, cada letra daqui ocupa 8 bits. O Huffman dá **menos bits às letras comuns** e mais às raras.

Para a leitura não ter dúvida, nenhum código pode ser o começo de outro. Se `0` é o A e `01` é o Q, não dá para saber como ler `01`. Uma árvore resolve isso: as letras ficam só nas folhas, e o código é o caminho até elas. Esquerda é 0, e direita é 1.

### Como montar
1. Conte as letras. Cada uma é uma árvore de um nó só, com a contagem dela.
2. Tire as duas árvores de menor soma e junte as duas numa só.
3. Repita até sobrar uma.

Uma fila de prioridade entrega sempre a menor. Com `n` letras no texto e `k` letras diferentes, o custo é O(n + k log k).

Para `ARARAQUARA`:

| Letra | A | R | Q | U |
|---|---|---|---|---|
| Vezes | 5 | 3 | 1 | 1 |
| Código | 0 | 11 | 100 | 101 |

São 5·1 + 3·2 + 1·3 + 1·3 = 17 bits, e não 80. Quando há empate, a árvore pode mudar, mas o total é o mesmo.

### Os cuidados
- **A tabela vai junto.** Sem ela, ninguém lê os bits. Num texto curto, ela pode ocupar mais do que se economizou.
- **Uma letra só.** O texto `AAAA` tem uma árvore de um nó, e o caminho seria vazio. O código daqui usa `0`.
- **O fim.** Um arquivo guarda bytes inteiros, e os bits podem acabar no meio de um. É preciso guardar também quantas letras existem, ou uma marca de fim.

## Huffman por palavras

### A ideia
Num texto em português, as repetições estão nas **palavras**, e não só nas letras. Dá para usar o Huffman com cada palavra no papel de uma letra.

Muda também o código. No lugar de bits, cada código é feito de **bytes inteiros**. A árvore deixa de ter 2 filhos por nó e pode ter até 256. Ler um byte por vez é mais simples e mais rápido que separar bits.

### Cortar o texto
O texto vira uma lista de palavras e de separadores. Entre duas palavras quase sempre há um espaço só. Então ele **não é guardado**: quem descomprime põe um espaço entre duas palavras seguidas. Os outros separadores, como a vírgula com espaço, entram na lista.

`o rato viu o gato, e o gato viu o rato` tem 38 letras e vira 12 partes:

```
o | rato | viu | o | gato | ", " | e | o | gato | viu | o | rato
```

São 6 partes diferentes. Com até 256 filhos por nó, cada uma tem um código de 1 byte. O texto ocupa **12 bytes**, e não 38. Falta somar a lista de palavras.

### A primeira junção é menor
Para ver a árvore, use até 4 filhos por nó. Com 6 partes, juntar 4 deixaria 3 para a raiz, que ficaria com um lugar vazio. Um código curto seria desperdiçado.

Por isso, só a **primeira** junção pode ser menor. Com `n` partes e até `f` filhos, ela junta `2 + (n − 2) % (f − 1)`. Aqui, são 2 + 4 % 3 = 3:

| Parte | Vezes | Código |
|---|---|---|
| rato | 2 | 0 |
| viu | 2 | 1 |
| o | 4 | 2 |
| `, ` | 1 | 3 0 |
| e | 1 | 3 1 |
| gato | 2 | 3 2 |

Dá 8·1 + 4·2 = 16 bytes.

### Procurar sem descomprimir
Para achar "gato", basta procurar o código dele nos bytes. Mas há um perigo: o byte `2`, sozinho, é o código de "o" e também o fim do código de "gato". Procurar "o" acharia os dois.

A saída usa até **128** filhos por nó. Assim, sobra um bit em cada byte, e ele **marca o primeiro byte** de cada código. O "o" passa a ser `130`, e "gato", `131 2`. Agora os dois não se confundem, e qualquer busca do [capítulo 9](/disciplinas/estrutura-de-dados-2/achar-um-texto) serve.

O preço é pequeno. Nos dez resumos desta disciplina, antes de esta parte ser escrita, que somavam 58 mil bytes:

| Filhos por nó | Texto comprimido | Lista de palavras |
|---|---|---|
| até 256 | 29% | 21% |
| até 128, com a marca | 32% | 21% |

A lista pesa num texto pequeno. Num texto grande, as palavras se repetem, e ela quase some na conta. Os autores do método chegaram a cerca de 30% em textos grandes em inglês.

> **Fonte:** Edleno de Moura, Gonzalo Navarro, Nivio Ziviani e Ricardo Baeza-Yates, [Fast and Flexible Word Searching on Compressed Text](https://users.dcc.uchile.cl/~gnavarro/ps/tois00.pdf). O código, o exemplo e as medidas da tabela são nossos.

## Huffman adaptativo

### A ideia
O Huffman comum lê o texto duas vezes, uma para contar e outra para comprimir. E manda a tabela junto.

O **adaptativo** lê uma vez só. Quem comprime e quem descomprime começam com a mesma árvore. A cada letra:
1. use a árvore de **agora** para escrever ou ler a letra;
2. some um à contagem dela e acerte a árvore.

Os dois fazem as mesmas contas, na mesma ordem. Por isso, têm sempre a mesma árvore, e a tabela não precisa ir.

### Um exemplo
O alfabeto é A, B, C e D, e cada letra começa valendo 1. O texto é `DADADDDD`:

| Letra | Código usado | Códigos depois dela: A, B, C, D |
|---|---|---|
| começo | | 00, 01, 10, 11 |
| D | 11 | 11, 01, 10, 00 |
| A | 11 | 01, 11, 10, 00 |
| D | 00 | 01, 001, 000, 1 |
| A | 01 | 00, 011, 010, 1 |
| D | 1 | 00, 011, 010, 1 |
| D | 1 | 00, 011, 010, 1 |
| D | 1 | 10, 111, 110, 0 |
| D | 0 | 10, 111, 110, 0 |

São 12 bits. Com 2 bits por letra, seriam 16. Repare que `11` foi o D e, logo depois, o A: um código só vale naquele momento.

### Acertar a árvore sem refazer tudo
Montar outra árvore a cada letra funcionaria, mas sairia caro. Há um jeito que mexe só num caminho.

Ponha os nós em fila, da raiz até o mais leve, com os irmãos lado a lado. Numa árvore de Huffman, dá para fazer isso sem que o peso **aumente** ao longo da fila. Para somar um a uma letra:
1. ache o **primeiro** da fila com o mesmo peso do nó;
2. se não é ele mesmo, os dois trocam de lugar, cada um com tudo o que tem embaixo;
3. some um, suba para o pai e repita, até a raiz.

Sem a troca, o nó ficaria mais pesado que um vizinho da frente, e a fila sairia de ordem.

### Os cuidados
- **Letra nova.** Aqui, o alfabeto é combinado antes. Outras versões começam vazias e têm um código especial, que avisa: "vem aí uma letra nova".
- **Um erro estraga o resto.** Se um bit chega errado, as contagens dos dois lados ficam diferentes, e dali em diante nada mais confere.
- **Ler do meio não dá.** Para ler o fim, é preciso passar por tudo. No Huffman por palavras com a marca, dá para começar em qualquer código.

> **Fonte:** [Wikipedia, Adaptive Huffman coding](https://en.wikipedia.org/wiki/Adaptive_Huffman_coding), sobre os métodos FGK e de Vitter. Começar com todas as letras valendo 1 é uma simplificação nossa.

## LZ77
O nome vem de Lempel e Ziv, e do ano, 1977.

### A ideia
Muitos trechos já apareceram antes. No lugar de escrever de novo, aponte: **volte tantas casas, copie tantas letras e escreva mais uma**.

`TARTARUGA` vira:

| Trio | O que escreve |
|---|---|
| (0, 0, T) (0, 0, A) (0, 0, R) | `TAR` |
| (3, 3, U) | `TARU` |
| (0, 0, G) (0, 0, A) | `GA` |

A busca olha só uma **janela**: as últimas letras lidas. Uma janela maior acha mais repetições, mas demora mais e pede números maiores.

### A cópia que passa do fim
`BANANADA` usa o trio (2, 3, D): volte 2 e copie 3. Só há 2 letras ali, mas copiando **uma por vez** a terceira já foi escrita. Por isso, `AAAAAAAB` cabe em dois trios.

### O cuidado
Quem descomprime lê números de um arquivo. Se um deles manda voltar para antes do começo, o arquivo está errado. Confira antes de copiar.

## Comparando
Textos de 10 mil letras, em milhares de bits:

| Texto | Sem comprimir | Repetições | Huffman | LZ77 |
|---|---|---|---|---|
| 8 letras, sorteadas por igual | 80 | 79 | 30 | 62 |
| 8 letras, e uma aparece 70% das vezes | 80 | 53 | 19 | 35 |
| a mesma frase, repetida até o fim | 80 | 80 | 30 | 1 |
| de 20 a 79 letras iguais seguidas | 80 | 4 | 30 | 4 |

O Huffman está sem a tabela. No LZ77, cada trio foi contado com 28 bits: 12 para voltar, 8 para copiar e 8 para a letra.

**Nenhuma ganha sempre.** O Huffman aproveita as letras comuns, mas não vê que a frase se repete. O LZ77 vê. O formato do `gzip` usa os dois juntos, como mostram os [usos práticos](#usos-praticos-e-fontes).

## Índice invertido
### A ideia
Um livro lista as palavras de cada página. O índice no fim do livro faz o **inverso**: para cada palavra, lista as páginas.

Com três documentos:
1. o gato viu o rato
2. o rato viu o queijo
3. o gato comeu o queijo

| Palavra | Documentos |
|---|---|
| comeu | 3 |
| gato | 1, 3 |
| o | 1, 2, 3 |
| queijo | 2, 3 |
| rato | 1, 2 |
| viu | 1, 2 |

As palavras são o **vocabulário**, e as listas são as **ocorrências**. O vocabulário pode ficar numa tabela hash, numa árvore ou numa árvore B.

### As buscas
- **Uma palavra:** leia a lista dela.
- **gato E queijo:** o que está nas duas listas. Como elas estão em ordem, basta andar nas duas ao mesmo tempo: quem tem o menor número avança.
- **gato OU queijo:** o que está em pelo menos uma.
- **Uma frase exata:** o índice guarda também as **posições**. Para "rato viu", o `viu` tem de estar logo depois do `rato`.

### O preço
O índice ocupa espaço, e cada documento novo muda várias listas. Também é preciso decidir o que é uma palavra: aqui, `Gato` e `gato` são a mesma, mas `gato` e `gatos` são duas. Palavras muito comuns, como `o`, têm listas enormes.

A [demonstração](/laboratorio/comprimir-e-indexar) mostra as repetições, o Huffman por letras, o LZ77 e o índice, passo a passo.

## Para conferir se entendeu
1. Por que nenhum código de Huffman pode ser o começo de outro?
2. Por que o LZ77 pode copiar 7 letras se só há uma para trás?
3. O que falta ao índice que só guarda os documentos, e não as posições?

<details>
<summary>Respostas</summary>

1. Porque os bits vêm colados. A leitura não saberia onde uma letra acaba.
2. Porque copia uma por vez. Cada letra escrita já serve para a próxima.
3. Ele não sabe responder a uma frase exata. As palavras podem estar no documento, mas longe uma da outra.

</details>
