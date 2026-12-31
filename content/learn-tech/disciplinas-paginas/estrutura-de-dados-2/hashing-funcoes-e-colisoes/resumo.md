# Hashing: funções e colisões

**Antes de começar:** a lista ligada está no [capítulo 6 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/listas), e é usada aqui sem repetir.

## A ideia do capítulo em quatro linhas
- Numa tabela hash, a própria chave diz em que posição ela fica.
- Uma **função hash** transforma a chave nessa posição.
- Duas chaves podem ir para a mesma posição: é uma **colisão**, e não dá para evitar todas.
- Uma boa tabela espalha bem as chaves e sabe o que fazer nas colisões.

### Por que não usar a chave como índice
Uma loja com 500 produtos usa códigos de 9 dígitos. Um vetor com uma casa para cada código teria 1 bilhão de casas, quase todas vazias.

A tabela hash usa poucas casas. Com 701, por exemplo, a função leva cada código a um número de 0 a 700. Achar um produto não exige passar pelos outros.

## Funções hash

Uma boa função é rápida, usa a chave inteira e espalha as chaves pela tabela. E a mesma chave dá **sempre** a mesma posição.

### Divisão
A posição é o resto da divisão pelo tamanho: `chave % tamanho`. Com 7 posições, o 24 vai para a 3.

O tamanho importa. Com 8 posições e chaves múltiplas de 8, todas vão para a posição 0. Um tamanho **primo** evita quase todas essas coincidências. Quase: com 7 posições, os múltiplos de 7 ainda ficam juntos.

> **Cuidado no C++:** o resto de um número negativo é negativo ou zero. `-1 % 7` dá -1, que não é posição. A função `dividir` soma o tamanho nesses casos.

### Multiplicação
1. Multiplique a chave por cerca de 0,618.
2. Fique só com a parte depois da vírgula.
3. Multiplique pelo tamanho da tabela e corte as casas decimais.

Com 8 posições, as chaves de 1 a 8 vão para 4, 1, 6, 3, 0, 5, 2 e 7: nenhuma colisão. O tamanho não precisa ser primo. Com uma potência de 2, a conta pode ser feita só com inteiros, como em `multiplicar`.

### Dobra
Serve para chaves longas: corta em pedaços e soma. O código 482913657 vira 482 + 913 + 657 = 2.052. Depois, vem o resto da divisão.

Trocar os pedaços de lugar não muda a soma, e isso causa colisões.

### Textos
Cada letra é um número para o computador. Só somar não basta: AMOR, ROMA e MORA têm as mesmas letras e a mesma soma.

A saída comum é fazer a **posição** da letra contar:
```cpp
h = h * 31 + letra;
```
Use um `h` sem sinal, de 32 bits, e leia cada letra como `unsigned char`. No fim, a posição é `h % tamanho`.

Com 7 posições, AMOR vai para a 2, ROMA, para a 1, e MORA, para a 0.

## Sortear a função

### Hashing universal
Toda função fixa tem um ponto fraco. Com 101 posições e o resto da divisão, as chaves 0, 101, 202, 303 e assim por diante caem **todas** na posição 0. Quem conhece a função pode escolher essas chaves de propósito.

A saída é ter uma **família** de funções e sortear uma quando a tabela é criada. A família mais conhecida usa um primo `p` maior que todas as chaves:

```
posição = ((a × chave + b) % p) % tamanho
```

O sorteio escolhe `a`, de 1 a p − 1, e `b`, de 0 a p − 1. Cada par é uma função.

Com p = 11, 5 posições, a = 3 e b = 4:

| Chave | 3 × chave + 4 | % 11 | % 5 |
|---|---|---|---|
| 3 | 13 | 2 | **2** |
| 8 | 28 | 6 | **1** |
| 1 | 7 | 7 | **2** |

Pelo resto da divisão por 5, o 3 e o 8 colidiriam sempre. Aqui, não. Mas o 3 e o 1 colidiram: sortear não acaba com as colisões.

#### O que ela garante
Uma família é **universal** quando, para qualquer par de chaves diferentes, no máximo 1 em cada `m` funções faz as duas colidirem. O `m` é o número de posições.

No exemplo, há 10 × 11 = 110 funções. O limite é 110 ÷ 5 = 22. Contando uma por uma, cada par de chaves colide em **14** delas, seja qual for o par.

A garantia é sobre o **sorteio**, e não sobre as chaves. Quem escolhe as chaves não sabe que função saiu. Ainda pode sair uma função ruim para elas, mas é raro, e basta sortear outra e refazer a tabela.

Com as 100 chaves múltiplas de 101 e 101 posições:

| Função | Pares de chaves que colidem |
|---|---|
| resto da divisão | 4.950, que são todos |
| sorteada, na média de 2.000 sorteios | uns 48 |

#### Em C++
```cpp
FuncaoUniversal f = FuncaoUniversal::sortear(101, gerador);
int posicao = f.posicao(chave);
```

Dois cuidados:
- **sorteie uma vez** e guarde a função junto da tabela. Se cada busca sortear outra, ela procura na casa errada;
- a multiplicação passa de 32 bits. O código usa 64, e o primo 2.147.483.647.

> **Fonte:** a definição e a família são de Carter e Wegman, na década de 1970 ([Wikipedia, Universal hashing](https://en.wikipedia.org/wiki/Universal_hashing)). As contas são nossas.

## Colisões são certas

Numa turma de 23 pessoas, a chance de duas fazerem aniversário no mesmo dia passa de 50%. São 365 dias para só 23 pessoas.

Numa tabela é igual: com 365 posições e 23 chaves bem espalhadas, é mais provável ter uma colisão que não ter. Por isso, toda tabela precisa de um plano. Há dois tipos:

| Plano | Onde fica a chave que colidiu |
|---|---|
| endereçamento aberto | em outra casa da própria tabela |
| encadeamento | numa lista da mesma posição |

## Endereçamento aberto

### Sondagem linear
Se a casa está ocupada, tenta a próxima. Do fim da tabela, volta ao começo.

A busca faz o mesmo caminho e para em dois casos:
- achou a chave;
- chegou a uma **casa livre**: se a chave estivesse na tabela, teria ficado ali ou antes.

O problema é o **agrupamento**. As casas cheias formam blocos. Quem cai num bloco anda até o fim dele e o deixa maior.

### Remover
Deixar a casa livre é um erro. A casa pode estar no meio do caminho de outra chave, e a busca pararia cedo demais.

A saída é deixar uma **marca de removida**:
- a busca passa por ela;
- a inserção pode ocupar o lugar dela, depois de ver que a chave não está mais à frente.

Muitas marcas deixam a busca lenta. Um dia, é preciso refazer a tabela.

### Hash duplo
Uma segunda função diz de quantas em quantas casas a chave anda:

| Função | Conta |
|---|---|
| posição | `chave % tamanho` |
| passo | `1 + chave % (tamanho - 1)` |

Duas chaves que começam juntas costumam seguir caminhos diferentes, e os blocos quase somem.

O passo nunca é 0, porque a chave não sairia do lugar. E o tamanho primo garante que o caminho passe por **todas** as casas.

## Encadeamento

### Separado
Cada posição guarda uma lista ligada. Colidiu? Entra na lista. A tabela nunca enche, e remover é só tirar da lista. O preço é a memória dos ponteiros.

### Coalescido
É um meio-termo: as listas ficam dentro da própria tabela. Cada casa guarda a chave e o número da próxima casa da lista. Quem colide vai para uma casa vaga, a partir do fim, e é ligado à lista.

## Quanto a tabela pode encher

A **ocupação** é o número de chaves dividido pelo número de posições. Estas são as médias de casas olhadas, ou de chaves comparadas nas listas, numa tabela de 10.007 posições com chaves sorteadas:

| Ocupação | Busca | Sondagem linear | Hash duplo | Encadeamento |
|---|---|---|---|---|
| 50% | que acha | 1,5 | 1,4 | 1,3 |
| 50% | que não acha | 2,5 | 2,0 | 0,5 |
| 75% | que acha | 2,5 | 1,9 | 1,4 |
| 75% | que não acha | 8,5 | 4,0 | 0,8 |
| 90% | que acha | mais de 5 | 2,6 | 1,5 |
| 90% | que não acha | **mais de 40** | 10 | 0,9 |

O tamanho da tabela quase não aparece na conta: o que pesa é a **ocupação**. Com espaço de sobra, a busca olha 1 ou 2 casas, com mil ou com um milhão de chaves.

No pior caso, todas as chaves caem juntas, e a busca olha uma por uma. Quando a tabela enche demais, é hora de crescer: é o assunto do próximo capítulo.

## Quando não usar
A tabela hash não guarda ordem. Ela não responde bem a perguntas como "qual é a menor chave?" ou "quais ficam entre 10 e 20?". Para isso, uma [árvore de busca](/disciplinas/estrutura-de-dados-1/arvores) serve melhor.

A [demonstração](/laboratorio/hashing-funcoes-e-colisoes) mostra as funções, as colisões, a busca e a remoção, passo a passo.

## Para conferir se entendeu
1. Por que a busca pode parar numa casa livre?
2. Por que ela não pode parar numa casa removida?
3. O que o hash duplo resolve que a sondagem linear não resolve?

<details>
<summary>Respostas</summary>

1. Porque a inserção teria usado essa casa. Se a chave não está nela nem antes, não está na tabela.
2. Porque a casa podia estar ocupada quando outra chave passou por ela e foi mais longe.
3. O agrupamento: chaves que começam na mesma casa costumam andar com passos diferentes.

</details>
