# Listas: partir e ordenar

**Antes de começar:** nó, seta, descritor e o custo de cada operação estão no [capítulo 6 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/listas). Este capítulo não repete essa parte.

## A ideia do capítulo em quatro linhas
- Mudar um nó de lista custa uma seta. Nenhum valor é copiado.
- Dois ponteiros em velocidades diferentes acham o meio numa passada.
- Partir no meio e intercalar ordena uma lista sem nunca saltar para uma posição.
- Toda operação precisa deixar certos os três campos: `primeiro`, `ultimo` e a quantidade.

## Partir

### Num valor
Partir a lista 4, 8, 9, 3, 7 no 9 dá duas listas: 4, 8 e 9, 3, 7.

1. Andar até o 9, guardando **quem vem antes**.
2. A lista nova começa no 9 e termina no antigo último.
3. Cortar: a seta do 8 vira `nullptr`.
4. O 8 passa a ser o último da lista antiga.

Há dois casos especiais:

| Caso | Resultado |
|---|---|
| o valor é o primeiro | ninguém vem antes: a lista antiga fica vazia |
| o valor não existe | nada muda, e a lista nova é vazia |

**Esquecer o corte** é o erro mais perigoso. As duas listas parecem certas, mas dividem nós. No fim, os dois destrutores devolvem os mesmos nós.

### No meio
Uma forma é contar os nós e andar metade. Outra usa **dois ponteiros** e uma passada só:
- `lento` anda de 1 em 1;
- `rapido` anda de 2 em 2.

Quando `rapido` chega ao fim, `lento` está no meio.

O detalhe está na partida. Com `rapido` saindo **um nó à frente**, `lento` para no último nó da primeira metade, que é o lugar do corte:

| Nós | Primeira metade | Segunda metade |
|---|---|---|
| 5 | 3 | 2 |
| 4 | 2 | 2 |
| 2 | 1 | 1 |

Se os dois saíssem juntos, uma lista de 2 nós ficaria com 2 e 0. A ordenação da próxima seção nunca terminaria.

## Ordenar

### Por que não a bolha?
A bolha, do [capítulo 11 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/introducao-a-ordenacao), funciona numa lista: ela só compara vizinhos. Mas faz comparações demais. Já métodos que saltam entre posições, como o Shell, perdem a vantagem, porque chegar à posição k exige andar.

### Partir e intercalar
Este método se chama **Mergesort**, ou ordenação por intercalação:

1. uma lista de 0 ou 1 nó já está em ordem;
2. senão, corte no meio;
3. ordene cada metade, com o mesmo método;
4. intercale as duas.

Ele combina bem com listas, porque cortar e intercalar só andam para a frente. Num vetor, a intercalação comum precisa de um segundo vetor. Na lista, basta mudar as setas.

| Para 1.000 valores | Comparações entre valores |
|---|---|
| bolha, sem parar cedo | 499.500 |
| partir e intercalar | no máximo **8.977** |

A cada nível, as partes caem pela metade: 1.000, 500, 250… São 10 níveis até chegar a 1, e cada nível faz menos de 1.000 comparações.

**A pilha não preocupa.** A altura da recursão cresce com o logaritmo: 100 mil valores pedem 18 chamadas abertas.

### A seta que recebe o próximo
Na intercalação, o primeiro nó costuma pedir um `if`, porque ainda não há lista pronta. O nosso código evita isso guardando o **endereço da seta** que vai receber o próximo nó:

```cpp
No* inicio = nullptr;
No** fim = &inicio;
// a cada volta: *fim = menor;  fim = &menor->prox;
```

No começo, a seta é o próprio `inicio`. Depois, é o `prox` do último nó pronto. A linha que liga é sempre a mesma.

**Empates:** quando os dois valores são iguais, sai primeiro o da primeira metade. Assim, iguais mantêm a ordem em que estavam. O método é **estável**.

### Depois de ordenar
O `primeiro` e o `ultimo` mudaram. O primeiro sai da intercalação. O último precisa ser procurado, com uma passada. Quem esquece só descobre no próximo `anexar`.

## Tirar os repetidos

Com a lista em ordem, os iguais são vizinhos, e uma passada resolve:
- se o seguinte é igual, ele sai, e o ponteiro **fica parado**;
- se é diferente, o ponteiro anda.

Andar sempre é o erro comum: em 8, 8, 8, sobraria um a mais.

Sem ordem, cada valor teria de ser comparado com todos os outros. Para muitos valores, ordenar antes sai mais barato, mas a ordem original se perde.

## A lista tem fim?

Um defeito pode fazer a seta de um nó voltar para trás. Quem percorre a lista nunca mais para, e contar os nós também não funciona.

Os dois ponteiros respondem, agora saindo **juntos** do primeiro nó:
- se `rapido` acha `nullptr`, a lista tem fim;
- se os dois se encontram, há um círculo.

Eles se encontram com certeza. Depois que `lento` entra no círculo, a distância que falta para `rapido` alcançar `lento` diminui 1 a cada passo, até chegar a 0.

A [demonstração](/laboratorio/listas-partir-e-ordenar) mostra as setas em cada uma dessas operações, passo a passo.

## Para conferir se entendeu
1. Numa lista de 6 nós, com `rapido` saindo um à frente, onde `lento` para?
2. Depois de `partirEm`, por que `ultimo` da lista antiga precisa mudar?
3. A lista 3, 5, 3 passou por `tirarRepetidos` sem ser ordenada antes. O que sobra?

<details>
<summary>Respostas</summary>

1. No terceiro nó. Ficam 3 de cada lado.
2. Porque o antigo último foi para a lista nova. Sem mudar, o próximo `anexar` ligaria o nó novo na lista errada.
3. 3, 5, 3. Os iguais não são vizinhos, e a função não os vê.

</details>
