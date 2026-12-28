# Maior e menor: exercícios resolvidos

Algumas respostas citam um programa pelo nome. O código inteiro dele entra nesta página quando terminar de ser compilado e testado.

As linhas soltas ficam dentro do `main`. "Comparação" é sempre entre dois valores do vetor.

## Contar

### 1. Quantas trocas?
**Enunciado.** O que aparece?
```c
int v[6] = {4, 7, 7, 3, 9, 8};
int maior = v[0];
int comparou = 0, trocou = 0;
for (int i = 1; i < 6; i++) {
    comparou++;
    if (v[i] > maior) {
        maior = v[i];
        trocou++;
    }
}
printf("%d %d %d\n", maior, comparou, trocou);
```

**Resposta na tela:**

```tela
9 5 2
```

**Resolução.** Compara sempre 5 vezes. Só troca com o primeiro 7 e com o 9. O segundo 7 empata, e o `>` não troca no empate.

### 2. Onde está o último maior?
**Enunciado.** Mude o programa para mostrar a **última** posição do maior valor.

**Resposta em C:**

```c
int v[6] = {4, 9, 7, 9, 3, 8};
int p = 0;
for (int i = 1; i < 6; i++) {
    if (v[i] >= v[p]) {
        p = i;
    }
}
printf("%d\n", p);
```

Na tela:

```tela
3
```

**Resolução.** Com `>=`, o empate também troca, e fica o último. Com `>`, ficaria a posição 1. O número de comparações é o mesmo.

### 3. A diferença entre o maior e o menor
**Enunciado.** Mostre a diferença entre a maior e a menor temperatura.

**Resposta em C:**

```c
int v[5] = {-3, 4, 11, -8, 2};
int maior = v[0], menor = v[0];
for (int i = 1; i < 5; i++) {
    if (v[i] > maior) {
        maior = v[i];
    } else if (v[i] < menor) {
        menor = v[i];
    }
}
printf("%d\n", maior - menor);
```

Na tela:

```tela
19
```

**Resolução.** 11 − (−8) = 19. Se os dois começassem com 0, aqui daria certo por sorte. Com todas acima de zero, o menor sairia errado.

### 4. Melhor, pior e médio
**Enunciado.** Com o `else`, quantas comparações são feitas para 4 valores diferentes, em cada ordem possível?

**Resolução.** Há 24 ordens. Cada vez que aparece um novo maior, uma comparação é economizada das 6.
- Melhor caso, 1 2 3 4: 3 comparações.
- Pior caso, quando o maior de todos é o primeiro: 6.
- Somando as 24 ordens, são 118 comparações. A média é 118 ÷ 24, cerca de 4,92.

**Resposta:** de 3 a 6, com média de 4,92. Em pares, são sempre 4.

### 5. Mil valores
**Enunciado.** Quantas comparações para 1.000 valores: a) só o maior; b) maior e menor com duas perguntas; c) em pares?

**Resposta:** a) 999; b) 1.998; c) 1.500 − 2 = 1.498.

### 6. Em pares, no papel
**Enunciado.** Faça o jeito em pares com 8, 3, 5, 9, 1 e 4. Quais comparações são feitas?

**Resolução.**

| Par | Entre os dois | Com o menor | Com o maior |
|---|---|---|---|
| 8, 3 | 3 é o menor e 8 é o maior | | |
| 5, 9 | 5 é o pequeno | 5 < 3? não | 9 > 8? sim |
| 1, 4 | 1 é o pequeno | 1 < 3? sim | 4 > 9? não |

**Resposta:** 7 comparações: 1 no primeiro par e 3 em cada um dos outros. O menor é 1, e o maior é 9. O programa `jeitos.c` conta os três jeitos.

## Consertar

### 7. O segundo que some
**Enunciado.** Por que aparece 9 9? Conserte.
```c
int v[4] = {6, 3, 9, 7};
int a = 6, b = 3;
for (int i = 2; i < 4; i++) {
    if (v[i] > a) {
        a = v[i];
        b = a;
    } else if (v[i] > b) {
        b = v[i];
    }
}
printf("%d %d\n", a, b);
```

**Resposta na tela:**

```tela
9 9
```

**Resolução.** O 9 entra em `a`, e o 6 é apagado. Depois, `b` copia o 9. Troque a ordem das duas linhas: `b = a;` primeiro.

**Resposta:** com o conserto, aparece 9 7.

### 8. E se houver empate?
**Enunciado.** Com 9, 9 e 5, o segundo maior é 9 ou 5?

**Resolução.** Depende da pergunta. O segundo **colocado** é 9: dois jogadores empataram. O segundo **valor diferente** é 5. Para este, o código precisa ignorar os iguais ao primeiro:
```c
int v[3] = {9, 9, 5};
int a = v[0], b = 0, tem = 0;
for (int i = 1; i < 3; i++) {
    if (v[i] > a) {
        b = a;
        a = v[i];
        tem = 1;
    } else if (v[i] < a && (tem == 0 || v[i] > b)) {
        b = v[i];
        tem = 1;
    }
}
if (tem == 1) {
    printf("%d\n", b);
} else {
    printf("Todos iguais\n");
}
```

Na tela:

```tela
5
```

**Resposta.** O `tem` diz se já há um segundo. Se todos forem iguais, não há.

## Pensar

### 9. Quantos recordes?
**Enunciado.** Numa competição, os saltos chegam em ordem sorteada, todos diferentes. Em média, quantas vezes o recorde cai com 4 saltos? E com 1.000?

**Resolução.** O segundo salto é o maior dos dois primeiros em metade das vezes. O terceiro é o maior dos três em um terço das vezes. E assim por diante. A média é 1/2 + 1/3 + 1/4 + … + 1/n.

**Resposta:** com 4, cerca de 1,08. Com 1.000, cerca de 6,5. Por isso o `else` ajuda pouco: das 1.998 comparações, tira umas 6 ou 7. O programa `recordes.c` conta as quebras.

### 10. O torneio
**Enunciado.** 16 jogadores disputam um torneio em que quem perde sai. Quantos jogos dão o campeão? E o segundo melhor de verdade?

**Resolução.** Cada jogo elimina um, e 15 precisam sair: 15 jogos. O campeão venceu 4, um por rodada. O segundo melhor está entre esses 4, e achar o maior de 4 pede 3 jogos.

**Resposta:** 15 e 18. Quem perdeu a final não é, com certeza, o segundo melhor: ele pode ter caído antes, contra o campeão. O programa `torneio.c` faz a conta.

### 11. O maior de uma matriz
**Enunciado.** Ache o maior valor de uma matriz de 2 linhas e 3 colunas. Quantas comparações são feitas?

**Resposta em C:**

```c
int m[2][3] = {{4, 8, 1}, {7, 2, 6}};
int maior = m[0][0];
int comparou = 0;
for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 3; j++) {
        comparou++;
        if (m[i][j] > maior) {
            maior = m[i][j];
        }
    }
}
printf("%d %d\n", maior, comparou);
```

Na tela:

```tela
8 6
```

**Resolução.** São 6 valores, e 5 comparações bastariam. O laço compara o primeiro com ele mesmo. Uma comparação a mais deixa o código mais simples, e vale a pena.

### 12. Por que ordenar é exagero?
**Enunciado.** Um colega ordena o vetor inteiro e pega o primeiro e o último. Está errado?

**Resposta.** A resposta está certa, mas o trabalho é muito maior. Para 1.000 valores, um bom método de ordenar faz perto de 10 mil comparações, e o jeito em pares faz 1.498. Além disso, o vetor sai da ordem original. Ordenar compensa se você for fazer muitas perguntas depois, como o segundo, o décimo e o do meio.
