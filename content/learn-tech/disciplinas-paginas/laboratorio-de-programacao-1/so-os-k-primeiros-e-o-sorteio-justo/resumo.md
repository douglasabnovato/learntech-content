# Só os k primeiros e o sorteio justo

Antes deste capítulo, leia [Maior e menor](/disciplinas/laboratorio-de-programacao-1/maior-e-menor) e [estruturas](/disciplinas/algoritmos/estruturas).

## A ideia do capítulo em quatro linhas
- Para mostrar os 10 primeiros de mil, não é preciso ordenar os mil.
- Uma fila pequena, em ordem, guarda os melhores até agora e esquece o resto.
- Para embaralhar, cada posição sorteia entre as cartas que ainda não têm lugar.
- Um sorteio é justo quando todo resultado tem a mesma chance. Um detalhe de uma unidade estraga isso.

## Os k primeiros

### A fila com k lugares
Guarde os k maiores vistos até agora, do maior para o menor. Para cada valor novo:
1. Se a fila está cheia e ele não passa do último, esqueça-o. Custa **uma** comparação.
2. Se passa, o último sai, os menores andam uma casa, e ele entra.

```c
while (i > 0 && fila[i - 1] < x) {
    fila[i] = fila[i - 1];
    i--;
}
fila[i] = x;
```
Ande **a partir da ponta livre**. Pela outra ponta, um valor cai por cima do vizinho antes de ele andar.

O programa `primeiros.c` faz isso, e nem guarda os valores: lê um, decide e segue. A memória é a dos k lugares, e não cresce com a quantidade de entradas.

Para os 10 maiores entre 1.000 valores diferentes:

| Ordem de chegada | Comparações |
|---|---|
| do maior para o menor | 999 |
| do menor para o maior | 9.945 |
| embaralhada, em 20 testes | de 1.208 a 1.353 |

Em ordem crescente, todo valor entra e empurra a fila inteira. Se isso for comum e o k for grande, use a [heap](/disciplinas/estrutura-de-dados-1/heaps): ela troca k por log k.

### O k-ésimo, sem a fila
Às vezes só interessa **um** lugar: o valor do meio, por exemplo. O programa `kesimo.c` escolhe um valor, o **pivô**, e separa os outros: menores à esquerda, o resto à direita. O pivô para no lugar definitivo.
- Se é o lugar procurado, acabou.
- Se não, só um dos lados interessa. O outro é abandonado.

É a separação do [Quicksort](/disciplinas/estrutura-de-dados-2/quicksort-e-timsort), mas o Quicksort continua dos dois lados. Este método se chama **quickselect**.

Com 100 valores embaralhados, achar o 50º custou 312 comparações, na média de 300 testes. O melhor teste fez 99, e o pior, 653. Com escolhas ruins de pivô, pode chegar a 4.950: a soma de 99 até 1.

**Cuidado:** ele muda a ordem do vetor. Se a ordem original importa, trabalhe numa cópia.

### Qual usar?
| Você quer | Use |
|---|---|
| só o maior | um laço, como no [capítulo 1](/disciplinas/laboratorio-de-programacao-1/maior-e-menor) |
| poucos primeiros, em ordem | a fila |
| muitos primeiros, ou valores que não cabem na memória | a heap |
| um lugar só, ou os k primeiros em qualquer ordem | o quickselect |
| consultar muitas vezes | ordene uma vez |

## Na prática: um placar com registros
Um placar não guarda só pontos. Cada lugar é uma **ficha**:
```c
typedef struct {
    char nome[16];
    int pontos;
} Jogador;
```
O programa `placar.c` compara os pontos e move a **ficha inteira**: `fila[i] = fila[i - 1]` copia o nome junto. Com um vetor de nomes e outro de pontos, seria preciso mover os dois, e basta esquecer um para trocar os donos.

Duas decisões precisam ser tomadas antes de escrever o código:
- **Quem fica na frente no empate?** Com `<`, quem chegou antes. Com `<=`, quem chegou depois.
- **Que número aparece no empate?** Aqui, os empatados dividem o lugar: 1, 2, 2, 4.

Empates no último lugar também precisam de regra: `placar.c` corta em k, e quem empatou com o último fica de fora. Se isso for um prêmio, avise antes.

## O sorteio

### De onde vem o número
Um programa comum não joga um dado. Ele faz uma conta com o número anterior, e o resultado parece sorteado. O primeiro número é a **semente**. A mesma semente dá sempre a mesma sequência.

Isso ajuda nos testes: o erro aparece de novo. Mas quem conhece a semente conhece o resultado. **Nunca use um gerador assim para senhas, dinheiro ou prêmios de verdade.** Para isso, o sistema tem geradores próprios.

O C tem `rand` e `srand`, mas a sequência muda de um compilador para outro. Os programas daqui trazem o próprio gerador, para que todos vejam a mesma tela: cada número é 16.807 vezes o anterior, no resto da divisão por 2.147.483.647.

### Um número de 0 a n − 1
O jeito curto é `r % n`. Ele favorece alguns. Se o gerador dá de 0 a 4 e são 3 pessoas:

| Número | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Resto por 3 | 0 | 1 | 2 | 0 | 1 |

A pessoa 2 tem um caso, e as outras têm dois. O conserto: jogue fora a sobra (o 3 e o 4) e sorteie de novo. É o que faz a função `sorteia`. Com um gerador de bilhões de números e n pequeno, a diferença é minúscula, mas o conserto custa só um laço.

### Embaralhar
```c
for (int i = n - 1; i > 0; i--) {
    int j = sorteia(estado, i + 1);
    int guarda = v[i];
    v[i] = v[j];
    v[j] = guarda;
}
```
A última posição sorteia entre todas as n cartas. A seguinte, entre as n − 1 que sobraram, e assim por diante. São n × (n − 1) × … × 1 caminhos, um para cada ordem. Este método é conhecido como **Fisher-Yates**.

Três versões parecidas estão erradas:

| Troca | O que acontece |
|---|---|
| `sorteia(estado, i)` | nenhuma carta fica no lugar em que começou |
| `sorteia(estado, n)`, com i de 0 a n − 1 | algumas ordens saem mais que outras |
| ordenar com uma comparação sorteada | a resposta de "quem vem antes?" muda a cada pergunta, e o resultado fica torto |

### Sortear sem saber quantos virão
Os nomes chegam aos poucos, e não dá para guardar todos. O programa `ganhadores.c` guarda só k:
1. Os k primeiros entram.
2. O de número m entra com chance de k em m, no lugar de um dos guardados, sorteado.

No fim, todos tiveram a mesma chance. Com 1 ganhador e 4 participantes, o primeiro precisa resistir ao segundo, ao terceiro e ao quarto: 1/2 × 2/3 × 3/4 = 1/4. O último entra com 1/4. É a **amostragem por reservatório**.

A [demonstração](/laboratorio/so-os-k-primeiros-e-o-sorteio-justo) mostra a fila, a separação, o sorteio e três erros.

## Para conferir se entendeu
1. A fila de 10 está cheia. Quantas comparações custa um valor que não entra?
2. No embaralhamento, por que a carta precisa poder ficar onde está?
3. Duas pessoas usam o mesmo programa e a mesma semente. O que acontece?

<details>
<summary>Respostas</summary>

1. Uma, com o último da fila.
2. Porque ficar no lugar faz parte de muitas das ordens possíveis. Sem isso, elas nunca saem.
3. Recebem a mesma sequência. É bom para testar e ruim para um sorteio de verdade.

</details>
