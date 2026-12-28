# Árvores que se equilibram

**Antes de começar:** a árvore binária de busca está no [capítulo 8 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/arvores). Aqui, a altura de uma folha é 0, e a de um lado vazio, −1.

## A ideia do capítulo em quatro linhas
- Uma árvore de busca que recebe as chaves em ordem vira uma fila. O **giro** conserta a forma sem mudar a ordem.
- A **AVL** compara alturas e gira quando a diferença chega a 2.
- A **rubro-negra** usa duas cores. É menos rígida, e o conserto é barato.
- A **splay** não mede nada: ela leva para a raiz a última chave usada.

## O problema
Insira 1, 2, 3, 4 e 5 numa árvore de busca comum. Cada chave vai para a direita da anterior. Com mil chaves assim, a última fica a 999 passos da raiz.

Se a árvore estivesse equilibrada, seriam no máximo 9 passos.

## O giro
O giro troca um nó com o pai. Um sobe, e o outro desce:

```
      40              20
     /  \            /  \
   20    50   →    10    40
  /  \                  /  \
10    30              30    50
```

Só o 30 troca de pai. Ele está entre o 20 e o 40, e continua entre os dois. Por isso, a ordem não muda: 10, 20, 30, 40, 50.

São três ponteiros mudados, qualquer que seja o tamanho da árvore.

## AVL

### A regra
Em todo nó, as alturas dos dois lados diferem no máximo em 1. Neste capítulo, a **diferença** é a altura da esquerda menos a da direita: pode ser −1, 0 ou 1.

Cada nó guarda a própria altura, para não ser preciso medir de novo.

### O conserto
Depois de inserir ou remover, o programa volta pelo caminho até a raiz. Onde a diferença chegar a 2 ou −2, ele gira:

| Os três nós estão | Conserto |
|---|---|
| em linha | um giro: o do meio sobe |
| em **joelho** (vai para um lado e volta) | dois giros: o de baixo sobe duas vezes |

Um giro só não resolve o joelho: ele muda de lado, e a diferença continua grande.

- **Inserir** precisa de um conserto só: a parte girada volta à altura que tinha.
- **Remover** pode precisar de vários, porque a parte girada pode ficar mais baixa e desequilibrar o nó de cima.

## Rubro-negra

### As regras
Cada nó é preto ou vermelho.
1. A raiz é preta.
2. Um nó vermelho não tem filho vermelho.
3. Todo caminho da raiz até um lugar vazio passa pelo mesmo número de pretos.

Juntas, elas limitam a altura: no caminho mais curto, só há pretos; no mais comprido, os vermelhos entram **entre** os pretos. Um tem no máximo o dobro do outro.

### Inserir
O nó novo nasce **vermelho**. Se nascesse preto, a regra 3 cairia na hora. Vermelho, ele só dá problema se o pai também for. Aí, olhe o **tio**, que é o irmão do pai:

| O tio é | Conserto |
|---|---|
| vermelho | pintar: pai e tio ficam pretos, e o avô, vermelho. O problema pode subir para o avô |
| preto, ou não existe | girar, como na AVL: um giro em linha, dois no joelho. Quem subiu fica preto, e o avô, vermelho. Acabou |

No fim, a raiz é pintada de preto.

### Remover
Tirar um vermelho não estraga nada. Tirar um preto deixa um caminho com um preto a menos, e o conserto olha o **irmão**. São mais casos, e o nosso código não os faz.

## Splay

### A ideia
Quem foi usado há pouco costuma ser usado de novo. Depois de cada operação, a chave **sobe até a raiz**. O nó não guarda altura nem cor.

### Como subir
Olhe o nó, o pai e o avô:

| Os três estão | O que fazer |
|---|---|
| em linha | sobe o **pai**, e depois o nó |
| em joelho (*zig-zag*) | sobe o nó, duas vezes |
| sem avô | sobe o nó, uma vez |

O caso em linha é o segredo. Subir sempre só o nó também o leva à raiz, mas deixa os outros em fila. Subindo o pai antes, o caminho encurta para todos.

Numa fila de mil chaves, buscar 1, depois 2 e depois 3 leva a altura de 999 para 501, 252 e 128.

### As operações
- **Buscar** muda a árvore. Se a chave não existe, sobe o último nó visitado.
- **Inserir:** suba a chave. A raiz passa a ser uma vizinha dela. Abra a árvore ali, e o nó novo vira a raiz.
- **Remover:** suba a chave e tire a raiz. Sobram dois lados. Suba a maior chave da esquerda: ela não tem filho à direita, e o lado direito entra ali.

### O custo
Uma operação sozinha pode passar por todos os nós. Mas uma sequência comprida, no total, custa como se cada uma levasse perto de log₂ n passos. É o custo **amortizado**.

## Comparar

A maior altura possível com um milhão de chaves:

| Árvore | Altura |
|---|---|
| cheia até o penúltimo nível, a menor possível | 19 |
| AVL | 27 |
| rubro-negra | 36 |
| splay, ou uma árvore de busca comum | 999.999 |

| \ | AVL | Rubro-negra | Splay |
|---|---|---|---|
| guarda em cada nó | a altura | a cor | nada |
| giros ao inserir | até 2 | até 2 | muitos |
| buscar muda a árvore | não | não | **sim** |
| vai bem quando | há muita busca | há muita mudança | poucas chaves são muito usadas |

Com as chaves de 1 a 1.000 em ordem, a AVL ficou com altura 9, e a rubro-negra, com 16.

Como a busca muda a splay, dois programas não podem buscar nela ao mesmo tempo sem combinar a vez.

A [demonstração](/laboratorio/arvores-que-se-equilibram) mostra os giros, passo a passo.

## Para conferir se entendeu
1. Por que o giro não muda a ordem das chaves?
2. Por que o nó novo da rubro-negra nasce vermelho?
3. Numa splay, onde está a chave que você acabou de buscar?

<details>
<summary>Respostas</summary>

1. Porque só a parte que está entre os dois nós troca de pai, e ela continua entre eles.
2. Para não mudar o número de pretos do caminho. Se nascesse preto, só um caminho teria um preto a mais.
3. Na raiz. Se ela não existe, na raiz está o último nó visitado.

</details>
