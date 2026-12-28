# Heaps que se juntam: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. A biblioteca Boost, em C++
A `priority_queue` do C++ não tem operação de união. A Boost, um conjunto de bibliotecas para C++, oferece vários heaps, e a documentação diz quais se juntam bem. Entre eles está o **binomial**.

A tabela dela compara o custo de unir um heap de N chaves com um de M:

| Heap | Custo da união |
|---|---|
| num vetor | (N + M) · log(N + M) |
| binomial | log(N + M) |

É a diferença deste capítulo: refazer tudo, ou dar alguns passos.

**Fontes:** Boost.Heap, [Data Structures](https://www.boost.org/doc/libs/release/doc/html/heap/data_structures.html) e [Concepts](https://www.boost.org/doc/libs/release/doc/html/heap/concepts.html)

## 2. Uma biblioteca de OCaml usa o esquerdista
OCaml é uma linguagem em que é comum trabalhar com dados que **não mudam**: inserir devolve um heap novo, e o antigo continua valendo.

O módulo `CCHeap`, da biblioteca `containers`, é um heap esquerdista. O código faz o mesmo que o daqui:
- cada nó guarda um número, que lá se chama *rank*;
- a união desce pela direita;
- o filho com o número maior vai para a esquerda.

Como a união só mexe no caminho da direita, só esses poucos nós são criados de novo. O resto é aproveitado pelos dois heaps, o antigo e o novo. Essa explicação é nossa, a partir do código.

**Fontes:** [CCHeap.mli](https://github.com/c-cube/ocaml-containers/blob/main/src/core/CCHeap.mli) e [CCHeap.ml](https://github.com/c-cube/ocaml-containers/blob/main/src/core/CCHeap.ml)

## 3. O PostgreSQL e a busca do mais perto
Um programa pede ao banco de dados os pontos mais perto de um lugar. Às vezes, o índice só sabe uma distância **aproximada**. O PostgreSQL calcula a certa, guarda o resultado numa fila e devolve cada um na hora certa.

Essa fila é um *pairing heap*, um parente do binomial. Ele também é feito de uniões:
- **unir:** a raiz que perde a comparação vira filha da outra;
- **inserir:** unir a raiz com o nó novo;
- **remover o primeiro:** tirar a raiz e unir os filhos dela, de dois em dois, até sobrar um heap.

A diferença é que ele não controla o tamanho das árvores. Fica mais simples, e uma remoção pode demorar mais que a outra, mas a média é boa.

**Fontes:** o código do PostgreSQL, [pairingheap.c](https://github.com/postgres/postgres/blob/master/src/backend/lib/pairingheap.c) e [nodeIndexscan.c](https://github.com/postgres/postgres/blob/master/src/backend/executor/nodeIndexscan.c)
