# Árvores: mudar, medir, achar

**Antes de começar:** nó, folha, nível, altura, percursos e árvore de busca estão no [capítulo 8 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/arvores). Este capítulo não repete essa parte.

## A ideia do capítulo em quatro linhas
- Trocar os dois filhos de cada nó **espelha** a árvore inteira.
- Uma fila separa os níveis, se contarmos quantos nós ela tem antes de começar.
- Para achar um caminho, anote ao entrar e **apague ao voltar**.
- O menor de uma árvore de busca pode ter um filho, e ele não pode se perder.

O exemplo das próximas seções é esta árvore, que **não** é de busca:

```
       7
     /   \
    2     4
   / \     \
  5   9     1
```

## Mudar a árvore inteira

### Espelhar
Em cada nó, troque o filho da esquerda com o da direita. Depois, faça o mesmo nos dois filhos.

A troca é de **ponteiros**, e não de valores. Cada filho leva junto tudo o que está abaixo dele. Trocar só os valores dos dois filhos deixaria os netos no lado errado.

Dois fatos ajudam a conferir:
- espelhar duas vezes devolve a árvore do começo;
- o percurso em ordem sai ao contrário. Uma árvore de busca espelhada tem os maiores à esquerda, e a busca comum não funciona mais nela.

Custo: O(n), porque passa uma vez por nó.

### Preencher de p a q
Queremos uma árvore de busca com todos os inteiros de p a q, e a mais baixa possível.

1. Se p > q, a árvore é vazia.
2. O número do meio vira a raiz.
3. À esquerda, preencha de p até o meio menos 1.
4. À direita, preencha do meio mais 1 até q.

| Valores | Níveis, preenchendo pelo meio | Níveis, inserindo em ordem |
|---|---|---|
| 7 | 3 | 7 |
| 1.000 | 10 | 1.000 |

O [capítulo 8 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/arvores) faz o mesmo a partir de um vetor em ordem. Aqui, nem o vetor é preciso.

**Cuidado com árvores muito altas.** Aqui, cada nó apaga os filhos, que apagam os deles: é uma recursão. Numa árvore baixa, isso não é problema. Numa que virou uma lista de centenas de milhares de nós, a pilha de chamadas pode estourar até na hora de apagar.

## Medir por nível

A média de um nível é a soma dos valores dele, dividida por quantos são. O percurso em largura visita nível por nível, mas a fila mistura o fim de um nível com o começo do outro. Como saber onde um acaba?

**Conte antes.** No começo de cada volta, a fila tem um nível inteiro, e nada mais:
1. guarde quantos nós estão na fila;
2. tire exatamente esses, somando, e ponha os filhos no fim;
3. o que sobrou na fila é o próximo nível, inteiro.

| Nível | Nós | Média |
|---|---|---|
| 0 | 7 | 7 |
| 1 | 2, 4 | 3 |
| 2 | 5, 9, 1 | 5 |

**O erro comum** é usar `fila.size()` como limite do laço. O tamanho muda a cada filho que entra, e os níveis se misturam.

## Achar o caminho

### Numa árvore qualquer
Na árvore de busca, cada comparação diz de que lado descer. Numa árvore qualquer, é preciso **tentar**:

1. anote o nó no caminho;
2. se é o valor procurado, acabou;
3. procure à esquerda e, se não achar, à direita;
4. se não achou em nenhum dos lados, **apague** o nó e volte.

Procurando o 1, o programa anota e apaga o 2, o 5 e o 9. Sobra 7, 4, 1.

Sem o passo 4, a lista mostraria **por onde o programa passou**, e não o caminho. Este jeito de anotar, tentar e desfazer se chama *backtracking*. Ele também resolve labirintos e quebra-cabeças.

Custo: O(n) no pior caso. Na árvore de busca, seria O(altura).

### O ancestral comum
Qual é o nó mais baixo que está acima do 5 e do 9? Ache os dois caminhos e ande nos dois ao mesmo tempo, enquanto forem iguais:

| Passo | Até o 5 | Até o 9 | |
|---|---|---|---|
| 1 | 7 | 7 | iguais |
| 2 | 2 | 2 | iguais |
| 3 | 5 | 9 | diferentes |

O último igual é a resposta: **2**. Se um dos nós está acima do outro, a resposta é ele mesmo.

Isso só funciona com valores sem repetição. Se houver repetidos, compare os nós, e não os valores.

## Tirar o menor e o maior

Numa árvore de busca, o menor está no fim da descida pela esquerda. Ele não tem filho à esquerda, mas **pode ter à direita**.

Esse filho sobe para o lugar dele. A ordem continua certa: tudo o que está abaixo do menor é maior que ele e menor que o pai dele.

O caso especial é a **raiz** sem filho à esquerda: não há pai para religar. O nosso código evita o `if` guardando o endereço do ponteiro que leva ao nó, e não o do pai. Esse ponteiro pode ser o de um pai ou o da própria raiz.

O maior é o mesmo, com os lados trocados.

### Tirar um nó com dois filhos
Com `tirarMaior`, a remoção mais difícil fica curta:
1. tire o maior da **esquerda**;
2. ponha o valor dele no lugar do nó.

Ele é maior que todos os outros da esquerda e menor que todos da direita. O menor da direita também serviria, e é o que Estrutura de Dados I usa.

A [demonstração](/laboratorio/arvores-mudar-medir-achar) mostra cada uma dessas operações, passo a passo.

## Para conferir se entendeu
1. Uma árvore só com a raiz fica diferente depois de espelhada?
2. Na árvore do exemplo, qual é o ancestral comum do 4 e do 1?
3. Por que o menor de uma árvore de busca nunca tem filho à esquerda?

<details>
<summary>Respostas</summary>

1. Não. Os dois filhos são vazios, e trocá-los não muda nada.
2. O 4. Ele está acima do 1, e os caminhos 7, 4 e 7, 4, 1 são iguais até ele.
3. Porque esse filho seria menor que ele, e então ele não seria o menor.

</details>
