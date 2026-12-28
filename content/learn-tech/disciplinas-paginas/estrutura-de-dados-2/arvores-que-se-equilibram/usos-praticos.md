# Árvores que se equilibram: usos práticos

As fontes foram lidas em 24/12/2026. A `TreeMap` do Java, que também é uma rubro-negra, está nos [usos do capítulo 8 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/arvores#usos-praticos-e-fontes).

## 1. O ZFS usa uma AVL
O ZFS é um sistema de arquivos: ele cuida de como os dados ficam no disco. O código dele tem uma biblioteca de AVL, e os comentários explicam a mesma regra deste capítulo: em cada nó, os dois lados diferem no máximo em um nível.

Duas escolhas são diferentes das nossas:
- o nó guarda só a diferença, −1, 0 ou 1, em vez da altura;
- a volta até a raiz é feita com um laço, e não com recursão.

Eles também dizem que inserir pede no máximo um conserto e que remover pode pedir mais de um.

**Fontes:** OpenZFS, [avl.c](https://github.com/openzfs/zfs/blob/master/module/avl/avl.c) e, para o que o nó guarda, [avl_impl.h](https://github.com/openzfs/zfs/blob/master/include/sys/avl_impl.h)

## 2. O Linux usa rubro-negras
O núcleo do Linux tem uma rubro-negra pronta. A documentação dá exemplos de uso, como os temporizadores e as áreas de memória de cada programa. O texto é de 2007, e parte da lista pode ter mudado.

Ela compara com a AVL: a rubro-negra garante menos giros nas mudanças, **no máximo 2 ao inserir e 3 ao remover**, e a busca é um pouco mais lenta.

Quem usa escreve a própria busca e a própria inserção. A biblioteca faz o conserto.

**Fonte:** Linux, [Red-black Trees (rbtree) in Linux](https://docs.kernel.org/core-api/rbtree.html)

## 3. O GCC e o Squid têm uma splay
O GCC, um compilador de C++, traz uma splay entre as suas bibliotecas. O comentário do código avisa que o custo de log n é **amortizado**. Outro lembra que a altura pode chegar ao número de nós: por isso, a função que visita todos os nós não usa recursão. O destrutor daqui tem o mesmo cuidado.

O Squid, um programa que guarda cópias de páginas da internet, também tem uma classe de splay no código.

**Fontes:** GCC, [splay-tree.h](https://github.com/gcc-mirror/gcc/blob/master/include/splay-tree.h) e [splay-tree.c](https://github.com/gcc-mirror/gcc/blob/master/libiberty/splay-tree.c); Squid, [splay.h](https://github.com/squid-cache/squid/blob/master/include/splay.h)
