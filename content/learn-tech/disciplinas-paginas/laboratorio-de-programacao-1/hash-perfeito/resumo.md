# Hash perfeito

Numa [tabela hash](/disciplinas/estrutura-de-dados-2/hashing-funcoes-e-colisoes), uma conta feita com a chave diz em que lugar do vetor ela fica. Quando duas chaves caem no mesmo lugar, há uma **colisão**, e a tabela comum precisa procurar outro lugar ou fazer uma fila ali. Este capítulo mostra como não ter nenhuma.

## A ideia do capítulo em quatro linhas
- Quando as chaves são conhecidas e não mudam, dá para **escolher** uma função sem nenhuma colisão.
- Essa função é um **hash perfeito**. A busca olha um lugar só, sempre.
- Para achar a função, o programa tenta uma, confere e, se não serviu, tenta outra.
- O trabalho é todo antes. Chave nova pode pedir uma função nova.

## Quando as chaves não mudam
As palavras de uma linguagem de programação, os códigos dos estados e os nomes dos meses são listas prontas. O programa procura nelas milhões de vezes e quase nunca muda nada.

Numa tabela hash comum, algumas buscas passam por várias chaves. Aqui, dá para fazer melhor: gastar um tempo uma vez, antes, e nunca mais tratar uma colisão.

| Nome | O que garante |
|---|---|
| hash comum | poucas colisões, em média |
| hash perfeito | nenhuma colisão entre as chaves da lista |
| hash perfeito **mínimo** | nenhuma colisão e nenhum lugar sobrando |

## Tentar até achar

### Uma família de funções
Uma função só pode dar azar. Por isso, usamos uma conta com um número que pode mudar, o multiplicador `a`:
```c
a * chave % PRIMO % m
```
Aqui, `m` é o número de lugares. Cada valor de `a` espalha as chaves de um jeito.

O primo precisa ser **maior que todas as chaves**. Assim, depois do primeiro resto, duas chaves diferentes ainda são diferentes. Só o segundo resto pode juntá-las.

Sem o primo, trocar o `a` não ajudaria. Com 5 lugares, o 7 e o 12 deixam o mesmo resto, e 7a e 12a também, com qualquer `a`.

### O laço
1. Limpe a tabela.
2. Ponha cada chave no lugar que a conta der.
3. Se o lugar já tem dono, desista deste `a` e tente o seguinte.

O programa `procura.c` faz isso. Ele tem um limite de tentativas, porque pode não existir um `a` que sirva. E recusa chaves repetidas: iguais, elas vão juntas com qualquer conta.

## Quanto espaço é preciso
A chance de ninguém colidir, com as chaves caindo em lugares sorteados:

| Chaves | Em n lugares | Em 10 × n | Em n × n |
|---|---|---|---|
| 10 | 0,04% | 62,82% | 62,82% |
| 23 | quase 0 | 32,05% | 61,56% |
| 1.000 | quase 0 | quase 0 | 60,67% |

Com n × n lugares, a chance passa de 50% para qualquer n. Então, em média, bastam perto de duas tentativas. O programa `chance.c` faz a conta.

O problema é o espaço. Mil chaves pediriam 1 milhão de lugares.

## Dois níveis
A saída é aceitar as colisões na primeira conta e resolver cada grupo em separado:

1. **Primeiro nível:** separe as n chaves em n grupos. Colidir aqui só forma um grupo.
2. **Segundo nível:** um grupo com c chaves ganha c × c lugares só dele, e um multiplicador só dele.

Como os grupos são pequenos, os quadrados também são:

| Chaves no grupo | 1 | 1 | 0 | 2 |
|---|---|---|---|---|
| Lugares | 1 | 1 | 0 | 4 |
| Começa em | 0 | 1 | 2 | 2 |

São 6 lugares para 4 chaves, e não 16. Com um primeiro nível bem espalhado, a soma fica abaixo de 4 × n em mais da metade das tentativas. Se passar disso, tente outro primeiro nível.

A busca faz duas contas, com 4 chaves ou com 4 milhões. Antes da segunda, ela confere se o grupo está vazio, porque não se divide por zero:
```c
int q = posicao(a, x, n);
if (g[q].quantas == 0) return -1;
int h = g[q].comeco + posicao(g[q].a, x, g[q].lugares);
```
O programa `niveis.c` monta os dois níveis e procura.

A conta dos n × n lugares e a dos dois níveis estão demonstradas nas notas de aula de Avrim Blum, da Universidade Carnegie Mellon, em inglês: [Universal and Perfect Hashing](https://www.cs.cmu.edu/~avrim/451f11/lectures/lect1004.pdf).

## A comparação que não pode faltar
A função é perfeita para as chaves da lista. Um valor **de fora** também recebe um lugar, e quase sempre é o de outra chave.

Por isso, a busca sempre termina comparando a chave guardada com a procurada. É uma comparação só, mas sem ela a resposta está errada.

## Com palavras
O programa `palavras.c` reconhece 8 palavras da linguagem C. A conta usa a primeira letra, a última e o tamanho:
```c
((s[0] - 'a') + p * (s[n - 1] - 'a') + n) % LUGARES
```
Com o peso `p` igual a 3 e 15 lugares, nenhuma colide. Com 14, já serviriam outros pesos. Com 8 a 13, nenhum serve para esta conta.

Olhar só duas letras é rápido, mas limita a lista. "for" e "fur" têm a mesma primeira letra, a mesma última e o mesmo tamanho: nenhum peso separa as duas.

## Quando usar

| Situação | O que usar |
|---|---|
| lista fixa, procurada muitas vezes | hash perfeito |
| chaves que entram e saem | tabela hash comum |
| lista de 5 itens | um laço simples |
| precisa da ordem, ou de "quem está entre 10 e 20" | vetor ordenado ou árvore |

A [demonstração](/laboratorio/hash-perfeito) mostra a troca do multiplicador, os dois níveis, a busca e três erros.

## Para conferir se entendeu
1. Por que o hash perfeito não elimina a comparação no fim da busca?
2. Uma lista tem 100 chaves. Quantos lugares o segundo nível pede, no máximo, se aceitarmos até 4 × n?
3. Chegou uma chave nova. O que pode acontecer?

<details>
<summary>Respostas</summary>

1. Porque um valor de fora da lista também recebe um lugar, que pode ser o de outra chave.
2. 400, em vez dos 10.000 de uma tabela só.
3. Ela pode cair num lugar com dono. Aí, é preciso procurar outro multiplicador, pelo menos para o grupo dela.

</details>
