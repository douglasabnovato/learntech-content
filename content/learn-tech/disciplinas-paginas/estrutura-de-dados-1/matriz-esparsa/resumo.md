# Matrizes e matriz esparsa

## A ideia do capítulo em quatro linhas
- A memória é uma fila de posições. Toda matriz precisa virar uma fila.
- A pergunta é sempre a mesma: **dado o par (i, j), em que posição k o valor está?**
- Quando os zeros têm lugar fixo, uma fórmula responde, e os zeros não ocupam memória.
- Quando os zeros estão em qualquer lugar, guardamos o endereço junto com o valor: é a matriz esparsa.

Todos os índices começam em 0, como em C e C++.

## Introdução
Na matemática, matriz tem linhas e colunas. Em computação, o nome também vale para uma dimensão (o vetor) ou para três ou mais.

O tamanho cresce depressa. Uma matriz de 3.000 × 3.000 com valores `float`, de 4 bytes, ocupa 36 milhões de bytes. Se só a diagonal tiver valores, 3.000 deles bastam: 12 mil bytes. O capítulo mostra como chegar a essa economia sem que quem usa a matriz perceba a diferença.

É aí que entra o **TAD** (tipo abstrato de dados). Quem usa chama `consultar(i, j)` e `atribuir(i, j, valor)`. Como os valores ficam guardados é assunto interno, e pode mudar sem quebrar o programa.

## Matriz Unidimensional ou Vetor
O TAD Vetor guarda duas coisas: o tamanho `n` e o endereço dos `n` valores. São quatro operações:

| Operação | O que faz |
|---|---|
| construtor | reserva a memória, com o tamanho decidido enquanto o programa roda |
| consultar | confere o índice e devolve o valor |
| atribuir | confere o índice e troca o valor |
| destrutor | devolve a memória |

Conferir o índice não é detalhe. O C++ não avisa quando um programa lê ou grava fora do vetor: ele pode estragar outro dado e só falhar bem depois.

### Vetor com índices flexíveis
Às vezes o índice natural não começa em 0. Temperaturas medidas de −10 a 45 graus pedem um vetor com índice de −10 a 45.

A solução é um deslocamento. Com limites `c` e `f`:
- o tamanho é `n = f − c + 1`;
- a posição real é `k = indice − c`.

No exemplo, são 56 posições, e o índice −10 cai em `k = 0`. O índice 0 cai em `k = 10`.

## Matrizes com mais de uma Dimensão
A primeira forma de guardar uma matriz é o **vetor de vetores**: um vetor de ponteiros, em que cada ponteiro leva a uma linha.

- **Vantagem:** a escrita `mat[i][j]` é direta, e cada linha pode ter um tamanho diferente. Numa triangular, isso evita guardar os zeros.
- **Custo:** são várias reservas de memória, uma por linha, mais o vetor de ponteiros.
- **Cuidado:** a devolução segue a ordem inversa. Primeiro as linhas, depois o vetor de ponteiros. Se o vetor de ponteiros sair antes, os endereços das linhas se perdem.

## Representação Linear de Matrizes
A segunda forma usa um vetor só, com as linhas em sequência. Para uma matriz de `m` linhas e `n` colunas:

**k = n · i + j**

A leitura é simples: antes da linha `i` existem `i` linhas completas, com `n` valores cada. Depois, basta andar `j` posições.

Exemplo com 3 linhas e 5 colunas: o elemento (2, 1) está em `k = 5 · 2 + 1 = 11`. No caminho de volta, `i` é a divisão inteira de 11 por 5, que dá 2, e `j` é o resto, que dá 1.

O erro mais comum é multiplicar pelo número de **linhas**. Numa matriz quadrada, o erro nem aparece. Por isso vale testar sempre com uma matriz retangular.

### Matriz com índices flexíveis
Junta as duas ideias. Com linhas de `c1` a `f1` e colunas de `c2` a `f2`:

**k = n · (i − c1) + (j − c2)**, com `n = f2 − c2 + 1`

## Casos Especiais de Matrizes
Aqui os zeros têm lugar conhecido. Para cada caso, o método tem três passos:
1. escolher **quais** valores guardar e em que ordem;
2. calcular **quantos** são, para dimensionar o vetor;
3. achar a fórmula que leva de (i, j) a **k**.

Uma regra vale para todos: consultar uma posição de zero fixo devolve 0 sem tocar no vetor, e atribuir ali um valor diferente de zero é um erro.

| Matriz de ordem n | Condição para guardar | Quantos valores | k |
|---|---|---|---|
| Diagonal | i = j | n | i |
| Triangular inferior | i ≥ j | n(n + 1)/2 | i(i + 1)/2 + j |
| Simétrica | i ≥ j | n(n + 1)/2 | a mesma, trocando i e j quando i < j |
| Antissimétrica | i > j | n(n − 1)/2 | i(i − 1)/2 + j |
| Tridiagonal, por linha | i e j diferem em no máximo 1 | 3n − 2 | 2i + j |

As fórmulas do triângulo, da antissimétrica e da tridiagonal têm teste: de ordem 1 a 12, cada posição recebe um `k` só dela, e não sobra lugar no vetor.

### Matriz Diagonal
Só a diagonal principal tem valores, então o vetor é a própria diagonal. Se a matriz não for quadrada, o tamanho é o menor entre linhas e colunas.

### Matriz Triangular
Na inferior, tudo acima da diagonal é zero. A linha 0 tem 1 valor, a linha 1 tem 2, e assim por diante. Antes da linha `i` já passaram `1 + 2 + … + i = i(i + 1)/2` valores. Somando `j`, chegamos ao elemento.

Exemplo de ordem 4: o elemento (3, 1) está em `3 · 4 / 2 + 1 = 7`.

Na superior, as linhas encolhem. Contando os valores das linhas anteriores, a fórmula fica `k = i·n − i(i − 1)/2 + (j − i)`.

### Matriz Simétrica
Cada valor fora da diagonal aparece duas vezes, pois `M[i, j] = M[j, i]`. Guardamos só o triângulo inferior. Quando o pedido vem do triângulo de cima, trocamos `i` por `j`.

### Matriz Antissimétrica
Aqui `M[i, j] = −M[j, i]`. Na diagonal, um número teria de ser igual ao seu oposto, e só o zero é assim. A diagonal nem precisa ser guardada. A tabela conta sem ela: n(n − 1)/2. Uma classe que reaproveita a triangular guarda esses zeros: gasta n posições a mais e, em troca, o código fica menor. No triângulo de cima, trocamos os índices **e** o sinal, tanto na consulta quanto na atribuição.

### Matriz Tridiagonal
Os valores ficam na diagonal principal e nas duas vizinhas. Há duas formas de guardar:
- **por linha**, com `k = 2i + j`: valores vizinhos na matriz ficam próximos na memória;
- **por diagonal**, com três vetores: útil quando a conta percorre uma diagonal inteira.

As duas guardam os mesmos 3n − 2 valores.

### Matriz Faixa
É a forma geral dos casos anteriores: há valores na diagonal, em `p − 1` paralelas abaixo dela e em `q − 1` paralelas acima.

| Caso | p | q |
|---|---|---|
| Diagonal | 1 | 1 |
| Tridiagonal | 2 | 2 |
| Triangular inferior de ordem n | n | 1 |
| Triangular superior de ordem n | 1 | n |

Uma solução simples guarda todas as linhas com a mesma largura, `p + q − 1`:

**k = i · (p + q − 1) + (j − i + p − 1)**

Algumas posições sobram nas pontas, e em troca a fórmula não tem exceções. Quando a faixa é estreita, a sobra é pequena.

## Matrizes Esparsas
Agora há muitos zeros, mas em lugares quaisquer. Nenhuma fórmula diz onde eles estão. A saída é guardar cada valor junto com o seu endereço.

### Matriz Esparsa Unidimensional
Um vetor esparso pode ser guardado como:
- **dois vetores paralelos**, um de índices e um de valores. "Paralelos" quer dizer que o mesmo `k` vale nos dois: `indice[k]` e `valor[k]` são do mesmo elemento;
- **um vetor de registros**, em que cada registro tem o índice e o valor.

A segunda forma tem uma vantagem prática: ao mover um elemento, índice e valor andam juntos, e não há como esquecer um deles.

Manter os índices em ordem crescente ajuda em tudo: a busca pode ser binária, a impressão segue a ordem natural e comparar dois vetores fica simples. A ordem tem um preço, que é deslocar elementos ao inserir ou remover.

Se o vetor tiver tamanho fixo, é preciso reservar uma **folga** para as inserções.

A atribuição tem quatro casos. É o ponto que mais causa erro:

| A posição já está guardada? | Valor novo | O que fazer |
|---|---|---|
| sim | diferente de zero | trocar o valor |
| sim | zero | remover e fechar o espaço |
| não | diferente de zero | abrir espaço no lugar certo e inserir |
| não | zero | nada |

### Matriz Esparsa Multidimensional
Com duas dimensões, o endereço tem linha e coluna. São **três vetores paralelos**, em que `linha[k]`, `coluna[k]` e `valor[k]` formam a mesma tripla, ou um vetor de **triplas**. A ordem é a da leitura: primeiro a linha e, dentro da mesma linha, a coluna.

A comparação entre pares merece atenção. O par (a, b) vem antes de (i, j) quando:

**a < i, ou então a = i e b < j**

Exigir `a < i` **e** `b < j` ao mesmo tempo parece igual, mas está errado: (1, 5) vem antes de (2, 0), embora 5 não seja menor que 0.

Veja o estrago numa matriz 3 × 3 com 5 em (0, 2) e 7 em (1, 1). Um programa com a comparação errada insere 4 em (2, 0):

| k | 0 | 1 | 2 |
|---|---|---|---|
| ordem certa | (0, 2) | (1, 1) | (2, 0) |
| com a comparação errada | **(2, 0)** | (0, 2) | (1, 1) |

A impressão anda pelas posições da matriz e espera cada tripla na sua vez. Ela só encontra o 4, no fim: o 5 e o 7 somem.

A [demonstração](/laboratorio/matriz-esparsa) mostra a busca, a inserção e a remoção passo a passo.

### Quando a esparsa compensa
Com `int` e `float` de 4 bytes, cada valor guardado custa 12 bytes: linha, coluna e valor. Na matriz cheia, custa 4. A esparsa só ocupa menos memória quando **menos de um terço** das posições tem valor.

Um caso em que não compensa: uma matriz 4 × 5 com 9 valores. Cheia, ocupa 80 bytes. Esparsa, 108.

| \ | Matriz cheia | Três vetores em ordem |
|---|---|---|
| Consultar | direto, uma conta | busca binária: até 10 comparações em mil valores |
| Trocar um valor | direto | a busca e a troca |
| Inserir ou remover | direto | a busca e o deslocamento dos seguintes |
| Percorrer só os valores não nulos | passa por todos os zeros | passa só por eles |

## Para conferir se entendeu
1. Por que testar a fórmula `k = n·i + j` só com matrizes quadradas é arriscado?
2. Numa triangular inferior de ordem 5, em que `k` está o elemento (4, 2)?
3. Uma matriz 100 × 100 tem 4.000 valores não nulos. Vale usar três vetores?

<details>
<summary>Respostas</summary>

1. Porque trocar o número de colunas pelo de linhas dá o mesmo resultado, e o erro passa.
2. `4 · 5 / 2 + 2 = 12`.
3. Em memória, não. A esparsa ocuparia 48.000 bytes, e a cheia, 40.000. São 40% de posições ocupadas, mais que um terço.

</details>
