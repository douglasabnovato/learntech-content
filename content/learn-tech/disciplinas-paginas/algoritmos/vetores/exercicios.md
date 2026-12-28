# Vetores: exercícios resolvidos

As linhas soltas ficam dentro do `main`.

## Entender

### 1. Posição ou valor?
**Enunciado.** O que aparece?
```c
int v[5] = {2, 4, 1, 3, 0};
printf("%d\n", v[1]);
printf("%d\n", v[1] + 1);
printf("%d\n", v[1 + 1]);
printf("%d\n", v[v[1]]);
```

**Resposta na tela:**

```tela
4
5
1
0
```

**Resolução.** Na última, faça de dentro para fora: `v[1]` é 4, e `v[4]` é 0.

### 2. Ache os três erros
**Enunciado.**
```c
#define N = 4
int v[N] = {1, 2, 3, 4, 5};
v[4] = 10;
```

**Resposta.**
1. O `#define` não leva `=`. O certo é `#define N 4`.
2. São 5 valores para 4 caixas. O compilador reclama.
3. A posição 4 não existe: elas vão de 0 a 3. Este o compilador pode deixar passar.

### 3. Teste de mesa
**Enunciado.** Como fica o vetor?
```c
int v[5] = {1, 1, 0, 0, 0};
for (int i = 2; i < 5; i++) {
    v[i] = v[i - 1] * 2 + v[i - 2];
}
printf("%d %d %d\n", v[2], v[3], v[4]);
```

**Resposta na tela:**

```tela
3 7 17
```

**Resolução.** Com `i` igual a 2: 1 × 2 + 1 = 3. Com 3: 3 × 2 + 1 = 7. Com 4: 7 × 2 + 3 = 17. O laço começa em 2 porque olha duas caixas para trás.

## Percorrer

### 4. Acima da média
**Enunciado.** Leia os passos de 7 dias e diga quantos dias ficaram acima da média. Dá para fazer com um laço só?

**Resolução.** Não. No meio da leitura, a média ainda não é conhecida. São dois laços: um lê e soma, e o outro compara.

**Resposta:** programa `semana.c`.

### 5. Subiu ou desceu?
**Enunciado.** Conte em quantos dias o valor foi maior que o do dia anterior.

**Resposta em C:**

```c
int v[6] = {10, 12, 11, 15, 15, 18};
int subiu = 0;
for (int i = 1; i < 6; i++) {
    if (v[i] > v[i - 1]) {
        subiu++;
    }
}
printf("%d\n", subiu);
```

Na tela:

```tela
3
```

**Resolução.** Subiu de 10 para 12, de 11 para 15 e de 15 para 18. O laço começa em 1, porque o primeiro dia não tem anterior. Se comparasse com `v[i + 1]`, teria de parar um antes.

### 6. O recorde
**Enunciado.** Leia até 10 pontuações e mostre a maior e em que partida ela saiu.

**Resolução.** Com a posição `p`, o valor é `v[p]`. A partida é `p + 1`, porque as pessoas contam a partir do 1.

**Resposta:** programa `recorde.c`. No empate, vale a primeira, porque a pergunta usa `>`, e não `>=`.

### 7. Todos em ordem?
**Enunciado.** Diga se o vetor está em ordem crescente.

**Resposta em C:**

```c
int v[5] = {2, 5, 5, 4, 9};
int emOrdem = 1;
for (int i = 1; i < 5; i++) {
    if (v[i] < v[i - 1]) {
        emOrdem = 0;
        break;
    }
}
printf("%d\n", emOrdem);
```

Na tela:

```tela
0
```

**Resolução.** Suponha que sim, e procure um caso que prove o contrário. **Erro comum:** pôr um `else emOrdem = 1`. Aí só a última comparação valeria.

## Contar e procurar

### 8. As faces do dado
**Enunciado.** Conte quantas vezes saiu cada face, sem usar seis `if`.

**Resolução.** A face é a posição do contador. Com um vetor de 7 caixas, a posição 0 sobra, e a conta fica direta. Uma face 7 usaria uma caixa que não existe: confira antes.

**Resposta:** programa `dado.c`.

### 9. Achar o código
**Enunciado.** Escreva uma função que devolve a posição de um código, ou −1.

**Resolução.** O `return` dentro do laço já encerra a função ao achar. O `return -1` fica **depois** do laço, porque só no fim se sabe que o código não está lá.

**Resposta:** programa `armario.c`.

## Mudar

### 10. Andar a fila
**Enunciado.** O primeiro da fila saiu. Ande com os outros.

**Resposta em C:**

```c
int v[4] = {11, 12, 13, 14};
int n = 4;
for (int i = 1; i < n; i++) {
    v[i - 1] = v[i];
}
n--;
for (int i = 0; i < n; i++) {
    printf("%d ", v[i]);
}
printf("\n");
```

Na tela:

```tela
12 13 14 
```

**Resolução.** O 14 ainda está na posição 3, repetido, mas `n` diz que só 3 caixas valem. Não é preciso apagar.

O programa `fila.c` faz isso numa função.

### 11. Abrir lugar
**Enunciado.** Ponha o 9 no começo, sem perder ninguém.

**Resposta em C:**

```c
int v[4] = {5, 8, 2, 0};
for (int i = 3; i > 0; i--) {
    v[i] = v[i - 1];
}
v[0] = 9;
for (int i = 0; i < 4; i++) {
    printf("%d ", v[i]);
}
printf("\n");
```

Na tela:

```tela
9 5 8 2 
```

**Resolução.** De trás para a frente, cada valor é copiado antes de ser apagado. O último precisa estar livre: aqui, era o 0.

### 12. O espelho
**Enunciado.** Escreva uma função que inverte um vetor. O que acontece com o do meio, quando a quantidade é ímpar?

**Resolução.** Troque `v[i]` com `v[n - 1 - i]`, até a metade. Com 5 caixas, `5 / 2` é 2: são duas trocas, e a do meio fica no lugar. Ir até o fim inverteria duas vezes, e nada mudaria.

**Resposta:** programa `espelho.c`.
