# Grafos em uso: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O que compilar primeiro
Sistemas do tipo Unix têm um comando pronto para a ordem topológica, o `tsort`. Ele lê pares de nomes, em que o primeiro vem antes do segundo, e escreve uma lista que respeita todos. A entrada é como a de `tarefas.c`, sem a primeira linha, que diz as quantidades.

O Python tem o mesmo na biblioteca `graphlib`. Se há um ciclo, ela avisa com um erro e mostra os nomes que formam a volta. Ela também entrega, de uma vez, todas as tarefas que já podem começar. Assim, várias pessoas ou processadores trabalham ao mesmo tempo.

**Fontes:** The Open Group, [tsort](https://pubs.opengroup.org/onlinepubs/9699919799/utilities/tsort.html); manual do Python, [graphlib](https://docs.python.org/3/library/graphlib.html)

## 2. A rede elétrica da Morávia
Em 1926, Otakar Borůvka publicou um método para montar uma rede elétrica eficiente na Morávia, hoje parte da República Tcheca. É um método para a árvore geradora mínima, mais antigo que os computadores.

O dele não é o de Kruskal: em cada rodada, **todos** os grupos escolhem ao mesmo tempo o cabo mais barato que sai deles. A ideia de juntar grupos é a mesma.

**Fonte:** Wikipédia em inglês, [Borůvka's algorithm](https://en.wikipedia.org/wiki/Bor%C5%AFvka%27s_algorithm)

## 3. Contar objetos numa imagem
A biblioteca SciPy, do Python, tem a função `label`. Ela recebe uma imagem em que 0 é fundo, dá um número a cada mancha e diz quantas são. No padrão, dois pontos só se tocam pelos lados, e não pelas quinas: são os quatro vizinhos de `labirinto.c`.

Serve, por exemplo, para contar células numa foto de microscópio, depois de separar o que é fundo.

**Fonte:** manual do SciPy, [ndimage.label](https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.label.html)
