# Tries

## A ideia do capítulo em quatro linhas
- Nas outras árvores, a chave é comparada inteira. Aqui, ela é lida **letra por letra**, e cada letra escolhe um caminho.
- Palavras que começam igual dividem o mesmo caminho.
- O custo depende do tamanho da palavra, e não de quantas palavras existem.
- O preço é a memória. A árvore ternária e a Patricia são formas de gastar menos.

## Trie
O nome vem de *retrieval*, recuperação.

### A estrutura
Cada nó é uma letra. O caminho da raiz até ele é um **prefixo**: o começo de uma ou mais palavras. A raiz é o texto vazio.

Cada nó tem também uma **marca de fim**. Sem ela, quem guardou `solar` acharia também `sol`, que nunca foi inserida.

### As operações
- **Inserir:** desça pelas letras, crie os nós que faltam e marque o último.
- **Buscar:** desça pelas letras. Se faltar um nó, não está. Se chegar ao fim, olhe a marca.
- **Completar um prefixo:** desça até ele e visite tudo o que está embaixo. Se os filhos estão em ordem, as palavras saem em ordem alfabética.
- **Remover:** apague a marca. Depois, suba apagando os nós que ficaram **sem marca e sem filhos**. Pare no primeiro que ainda serve a outra palavra.

### O custo
Com uma palavra de `m` letras, são `m` passos, tenha a trie dez palavras ou dez milhões.

Falta contar o preço de escolher o filho em cada passo:

| Os filhos ficam em | Escolher | Memória |
|---|---|---|
| um vetor com uma casa por letra | direto | 26 ponteiros por nó, quase todos vazios |
| um `std::map`, como no código daqui | uma busca pequena | só os filhos que existem |

## Árvore ternária
Em inglês, *ternary search tree*, ou TST.

### A ideia
Cada nó tem uma letra e **três** saídas:
- `<`: a letra procurada é menor. Continua na mesma letra da palavra;
- `=`: é igual. Passa para a próxima letra;
- `>`: é maior. Continua na mesma letra.

É uma árvore binária de busca para cada posição da palavra, ligadas pela saída do meio.

### O cuidado
Como numa árvore de busca comum, **a ordem de chegada importa**. Se as palavras chegam em ordem alfabética, as primeiras letras viram uma lista. Embaralhar antes de inserir ajuda.

## Comparando as duas
Com 10 mil palavras sorteadas, de 4 a 8 letras, e perto de 60 mil letras ao todo:

| \ | Trie | Ternária |
|---|---|---|
| Nós | perto de 38 mil | um a menos, porque não tem raiz vazia |
| Ponteiros por nó | 26, com vetor | 3 |
| Nós visitados numa busca, em média | 6 | perto de 17 |
| Se inseridas em ordem alfabética | 6 | perto de 37 |

São palavras sorteadas. Num idioma de verdade, os começos se repetem mais, e os nós são ainda menos.

## Árvore Patricia
### O problema
Se poucas chaves são longas, a trie fica cheia de nós com **um filho só**. Eles não decidem nada: só há um caminho.

### A ideia
Guarde só os nós em que as chaves se separam. Cada nó de dentro diz **qual bit olhar**, e a chave inteira fica na folha.

Aqui, as chaves são de zeros e uns. Para `0010`, `0110`, `1001` e `1011`:

- a raiz olha o bit 0;
- à esquerda, um nó olha o bit 1 e separa `0010` de `0110`;
- à direita, um nó olha o bit 2 e separa `1001` de `1011`. O bit 1 das duas é igual, e foi pulado.

São 7 nós. Com um nó para cada bit, seriam 14. Com `n` chaves, são sempre `2n − 1`.

### Os cuidados
- **Confira a folha.** A busca pula bits. A chave `1111` chega à folha de `1011`, e só a comparação final mostra que ela não está guardada.
- **Nenhuma chave pode ser o começo de outra.** Se `10` e `101` entrassem, `10` acabaria no meio do caminho. Chaves de mesmo tamanho não têm esse problema. O código daqui recusa as outras.

## Quando usar
- **Só saber se a palavra está lá:** uma tabela hash é mais simples.
- **Completar o que foi digitado, listar em ordem ou achar o maior prefixo:** a tabela hash não ajuda. A trie faz isso bem.
- **Memória apertada:** a ternária, ou uma trie com os caminhos únicos juntos.

A [demonstração](/laboratorio/tries) mostra as três árvores, passo a passo.

## Para conferir se entendeu
1. Para que serve a marca de fim?
2. Na árvore ternária, por que as saídas `<` e `>` não passam para a próxima letra?
3. Por que a Patricia precisa guardar a chave inteira na folha?

<details>
<summary>Respostas</summary>

1. Para separar uma palavra guardada de um simples começo de outra.
2. Porque a letra ainda não foi achada. Só a saída do meio diz que ela é igual.
3. Porque os nós pulam bits. Sem a chave, não daria para saber se os bits pulados são iguais.

</details>
