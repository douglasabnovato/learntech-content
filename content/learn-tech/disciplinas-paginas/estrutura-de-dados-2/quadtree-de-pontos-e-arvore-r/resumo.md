# Quadtree de pontos e árvore R

## A ideia do capítulo em quatro linhas
- "O que há nesta parte do mapa?" é uma pergunta com **dois** números, x e y. Uma árvore comum só põe em ordem um deles.
- Na **quadtree de pontos**, cada ponto divide o espaço em quatro, e cada parte é um filho.
- Na **árvore R**, cada objeto ganha uma caixa, e as caixas vizinhas entram em caixas maiores.
- A busca pula tudo o que está fora da janela. Mas pode precisar descer por mais de um filho.

## O problema
Uma lista de cidades em ordem de x acha depressa as que têm x entre 20 e 30. Só que ali estão cidades de norte a sul. Para achar também pelo y, seria preciso olhar todas elas.

A pergunta mais comum é a busca por **janela**: um retângulo, e tudo o que está nele. É o que um mapa faz quando você muda de lugar na tela.

## Quadtree de pontos

### A regra
Ela é a árvore binária de busca com duas chaves. Cada nó guarda um ponto e tem até quatro filhos:

| Filho | Onde está, em relação ao ponto |
|---|---|
| NO, noroeste | à esquerda e acima |
| NE, nordeste | à direita e acima |
| SO, sudoeste | à esquerda e abaixo |
| SE, sudeste | à direita e abaixo |

Um ponto pode cair em cima da linha. É preciso escolher um lado e usar sempre o mesmo. Aqui, empate no x é leste, e empate no y é norte.

### Inserir e achar um ponto
Compare com o ponto do nó, desça pelo quadrante certo e repita. Ao inserir, o ponto novo entra no primeiro lugar vazio.

### Buscar uma janela
1. Se o ponto do nó está na janela, é um achado.
2. Desça em **cada** quadrante em que a janela entra. Podem ser os quatro.

Com 10 mil pontos sorteados e uma janela que cobre 1% do mapa, a busca visitou uns 165 nós, em média, para achar uns 100 pontos.

### A forma depende da ordem
Como na árvore binária, a ordem de chegada manda. Pontos que chegam em diagonal, um depois do outro, viram uma fila. Sortear a ordem antes de inserir costuma ajudar.

### Remover
É mais difícil que na árvore binária. Lá, o seguinte entra no lugar da chave que sai. Aqui, quase nunca há um ponto que sirva para os quatro lados. O caminho mais simples é tirar o ponto e inserir de novo tudo o que estava embaixo dele. O código daqui não remove.

## Quadtree de polígonos

### Do ponto ao contorno
Um bairro ou um lago não é um ponto. É um **polígono**: vários cantos, ligados por **lados**. A quadtree que guarda polígonos muda em duas coisas:
- ela corta o mapa em quatro partes **iguais**, sem olhar onde estão os pontos;
- cada folha guarda os **lados** que passam por ela.

Uma folha com lados demais se divide. Aqui, o limite é 2.

### Um mapa pequeno
O mapa vai de 0 a 16, nos dois sentidos. Há um quadrado, com cantos em (2,2), (6,2), (6,6) e (2,6), e um triângulo, com cantos em (10,9), (15,9) e (12,14):

```
16 +-------+---+---+
   |       | 2 | 2 |
12 |   0   +---+---+
   |       | 2 | 2 |
 8 +---+---+---+---+
   | 2 | 2 |       |
 4 +---+---+   0   |
   | 2 | 2 |       |
 0 +---+---+-------+
   0   4   8      16
```

Cada número diz quantos lados estão naquela folha. O quadrado tem 4 lados, todos no quarto de baixo, à esquerda. Como 4 passa de 2, esse quarto se dividiu.

Um lado comprido entra em **várias** folhas. No quadrado, cada lado está em duas. Por isso, uma busca precisa tirar os repetidos.

### Quando parar de dividir
Se três lados se encontram num canto, a parte que tem esse canto sempre terá os três, por menor que seja. Com limite 2, ela se dividiria para sempre.

Por isso há também um número máximo de **divisões**. Na menor parte permitida, a folha guarda quantos lados aparecerem.

Há variações com outras regras. Numa delas, a parte não se divide quando todos os lados dela se encontram no mesmo canto.

### A ordem não muda a forma
Os cortes ficam sempre nos mesmos lugares. Inserir o triângulo antes do quadrado dá a mesma árvore. Na quadtree de pontos, a ordem muda tudo.

### Buscar uma janela
Quais polígonos têm algo em comum com a janela?
1. Desça nas partes que a janela toca e ache os lados que passam por ela. Os polígonos desses lados são achados.
2. **Falta um caso.** Se a janela está inteira dentro do quadrado, nenhum lado passa por ela. Mas o quadrado está ali.

Para o caso 2, saia de um canto da janela e ande reto até a borda do mapa, contando os lados que cruza:

| Lados do polígono que o caminho cruza | O canto está |
|---|---|
| número ímpar | dentro |
| número par, ou nenhum | fora |

A janela de (3,3) a (4,4) não toca lado nenhum. Do canto (3,3), indo para a direita, o caminho cruza um lado do quadrado, em x = 6. É ímpar: a janela está dentro dele. Este caminho também é uma janela, muito fina, e a própria árvore acha os lados.

Um cuidado: se o caminho passa bem em cima de um canto, dois lados terminam ali. O código conta um lado só se uma ponta está **acima** do caminho, e a outra, não.

> **Fonte:** [Wikipedia, Quadtree](https://en.wikipedia.org/wiki/Quadtree), para as quadtrees de linhas e de polígonos. A regra do limite de lados com um máximo de divisões, o código e os exemplos são nossos.

## Primeiro a caixa, depois o objeto
Um município não é um ponto: é um contorno, com milhares de pontos. Saber se dois contornos se tocam dá trabalho.

A saída é guardar, para cada objeto, a menor caixa de lados retos que o envolve. Duas caixas são comparadas com quatro contas:

| As caixas | Os objetos |
|---|---|
| não se tocam | não se tocam, com certeza |
| se tocam | **talvez** se toquem: é preciso conferir |

A caixa serve de filtro. A conta cara fica só para os poucos que passam.

## Árvore R

### A regra
Ela lembra a árvore B:
1. cada nó tem no máximo `M` entradas e, fora a raiz, pelo menos `m`. Aqui, `m` é a metade de `M`, arredondada para cima;
2. todas as folhas ficam no mesmo nível;
3. na folha, a entrada é a caixa de um objeto. Nos outros nós, é um filho e a caixa que envolve tudo o que está nele.

A diferença é que as caixas de dois filhos **podem se sobrepor**. Na árvore B, cada chave tem um caminho só. Aqui, não.

### Buscar uma janela
Desça em todo filho cuja caixa toca a janela. Na folha, as caixas que tocam a janela são a resposta. Depois, confira os objetos.

Com 10 mil caixas pequenas e `M` = 10, a árvore teve uns 1.600 nós. Para uma janela de 1% do mapa, a busca abriu menos de 45, em média.

### Inserir
1. Desça pelo filho cuja caixa **cresce menos** para envolver a nova. No empate, pela menor caixa.
2. Ponha a caixa na folha.
3. Aumente as caixas do caminho, até a raiz. Esquecer este passo esconde o objeto da busca.
4. Se o nó passou de `M`, divida em dois. A divisão pode subir até a raiz, como na árvore B.

### Dividir
Há muitos jeitos de separar as entradas em dois grupos, e o melhor é o que deixa as caixas pequenas. Testar todos sai caro, e cada variante da árvore R escolhe um atalho.

O código daqui põe as entradas em ordem, pela esquerda e depois por baixo. Ele testa os cortes de cada ordem e fica com o de menor área somada. **Não é a divisão do artigo original** da árvore R, que é mais elaborada.

### Remover
Tira a caixa da folha e diminui as caixas do caminho. Se um nó ficou com menos de `m` entradas, ele sai da árvore, e as entradas dele são inseridas de novo ([Wikipedia, R-tree](https://en.wikipedia.org/wiki/R-tree#Deletion)). O código daqui não remove.

## Qual usar

| \ | Quadtree de pontos | Árvore R |
|---|---|---|
| Guarda | pontos | caixas, e um ponto é uma caixa sem tamanho |
| Folhas no mesmo nível | não | sim |
| Nó | um ponto | muitas entradas, bom para o disco |
| Partes que se sobrepõem | nunca | podem |

A [demonstração](/laboratorio/quadtree-de-pontos-e-arvore-r) mostra a quadtree de pontos e a árvore R, passo a passo.

## Para conferir se entendeu
1. Por que a busca por janela pode descer em mais de um filho?
2. Se duas caixas se tocam, os objetos se tocam?
3. O que muda na árvore R, em relação à árvore B?

<details>
<summary>Respostas</summary>

1. Porque a janela pode entrar em mais de um quadrante, na quadtree, ou tocar mais de uma caixa, na árvore R.
2. Não dá para saber. É preciso conferir os objetos. Só o contrário é certo: se as caixas não se tocam, os objetos também não.
3. As entradas são caixas, e as dos filhos podem se sobrepor. Por isso, a busca pode ter mais de um caminho.

</details>
