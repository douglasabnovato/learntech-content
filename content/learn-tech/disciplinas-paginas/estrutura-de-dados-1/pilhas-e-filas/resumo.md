# Pilhas e filas

## A ideia do capítulo em quatro linhas
- Pilhas e filas são listas com uma **regra** sobre quem sai.
- Na **pilha**, sai o último que entrou. Na **fila**, sai o primeiro.
- A regra tira opções de propósito: com menos operações, há menos jeitos de errar.
- Bem feitas, todas as operações custam O(1).

## Pilhas e Filas
Empilhe os livros 7, 2 e 9. Para pegar um sem derrubar os outros, você pega o de cima: o 9. É uma **pilha**.

Agora as pessoas 7, 2 e 9 chegam a um caixa, nessa ordem. Quem é atendido primeiro é o 7. É uma **fila**.

| \ | Pilha | Fila |
|---|---|---|
| Quem sai | o último que entrou | o primeiro que entrou |
| Sigla em inglês | LIFO (*last in, first out*) | FIFO (*first in, first out*) |
| Pontas usadas | uma, o **topo** | duas: entra no **fim** e sai no **começo** |
| Efeito na ordem | inverte | mantém |

A última linha explica quase todas as aplicações do capítulo. Precisa voltar pelo caminho por onde veio? Pilha. Precisa respeitar a ordem de chegada? Fila.

## Pilhas
São cinco operações: criar, **empilhar**, **desempilhar**, consultar o **topo** e perguntar se está **vazia**.

Não existe "ver o terceiro de baixo para cima". Quem precisa disso escolheu a estrutura errada.

### Representação por contiguidade dos nós
Um vetor e a posição do topo. Empilhar grava na próxima casa. Desempilhar só recua o topo.

O topo fica no **fim** da parte usada. Se ficasse na casa 0, cada operação moveria todos os valores.

Há dois erros a tratar: desempilhar com a pilha vazia e empilhar com o vetor cheio.

### Representação por encadeamento dos nós
O topo é o **primeiro** nó da lista. Empilhar e desempilhar são "inserir no começo" e "remover do começo", do [capítulo 6](/disciplinas/estrutura-de-dados-1/listas): duas operações O(1).

Por que não deixar o topo no último nó? Porque remover o último, numa lista simples, custa O(n).

Não há limite fixo, só o da memória.

## Filas
Também são cinco operações: criar, **entrar**, **sair**, consultar o **primeiro** e perguntar se está **vazia**.

### Representação por contiguidade dos nós
Agora as duas pontas andam: quem entra avança o `fim`, e quem sai avança o `comeco`.

O problema aparece depois de algum uso. A fila inteira caminha para a direita e bate no fim do vetor, com casas livres **atrás** dela. É a cena "Erro: a fila que anda até o fim do vetor", da [demonstração](/laboratorio/pilhas-e-filas).

Há três saídas:

| Saída | Custo |
|---|---|
| Puxar todos para o começo a cada saída | O(n) em toda saída |
| Puxar todos só quando o fim bater na parede | O(n) de vez em quando |
| Fila circular | O(1) sempre |

### Fila circular
Depois da última casa vem a primeira. A conta é feita com o resto da divisão:

```cpp
fim = (fim + 1) % capacidade;
```

Num vetor de 4 casas, depois da 3 vem (3 + 1) % 4 = **0**.

**A armadilha.** Quando a fila enche, o `fim` dá a volta e para em cima do `comeco`. Quando ela esvazia, os dois também ficam juntos. Só com `comeco` e `fim`, cheia e vazia são **iguais**. Há duas soluções comuns:
- guardar também a quantidade;
- nunca usar a última casa livre. A fila cheia é aquela em que falta uma casa para o encontro.

### Representação por encadeamento dos nós
Use a lista com descritor do [capítulo 6](/disciplinas/estrutura-de-dados-1/listas): sai pelo primeiro nó e entra depois do último. As duas operações são O(1).

**Por que não ao contrário?** Sair pelo último nó exigiria achar o penúltimo.

**O caso que se esquece:** quando sai o único nó, o `fim` também precisa virar `nullptr`. Senão, ele aponta para memória devolvida.

## Qual representação escolher
| \ | Vetor | Encadeada |
|---|---|---|
| Limite de tamanho | fixo, ou exige crescer o vetor | a memória |
| Memória por valor | só o valor | o valor e um ponteiro |
| Quando combina | o máximo é conhecido | o tamanho varia muito |

Um limite também pode ser uma **vantagem**: uma fila com máximo avisa que os pedidos chegam mais depressa do que são atendidos.

## Aplicações
**Parênteses que combinam.** Em `{[()]}`, o último que abriu é o primeiro que precisa fechar. É a regra da pilha. Só contar quantos abrem e fecham não basta: `([)]` tem a conta certa e está errado.

**Número em binário.** Dividir por 2 dá os algarismos de trás para a frente. A pilha desfaz a inversão.

**A pilha de chamadas.** No [capítulo 2](/disciplinas/estrutura-de-dados-1/recursividade), cada chamada de função esperava a de cima terminar. É uma pilha, mantida pelo próprio programa.

**Atendimento.** Pedidos a um servidor ou documentos para imprimir: quem chega primeiro sai primeiro.

## Na biblioteca do C++
`std::stack` e `std::queue` fazem esse trabalho. Uma diferença importante: nelas, `pop()` tira o valor, mas **não o devolve**. Primeiro se lê com `top()` ou `front()`. E chamar qualquer uma dessas operações com a estrutura vazia é um erro que o C++ não avisa. As nossas recusam com uma exceção.

## Para conferir se entendeu
1. Entram 1, 2 e 3 numa pilha. Tudo o que sai dela entra numa fila. Em que ordem sai da fila?
2. Numa fila circular de 6 casas, o `fim` está em 5. Para onde ele vai depois de uma entrada?
3. Por que `)(` não é aceito, se tem um de cada?

<details>
<summary>Respostas</summary>

1. 3, 2, 1. A pilha inverte, e a fila mantém.
2. Para a casa 0, pois (5 + 1) % 6 = 0.
3. Porque o `)` chega com a pilha vazia: ainda não há nada aberto.

</details>
