# Quicksort e Timsort

**Antes de começar:** a bolha, a seleção, a inserção e o Shell estão no [capítulo 11 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/introducao-a-ordenacao). Partir no meio e intercalar está no [capítulo 4 de Laboratório de Programação II](/disciplinas/laboratorio-de-programacao-2/listas-partir-e-ordenar). Este capítulo usa essas ideias sem repetir.

## A ideia do capítulo em quatro linhas
- O Quicksort separa os menores dos maiores, e depois não precisa juntar nada.
- Ele depende do pivô: um pivô ruim em cada parte deixa o método lento.
- O Timsort procura pedaços que já estão em ordem e só junta esses pedaços.
- Ele é estável, e o Quicksort não é.

## Quicksort

### Partir em volta de um pivô
O **pivô** é um valor do próprio vetor, usado como fronteira. Com 7, 2, 9, 5, 4, 8, 3 e o pivô 5:

1. `i` vem do começo e para no primeiro valor que não é menor que o pivô: o 7.
2. `j` vem do fim e para no primeiro que não é maior: o 3.
3. Os dois estão do lado errado: troca.
4. Repete até os índices se encontrarem.

Sobram duas partes, 3, 2, 4, 5 e 9, 8, 7. Nenhum valor da primeira é maior que um da segunda. Dentro de cada parte, a ordem ainda não importa.

A função devolve `j`, o fim da primeira parte. **O valor em `j` pode não estar no lugar definitivo.** Por isso, ele continua na primeira parte.

### Partir de novo
Cada parte é um problema menor, e o método se repete nela. Uma parte com 1 valor está pronta. Quando todas chegam a 1, o vetor está em ordem.

Compare com intercalar: lá, partir é fácil, e o trabalho está em juntar. Aqui, o trabalho está em partir, e não há o que juntar. Tudo acontece no próprio vetor, sem um segundo.

### Parar nos iguais
Parece desperdício parar em `i` quando o valor é igual ao pivô. Há dois motivos:
- **segurança:** o próprio pivô serve de barreira. Com `<=`, `i` pode passar do fim do vetor;
- **equilíbrio:** com muitos iguais, as trocas a mais mantêm as duas partes do mesmo tamanho.

### A escolha do pivô
O melhor pivô divide a parte ao meio. O pior é o menor ou o maior valor: ele separa só 1.

Pegar sempre o primeiro valor cria uma armadilha: num vetor **que já está em ordem**, ele é sempre o menor.

| Comparações para 1.000 valores | Pivô no meio | Pivô no primeiro |
|---|---|---|
| já em ordem | 10.975 | 501.498 |
| ao contrário | 10.976 | 501.998 |
| sorteados | cerca de 14 mil | cerca de 16 mil |

O meio resolve esses casos comuns, mas **não acaba com o pior caso**: alguém ainda pode montar um vetor em que o meio seja sempre ruim. O custo é da ordem de n log n quase sempre, e de n² no pior caso.

### A pilha
Com partes desiguais, a recursão poderia abrir uma chamada para cada valor. O nosso código evita isso: a chamada recursiva fica com a **menor** parte, e o laço continua na maior. A menor tem no máximo metade. Assim, 1 milhão de valores não passa de 20 chamadas dentro da primeira.

## Estabilidade

Um método é **estável** quando valores iguais mantêm a ordem em que estavam. Com números soltos, não faz diferença. Com fichas, faz: uma lista em ordem de data, ordenada depois por cidade, deveria manter as datas em ordem dentro de cada cidade.

O Quicksort troca valores de longe, e um deles pode pular por cima de um igual. Ele não é estável.

## Timsort

O Timsort foi criado em 2002, por Tim Peters, para a linguagem Python. A ideia é que dados de verdade raramente estão embaralhados por inteiro.

### Achar as sequências
Da esquerda para a direita, ele anda enquanto a ordem se mantém:

| O vetor | O que faz |
|---|---|
| não desce: 3, 5, 5, 8 | está pronto |
| só desce: 9, 6, 2 | vira ao contrário |

Na descida, os iguais **quebram** a sequência. Virar 5a, 5b, 3 poria o 5b antes do 5a. O Python de hoje aceita iguais também na descida, com um cuidado a mais para não trocar a ordem deles.

### Completar os trechos curtos
Muitos trechos de 2 ou 3 valores dariam muitas junções. Cada trecho tem um tamanho mínimo, de 32 a 64, conforme o tamanho do vetor. Com menos de 64 valores, o vetor inteiro vira um trecho só. O que falta entra por **inserção**, que é rápida em trechos pequenos.

O mínimo é escolhido para que a quantidade de trechos fique perto de uma potência de 2. Assim, as junções são entre tamanhos parecidos. Com 1.000 valores, o mínimo é 63, e dá 16 trechos.

### Juntar
É a intercalação, com uma economia: só um dos lados vai para um vetor à parte. O nosso código copia sempre o esquerdo. O Timsort completo copia o menor.

No empate, sai primeiro o do lado esquerdo. É isso que mantém o método estável.

### Que trechos juntar primeiro
Juntar 1.000 com 2 percorre quase tudo para encaixar 2 valores. Os tamanhos ficam numa pilha, com uma regra. Do fundo para o topo, cada trecho deve ser:
- maior que a soma dos dois seguintes;
- maior que o seguinte.

Quando a regra falha, dois vizinhos são juntados, até ela valer de novo. Conferir só o topo não basta: uma junção pode estragar a regra **mais abaixo**. Esse descuido já esteve em bibliotecas famosas, como mostram os [usos práticos](#usos-praticos-e-fontes).

O Python de hoje troca essa regra por outra, chamada *powersort*. O resto da ideia é o mesmo.

### Quanto custa
| Comparações para 1.000 valores | Quicksort, pivô no meio | nosso Timsort |
|---|---|---|
| já em ordem | 10.975 | **999** |
| ao contrário | 10.976 | **999** |
| 990 em ordem e 10 sorteados no fim | cerca de 12 mil | menos de 2 mil |
| sorteados | **cerca de 14 mil** | cerca de 20 mil |

Num vetor em ordem, o Timsort só confirma: n − 1 comparações. Com valores sorteados, a nossa versão compara mais que o Quicksort. A versão completa compara menos que ela, porque procura o lugar de cada inserção por busca binária.

## Qual escolher

| Situação | Método |
|---|---|
| a ordem entre iguais importa | Timsort |
| os dados chegam quase em ordem | Timsort |
| números soltos, com pouca memória livre | Quicksort |
| alguém de fora escolhe os dados e pode querer travar o programa | não use este Quicksort: o pior caso dele é lento |

Na prática, use a ordenação da linguagem. Saber como ela funciona ajuda a entender o que ela promete.

A [demonstração](/laboratorio/quicksort-e-timsort) mostra cada uma dessas etapas, passo a passo.

**Fonte sobre o Timsort do Python:** [listsort.txt](https://github.com/python/cpython/blob/main/Objects/listsort.txt), a explicação que acompanha o código.

## Para conferir se entendeu
1. Num vetor em ordem, com o pivô no primeiro valor, quantos valores cada partição separa?
2. Por que o Quicksort não tem uma etapa de juntar?
3. No vetor 8, 8, 4, 1, quais são as sequências?

<details>
<summary>Respostas</summary>

1. Só 1. São quase n partições, e o custo cresce com n².
2. Porque, depois de partir, tudo o que está à esquerda já pode ficar antes do que está à direita.
3. 8, 8 e depois 4, 1. O 4 desce, mas a primeira já tinha começado com um empate, que conta como "não desce".

</details>
