# Maior e menor

## A ideia do capítulo em quatro linhas
- Dois programas podem dar a mesma resposta com esforços diferentes.
- Para medir o esforço, conte as **comparações** entre valores.
- Achar o maior custa n − 1. Achar o maior **e** o menor não precisa custar o dobro.
- O truque é não perguntar o que já dá para saber.

## Por que contar comparações
Medir o tempo com um relógio depende do computador. Contar as comparações dá o mesmo número em qualquer lugar.

Com números inteiros, uma comparação é quase de graça. Mas pode custar caro: comparar dois textos longos, duas fotos, ou dois jogadores, que precisam disputar uma partida.

Aqui, só contam as comparações entre valores do vetor. O `i < n` do laço fica de fora.

## Só o maior
```c
int maior = v[0];
for (int i = 1; i < n; i++) {
    if (v[i] > maior) {
        maior = v[i];
    }
}
```
São **n − 1** comparações. Dá para fazer com menos? Não. Para ter certeza de que um valor é o maior, cada um dos outros n − 1 precisa ter perdido pelo menos uma vez. Cada comparação faz só um perdedor.

## O maior e o menor

### Jeito 1: duas perguntas
Para cada valor, pergunte se é maior que o maior e se é menor que o menor. São **2(n − 1)** comparações.

### Jeito 2: com else
```c
if (v[i] > maior) {
    maior = v[i];
} else if (v[i] < menor) {
    menor = v[i];
}
```
Quem acabou de virar o maior não pode ser menor que o menor. A segunda pergunta só é feita quando a primeira dá não.

| A ordem dos valores | Comparações |
|---|---|
| crescente: melhor caso | n − 1 |
| o primeiro é o maior: pior caso | 2(n − 1) |

Em ordem sorteada, a economia é pequena: são poucas as vezes em que aparece um novo maior. Com 1.000 valores, umas 6 ou 7.

**Cuidado:** este jeito só funciona se o maior e o menor começam com `v[0]`.

### Jeito 3: em pares
Compare primeiro os dois do par, um com o outro. Depois:
- só o **menor do par** pode ser o menor de todos;
- só o **maior do par** pode ser o maior de todos.

São 3 comparações para cada 2 valores, e não 4.

Se n é par, o primeiro par já dá o menor e o maior do começo. Se n é ímpar, o primeiro valor fica sozinho e começa como os dois.

### Comparar os três
| Valores | Duas perguntas | Com else | Em pares |
|---|---|---|---|
| n | 2(n − 1) | de n − 1 a 2(n − 1) | 3n/2 − 2, arredondado para cima |
| 4 | 6 | de 3 a 6 | 4 |
| 5 | 8 | de 4 a 8 | 6 |
| 1.000 | 1.998 | de 999 a 1.998 | 1.498 |

A fórmula dos pares vale a partir de 2 valores. Com um só, não há o que comparar.

O jeito em pares dá sempre o mesmo número, com qualquer ordem. Não é possível garantir menos do que isso.

**Menos comparações não quer dizer mais rápido.** Com inteiros, o laço simples pode ganhar, porque o processador o executa muito bem. O jeito em pares compensa quando comparar é caro. Na dúvida, meça.

## O segundo maior
Guarde dois valores e desça um degrau quando chegar um novo primeiro:
```c
if (v[i] > a) {
    b = a;
    a = v[i];
} else if (v[i] > b) {
    b = v[i];
}
```
O antigo primeiro vira o segundo **antes** de ser apagado. No pior caso, são 2n − 3 comparações, contando a que põe os dois primeiros em ordem.

### O torneio
Num torneio em que quem perde sai, o segundo melhor só pode ter perdido **para o campeão**. Senão, haveria dois melhores do que ele. Basta comparar quem perdeu para o campeão.

Com 8 jogadores, são 7 jogos no torneio. O campeão venceu 3, e mais 2 jogos entre esses 3 dão o segundo: 9 no total. Com dois valores guardados, seriam até 13.

O programa `torneio.c` faz isso. O preço é guardar quem perdeu para quem.

A [demonstração](/laboratorio/maior-e-menor) numera cada comparação.

## Para conferir se entendeu
1. Quantas comparações são precisas para achar o menor de 50 valores?
2. Com `else`, qual ordem dos valores dá menos trabalho?
3. Por que não começar o maior com zero?

<details>
<summary>Respostas</summary>

1. 49, como para o maior.
2. A crescente: cada valor é um novo maior, e a segunda pergunta nunca é feita.
3. Porque, se todos forem negativos, a resposta será 0, que nem está no vetor.

</details>
