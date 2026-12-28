# A árvore que não entorta: usos práticos

A fonte foi lida em 26/12/2026.

## 1. Dentro do Linux
O núcleo do Linux usa uma prima da AVL, a árvore **rubro-negra**, para organizar temporizadores e outras listas em ordem.

A documentação compara as duas. A rubro-negra garante um conserto rápido: no máximo dois giros para inserir e três para remover. Na AVL, uma remoção pode pedir giros até a raiz. Em troca, a AVL procura um pouco mais rápido.

**A ideia que se leva:** a escolha depende do que acontece mais, mudar ou procurar.

**Fonte:** [Linux, Red-black Trees](https://docs.kernel.org/core-api/rbtree.html)

## 2. O mapa que não está em ordem
**Exemplo nosso.** Uma tela guardava os produtos num `Map` do JavaScript, com o código como chave, e alguém esperava vê-los em ordem de código. Vieram na ordem em que tinham sido cadastrados.

Não era defeito. Muitas linguagens trazem mapas em ordem, feitos com árvores que se equilibram. O `Map` do JavaScript não é um deles: ele guarda a ordem de **chegada**.

**O que fazer:** se a tela precisa de ordem, ordene as chaves antes de mostrar: `[...mapa.keys()].sort()`. Com códigos numéricos, passe a comparação.

## 3. O ranking do jogo
**Exemplo nosso**, com números inventados. Um jogo tinha 1 milhão de jogadores e reordenava a lista inteira a cada ponto marcado. Com muita gente jogando ao mesmo tempo, a tela atrasava.

Numa árvore equilibrada, um ponto novo é uma remoção e uma inserção. Cada uma mexe num caminho só, entre a folha e a raiz. Com 1 milhão de jogadores, a altura de uma AVL não passa de 28.

Um cuidado: a chave precisa ser o ponto **e** o nome. Só com o ponto, quem empatasse sumiria da árvore.

A lista em ordem continua disponível a qualquer momento: basta o percurso "entre".
