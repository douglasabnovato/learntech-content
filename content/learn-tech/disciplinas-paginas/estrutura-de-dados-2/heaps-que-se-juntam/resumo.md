# Heaps que se juntam

**Antes de começar:** o que é um heap, e como ele fica num vetor, está no [capítulo 9 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/heaps). Aqui, o **menor** fica sempre na raiz.

## A ideia do capítulo em quatro linhas
- Juntar dois heaps guardados em vetores obriga a refazer quase tudo.
- O heap **esquerdista** é uma árvore que pende para a esquerda. A união desce só pela direita, que é curta.
- O heap **binomial** é um conjunto de árvores com 1, 2, 4, 8… nós. A união é uma soma em binário.
- Nos dois, inserir e remover são casos da união.

## O problema

Duas filas de atendimento viram uma. Cada uma é um heap, com quem deve ser atendido primeiro na raiz. Como juntar as duas?

Num vetor, a forma da árvore depende da posição de cada chave. Com 10 mil chaves em cada heap, é preciso copiar as chaves de um e arrumar o heap de novo, com milhares de comparações. Os heaps deste capítulo usam ponteiros e fazem isso com poucas.

## Heap esquerdista

### O dist
O **dist** de um nó diz quantos nós há dali até o lugar livre mais perto, contando o próprio nó:
- o dist de um lugar vazio é 0;
- o de um nó é 1 mais o **menor** dist entre os dois filhos.

### A regra
Em cada nó, o dist da esquerda é maior ou igual ao da direita. Se não for, basta trocar os lados: a ordem do heap não depende de qual filho está de cada lado.

A consequência é o que importa: **o caminho pela direita é curto**. Para ele ter `d` nós, o heap precisa ter pelo menos 2ᵈ − 1. Com um milhão de nós, são no máximo 19.

A esquerda pode ser comprida, e não faz mal, porque a união não passa por ela.

### Unir
1. Se um dos heaps está vazio, a resposta é o outro.
2. A raiz menor fica em cima.
3. Una a **direita** dela com o outro heap.
4. Na volta, se o dist da direita ficou maior, troque os lados.
5. Acerte o dist.

Esquecer o passo 4 é um erro fácil de não notar: o menor continua certo, mas o caminho da direita cresce, e o programa fica lento.

### Inserir e remover
| Operação | Como fazer |
|---|---|
| inserir | unir com um heap de um nó só |
| ver o menor | olhar a raiz |
| remover o menor | tirar a raiz e unir os dois lados |

## Heap binomial

### A árvore binomial
As árvores têm tamanhos certos:

| Ordem | Nós | Filhos da raiz |
|---|---|---|
| B0 | 1 | nenhum |
| B1 | 2 | uma B0 |
| B2 | 4 | uma B1 e uma B0 |
| B3 | 8 | uma B2, uma B1 e uma B0 |

Duas árvores da mesma ordem se ligam com **uma** comparação: a raiz maior vira filha da menor. O resultado é uma árvore da ordem seguinte.

### O heap
É um conjunto dessas árvores, com no máximo uma de cada ordem. O número de nós em binário diz quais existem. Com 13 nós, que são 1101 em binário, há uma B3, uma B2 e uma B0: 8 + 4 + 1.

Cada árvore tem o seu menor na raiz. O menor de todos é a menor das raízes, e é preciso **olhar todas**. São poucas: com mil nós, no máximo 10.

### Unir
É a soma em binário, da menor ordem para a maior. "Vai um" é a árvore que passa para a ordem seguinte:

| Árvores dessa ordem | O que fazer |
|---|---|
| uma | ela fica |
| duas | ligar: vai um |
| três | uma fica, e as outras duas são ligadas: vai um |

As três aparecem quando os dois heaps têm uma e veio outra da ordem anterior.

### Inserir e remover
- **Inserir** é unir com uma B0. É como somar 1.
- **Remover o menor** solta os filhos da raiz. Eles já são árvores binomiais, uma de cada ordem: formam um heap, que se une ao que sobrou.

### Mudar uma chave
Para diminuir uma chave que já está no heap, ela sobe, trocando de lugar com o pai enquanto for menor. Para isso, cada nó precisa saber quem é o pai. O nosso código não faz essa operação.

## Comparar

Para um heap com `n` chaves. "Alguns passos" quer dizer perto de log₂ n: uns 20, para um milhão.

| Operação | No vetor | Esquerdista | Binomial |
|---|---|---|---|
| ver o menor | na raiz | na raiz | olhar as raízes, alguns passos |
| inserir | alguns passos | alguns passos | alguns passos, e em média uns 2 |
| remover o menor | alguns passos | alguns passos | alguns passos |
| **unir dois** | **refazer, milhares de passos** | alguns passos | alguns passos |

Para unir dois heaps de 10 mil chaves sorteadas, contamos:
- **esquerdista:** de 13 a 18 comparações em três sorteios;
- **binomial:** 5 comparações, uma para cada algarismo 1 de 10.000 em binário.

Se você nunca precisa unir, o heap num vetor é melhor: não usa ponteiros e ocupa menos memória.

A [demonstração](/laboratorio/heaps-que-se-juntam) mostra as duas uniões, passo a passo.

## Para conferir se entendeu
1. Por que trocar os lados de um nó não estraga o heap?
2. Um heap binomial tem 6 nós. Que árvores ele tem?
3. Por que olhar só a primeira raiz de um heap binomial é um erro?

<details>
<summary>Respostas</summary>

1. Porque o heap só exige que o pai seja menor ou igual aos filhos. Não importa de que lado cada um está.
2. 6 em binário é 110: uma B2 e uma B1.
3. Porque o menor pode estar na raiz de qualquer árvore. As raízes não ficam em ordem.

</details>
