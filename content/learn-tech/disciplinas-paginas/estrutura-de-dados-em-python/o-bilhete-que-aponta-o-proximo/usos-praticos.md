# O bilhete que aponta o próximo: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O que não se deve guardar
O `lru_cache` do Python guarda as respostas usadas há menos tempo. A documentação diz quando evitá-lo: em funções que mudam algo fora delas, ou que dão outra resposta a cada vez, como a hora ou um sorteio.

**O que fazer:** antes de guardar as respostas de uma função, pergunte: com os mesmos dados, ela sempre responde igual?

**Fonte:** [Python, lru_cache](https://docs.python.org/3/library/functools.html#functools.lru_cache)
## 2. Quase o mais esquecido
O Redis, um banco que guarda dados na memória, pode ser configurado para jogar fora os menos usados quando enche. Nesse modo, não procura o mais esquecido de todos: sorteia alguns e tira o pior deles. Chega perto, gastando menos.

**O que fazer:** se a sua caixa de respostas guardadas é enorme, pergunte se precisa do mais esquecido exato. Perto pode bastar.

**Fonte:** [Redis, o que sai quando a memória enche](https://redis.io/docs/latest/develop/reference/eviction/)
## 3. A lista de músicas
**Exemplo nosso:** numa lista de milhares de faixas, “toque por último” tirava a música do meio e a punha no fim. Com um `OrderedDict` por código da faixa, `move_to_end` faz isso sem empurrar as outras.

**O que fazer:** se os itens têm código e só mudam para o começo ou para o fim, experimente o `OrderedDict` antes de escrever uma lista ligada.
