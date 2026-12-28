# Listas

## A ideia do capítulo em quatro linhas
- Uma lista guarda valores **em ordem**: há um primeiro, um último, e cada um dos outros tem um vizinho de cada lado.
- Na lista **contígua**, a ordem é a posição na memória. Achar pelo número é direto, mas inserir no meio move valores.
- Na lista **encadeada**, a ordem está em ponteiros. Inserir muda poucas setas, mas é preciso caminhar até o lugar.
- Nenhuma é melhor sempre. Depende da operação que você mais faz.

## Listas
Pense numa fila de pessoas. Há duas formas de guardar a ordem:
- **cadeiras numeradas:** a pessoa da cadeira 5 é a quinta. Para alguém entrar no meio, todos dali em diante mudam de cadeira;
- **cada um decora quem vem depois:** as pessoas podem estar em qualquer canto da sala. Para alguém entrar no meio, só duas informações mudam.

A primeira é a lista contígua. A segunda é a encadeada.

### Operações
Criar, consultar, alterar, inserir, remover, buscar, contar, juntar duas listas e destruir. As operações são as mesmas nas duas formas. O que muda é o custo de cada uma.

Neste capítulo, as posições começam em **0**.

## Listas Contíguas
Os valores ficam num vetor, em casas vizinhas. Além do vetor, a lista guarda **quantas** casas estão em uso, porque a capacidade costuma ser maior.

```
casas:     12  30  47  51  –  –
posição:    0   1   2   3  4  5
quantos: 4      capacidade: 6
```

**Inserir** na posição k move os valores de k em diante uma casa para a direita. É preciso começar **pelo fim**: começando pela frente, cada valor apagaria o seguinte.

**Remover** a posição k move os seguintes para a esquerda. Aqui se começa **pela frente**.

Numa lista com 1.000 valores, inserir no começo move os 1.000, e inserir no fim não move nenhum.

### E quando o vetor enche?
A saída comum é criar um vetor com o **dobro** do tamanho e copiar tudo. Uma inserção dessas é cara, mas é rara. Somando tudo, inserir no fim continua barato **em média**.

## Listas Encadeadas
Cada valor mora num **nó**, junto com o endereço do próximo nó. O nó é criado quando o valor chega e devolvido quando ele sai. A lista cresce sem copiar nada, até acabar a memória.

### Lista Simplesmente Encadeada
A lista precisa saber só onde está o **primeiro** nó. O último aponta para `nullptr`, que quer dizer "não há próximo". Se o primeiro é `nullptr`, a lista está vazia.

```
primeiro → [12] → [30] → [47] → nada
```

Para percorrer, siga as setas:

```cpp
for (No* p = primeiro; p != nullptr; p = p->prox) { /* usa p->valor */ }
```

**Inserir depois de p** muda duas setas, nesta ordem:
1. o nó novo aponta para o próximo de p;
2. p aponta para o nó novo.

Na ordem trocada, o resto da lista se perde. É a cena "Erro: mudar as setas na ordem trocada", da [demonstração](/laboratorio/listas).

**Remover** exige parar no nó **anterior** ao que vai sair, porque é a seta dele que muda. Guarde o endereço do alvo antes de mudar a seta: sem ele, não dá para devolver a memória.

**O caso especial do começo.** Ao inserir ou remover na posição 0, a seta que muda não está num nó: é o próprio campo `primeiro`. Há duas saídas:
- tratar o começo com um `if`;
- guardar o endereço **da seta** que vai mudar, seja ela qual for. É um ponteiro para ponteiro, `No**`.

**No destrutor,** guarde o próximo antes de devolver o nó. Depois do `delete`, ler `p->prox` é um erro.

### Lista com Descritor
Contar os nós ou chegar ao último exige percorrer tudo. O **descritor** guarda essas respostas prontas:

| Campo | O que fica barato |
|---|---|
| `primeiro` | inserir e remover no começo |
| `ultimo` | inserir no fim e juntar duas listas |
| `quantos` | saber o tamanho |

O preço é manter os campos certos em **toda** operação. O esquecimento mais comum é remover o último nó e deixar `ultimo` apontando para memória devolvida.

Remover o **último** continua caro na lista simples, mesmo com descritor: falta saber quem vem antes dele.

### Lista Duplamente Encadeada
Cada nó guarda dois endereços: o do próximo e o do **anterior**. Com isso:
- dá para andar nos dois sentidos;
- quem tem o endereço de um nó consegue removê-lo sem procurar o anterior;
- remover o último fica barato.

O preço é um ponteiro a mais por nó e mais setas para acertar: inserir entre dois nós muda quatro.

### Lista Circular
O último nó aponta para o primeiro, e não para `nullptr`. Serve quando não existe um fim de verdade, como a vez dos jogadores numa mesa.

O cuidado é saber quando parar. O laço não encontra mais `nullptr`: ele termina ao **voltar ao ponto de partida**.

**Uma ideia que simplifica:** colocar no círculo um nó de apoio, sem valor. A lista vazia é o nó de apoio apontando para si mesmo. Todo nó passa a ter dois vizinhos, e somem os casos especiais do começo e do fim.

## Quanto custa cada operação
Numa lista com n valores:

| Operação | Contígua | Encadeada com descritor | Dupla com descritor |
|---|---|---|---|
| Consultar a posição k | O(1) | O(k) | O(k), ou pelo lado mais perto |
| Buscar um valor | O(n) | O(n) | O(n) |
| Buscar com a lista em ordem | O(log n) | O(n) | O(n) |
| Inserir no começo | O(n) | O(1) | O(1) |
| Inserir no fim | O(1) em média | O(1) | O(1) |
| Remover do começo | O(n) | O(1) | O(1) |
| Remover do fim | O(1) | O(n) | O(1) |
| Inserir depois de um nó já conhecido | O(n) | O(1) | O(1) |

**Cuidado com a última linha.** O O(1) vale para quem **já está** no lugar. Se for preciso procurar, a procura custa O(n) e domina a conta.

**A tabela não mostra tudo.** Casas vizinhas costumam ser lidas mais depressa pelo processador do que nós espalhados. Por isso, com poucos valores, a contígua pode ganhar até onde a tabela diz que perde. Na dúvida, meça.

## Aplicações
| Situação | Lista que combina |
|---|---|
| Notas de uma turma, consultadas pelo número | contígua |
| Histórico em que só se acrescenta no começo | simplesmente encadeada |
| Desfazer e refazer, andando para trás e para a frente | dupla |
| A vez de cada jogador | circular |

Outros exemplos, com fontes, estão nos usos práticos, no fim desta página.

## Para conferir se entendeu
1. Numa lista contígua com 10 valores, quantos se movem ao inserir na posição 7?
2. Por que o descritor não resolve a remoção do último nó na lista simples?
3. Numa lista circular sem nó de apoio, com um nó só, para onde ele aponta?

<details>
<summary>Respostas</summary>

1. 3: os das posições 7, 8 e 9.
2. Porque o penúltimo precisa passar a apontar para `nullptr`, e a única forma de achá-lo é percorrer a lista.
3. Para ele mesmo.

</details>
