# Quicksort e Timsort: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Quicksort

### 1. Uma partição
**Enunciado.** Parta 6, 2, 9, 4, 7, 1 com o pivô do meio. A posição do meio é `ini + (fim - ini) / 2`.

**Resolução.** De 0 a 5, o meio é a posição 2. O pivô é o 9.

| Momento | `i` para em | `j` para em | Vetor |
|---|---|---|---|
| 1 | posição 2, o 9 | posição 5, o 1 | troca: 6, 2, 1, 4, 7, 9 |
| 2 | posição 5, o 9 | posição 4, o 7 | `i` passou de `j`: fim |

**Resposta:** devolve 4. As partes são 6, 2, 1, 4, 7 e 9. O 9 é o maior valor: foi um pivô ruim.

### 2. Todos iguais
**Enunciado.** Parta 5, 5, 5, 5. Quantas trocas acontecem? Elas servem para alguma coisa?

**Resolução.** `i` e `j` param em todos. Trocam as posições 0 e 3, depois 1 e 2, e se cruzam. A função devolve 1.

**Resposta:** 2 trocas de valores iguais. O ganho é a divisão em 2 e 2. Se os índices não parassem nos iguais, não haveria nada para segurar `i` dentro do vetor.

### 3. O valor em `j`
**Enunciado.** Um programa chama `ordenar(v, ini, j - 1)` em vez de `ordenar(v, ini, j)`, achando que a posição `j` já está pronta. Mostre um vetor em que ele erra.

**Resolução.** Com 2, 3, 1, o pivô é o 3. `i` para no 3, `j` para no 1, e a troca dá 2, 1, 3. A função devolve 1.

A primeira parte é 2, 1, e o valor em `j` é o 1, que ainda não está no lugar.

**Resposta:** 2, 3, 1. O programa deixaria 2, 1, 3.

### 4. As chamadas abertas
**Enunciado.** Por que, com 1 milhão de valores, o nosso Quicksort nunca abre mais de 20 chamadas dentro da primeira?

**Resolução.** A chamada recursiva fica com a menor parte, que tem no máximo metade dos valores. Uma chamada dentro da outra recebe, no máximo, 500 mil, 250 mil, 125 mil… Depois de 19 metades, sobra 1.

**Resposta:** porque a parte cai pela metade a cada chamada, e 2²⁰ já passa de 1 milhão. A parte maior fica no laço, que não abre chamada.

### 5. Mediana de três
**Enunciado.** Outra escolha comum de pivô é a **mediana de três**: entre o primeiro, o do meio e o último, usa-se o valor que fica no centro. Qual seria o pivô em 6, 2, 9, 4, 7, 1?

**Resolução.** Os três são 6, 9 e 1. Em ordem: 1, 6, 9.

**Resposta:** o 6. Ele divide melhor que o 9 do exercício 1: três valores são menores que ele, e dois são maiores. O pior caso fica mais raro, mas ainda existe.

## Estabilidade

### 6. Duas ordenações seguidas
**Enunciado.** Uma lista de pedidos está em ordem de data. O programa ordena por cidade e espera ver as datas em ordem dentro de cada cidade. Que método serve?

**Resposta:** um método estável, como o Timsort. Para ele, dois pedidos da mesma cidade são iguais, e continuam na ordem em que estavam: a de data. O Quicksort pode embaralhar essas datas.

### 7. Um caso pequeno
**Enunciado.** Ordene 5a, 5b, 2 com o Quicksort. As letras não entram na comparação.

**Resolução.** O pivô é o 5b. `i` para no 5a, `j` para no 2, e os dois trocam: 2, 5b, 5a. As próximas partições não desfazem isso.

**Resposta:** 2, 5b, 5a. Os iguais trocaram de ordem.

## Timsort

### 8. Achar as sequências
**Enunciado.** Separe 3, 5, 5, 8, 6, 2, 4 em sequências, sem tamanho mínimo.

**Resolução.**

| Começa em | Anda até | Sequência | Depois de virar |
|---|---|---|---|
| 3 | 8 | 3, 5, 5, 8 | não vira |
| 6 | 2 | 6, 2 | 2, 6 |
| 4 | o fim | 4 | não vira |

**Resposta:** 3 trechos, com 4, 2 e 1 valores. Função `acharSequencia`.

### 9. O tamanho mínimo
**Enunciado.** Siga `minimoPara(1000)`. Quantos trechos saem, se nenhum passar do mínimo?

**Resolução.** Divide por 2 enquanto for 64 ou mais, e anota se alguma divisão deixou resto.

| `n` | Resto |
|---|---|
| 1.000 | não |
| 500 | não |
| 250 | não |
| 125 | sim |
| 62 | para |

**Resposta:** 62 + 1 = **63**. São 15 trechos de 63 e um de 55: 16 trechos, uma potência de 2.

### 10. Completar
**Enunciado.** O mínimo é 4, e o vetor é 4, 7, 5, 1, 9. Como fica o primeiro trecho?

**Resolução.** A sequência é 4, 7. Faltam 2 valores.
- O 5 entra antes do 7: 4, 5, 7.
- O 1 entra no começo: 1, 4, 5, 7.

**Resposta:** 1, 4, 5, 7. O 9 fica para a próxima busca, mesmo que coubesse na ordem.

### 11. Juntar
**Enunciado.** Junte 3, 6, 8 com 2, 6, 9, copiando o lado esquerdo. Quantas comparações? De onde sai o primeiro 6?

**Resolução.**

| Compara | Sai | De onde |
|---|---|---|
| 3 e 2 | 2 | direita |
| 3 e 6 | 3 | cópia |
| 6 e 6 | 6 | cópia, por causa do empate |
| 8 e 6 | 6 | direita |
| 8 e 9 | 8 | cópia |

**Resposta:** 5 comparações, e o primeiro 6 sai da cópia. O 9 já estava no lugar.

### 12. A regra que falha mais abaixo
**Enunciado.** A pilha tem trechos de 14, 10, 3 e 2, e a regra vale. Chega um de 4. O que acontece se o programa conferir só os três do topo? E se conferir também os três seguintes?

**Resolução.** Os três do topo são 3, 2 e 4. Como 3 não é maior que 2 + 4, a regra falha. Entre os vizinhos do 2, o menor é o 3: juntam-se 3 e 2, e a pilha fica 14, 10, 5, 4.

Agora, no topo, 10 é maior que 5 + 4, e 5 é maior que 4. Tudo parece certo. Mas, mais abaixo, 14 não é maior que 10 + 5.

**Resposta:** conferindo só o topo, a pilha fica 14, 10, 5, 4, com a regra quebrada no fundo. Conferindo um nível a mais, as junções continuam: 5 e 4, 10 e 9, 14 e 19. Sobra um trecho de 33. Função `arrumar`.

### 13. Escolher
**Enunciado.** Que método deste capítulo combina com cada caso?
- a) um arquivo de 50 mil linhas em ordem, com 20 linhas novas no fim;
- b) um milhão de números sorteados, num aparelho com pouca memória livre;
- c) uma lista de alunos por nota, em que os empates devem seguir a ordem alfabética que já existe.

**Resposta.**
- **a)** Timsort: ele acha o trecho grande e só encaixa o resto.
- **b)** Quicksort: ordena no próprio vetor.
- **c)** Timsort: é estável.
