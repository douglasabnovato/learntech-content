# Listas: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. As listas do núcleo do Linux
O núcleo do Linux tem uma lista pronta, usada por muitas de suas partes. Ela é **dupla e circular**, com um nó de cabeça que não guarda valor. A lista vazia é a cabeça apontando para si mesma, a mesma ideia do nó de apoio do resumo.

A biblioteca já traz operações para mover um item de uma lista para outra. Pelo que vimos no capítulo, isso é só trocar setas.

A documentação também avisa: quando um vetor resolve, a lista encadeada raramente é a melhor escolha, porque aproveita mal a memória próxima. Na nossa explicação: os nós ficam espalhados, e a leitura fica mais lenta.

**Fonte:** [The Linux Kernel, Linked Lists](https://docs.kernel.org/core-api/list.html)

## 2. As últimas linhas de um arquivo, em Python
A `list` do Python é contígua: tirar ou colocar um item no começo move todos os outros. Para quem mexe nas duas pontas, existe o `deque`, em que as duas são O(1). O preço aparece no meio, onde consultar pelo número passa a custar O(n).

O `deque` aceita um tamanho máximo. Quando está cheio e chega um item novo no fim, o do começo sai. A documentação usa isso para guardar só as últimas linhas de um arquivo, sem manter o arquivo todo na memória.

**Fonte:** [Python, collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)

## 3. O histórico do Git
No Git, cada commit guarda o endereço do commit **anterior**, e o primeiro não aponta para nenhum. Uma branch é só um ponteiro para o commit mais novo dela.

É uma lista simplesmente encadeada, do mais novo para o mais antigo. Fazer um commit é inserir no começo: o novo aponta para o atual, e a branch passa a apontar para o novo. São as duas setas da cena "Encadeada: inserir no começo", na [demonstração](/laboratorio/listas).

**Onde a comparação termina:** um merge aponta para mais de um commit anterior. A partir daí, o histórico deixa de ser uma lista e vira um grafo.

**Fonte:** [Pro Git, Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
