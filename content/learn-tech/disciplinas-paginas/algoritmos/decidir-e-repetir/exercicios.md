# Decidir e repetir: exercícios resolvidos

As linhas soltas ficam dentro do `main`.

## Perguntar

### 1. Sim ou não?
**Enunciado.** Com `a = 4` e `b = 9`, responda: `a < b`, `a == b`, `a != 4`, `a > 0 && b > 10`, `a > 0 || b > 10`, `!(a > b)`.

**Resposta.** Sim, não, não, não, sim, sim.

Na quarta, uma parte é não, e o "e" pede as duas. Na quinta, o "ou" se contenta com uma.

### 2. Escreva a pergunta
**Enunciado.** Escreva em C: a) `hora` está entre 8 e 17, contando os dois; b) `hora` está fora disso; c) `n` é par.

**Resposta.**
- a) `hora >= 8 && hora <= 17`
- b) `hora < 8 || hora > 17`
- c) `n % 2 == 0`

Repare em b): o contrário de "e" vira "ou", e cada comparação também se inverte.

### 3. O intervalo que sempre dá certo
**Enunciado.** O que aparece?
```c
int x = 50;
if (1 <= x <= 5) {
    printf("Dentro\n");
}
```

**Resposta na tela:**

```tela
Dentro
```

**Resolução.** Primeiro, `1 <= x` responde sim, que é 1. Depois, `1 <= 5` também é sim. O 50 nem é comparado com o 5. O certo é `x >= 1 && x <= 5`.

## Decidir

### 4. Frete grátis
**Enunciado.** A compra custa 18 reais de frete, grátis a partir de 150. Escreva a função que recebe a compra e devolve o frete. Que valores você testaria?

**Resposta:** programa `frete.c`. Teste os dois lados do limite: 149.99 paga, e 150 não paga. É ali que se troca `>` por `>=` sem perceber.

### 5. A ordem das perguntas
**Enunciado.** O que aparece? A ideia era mostrar "Otimo" para 90 pontos ou mais.
```c
int pontos = 95;
if (pontos >= 50) {
    printf("Bom\n");
} else if (pontos >= 90) {
    printf("Otimo\n");
}
```

**Resposta na tela:**

```tela
Bom
```

**Resolução.** 95 passa na primeira pergunta, e a segunda nem é feita. "Otimo" nunca aparece. Comece pela condição mais exigente: primeiro 90, depois 50.

### 6. As chaves que faltaram
**Enunciado.** O que aparece?
```c
int estoque = 5;
if (estoque == 0)
    printf("Acabou\n");
    printf("Comprar mais\n");
```

**Resposta na tela:**

```tela
Comprar mais
```

**Resolução.** Sem chaves, só a primeira linha pertence ao `if`. O recuo engana quem lê, mas não muda o programa.

### 7. O maior de três
**Enunciado.** Mostre o maior entre `a`, `b` e `c`.

**Resolução.** Suponha que é o primeiro e corrija:
```c
int a = 7, b = 12, c = 9;
int maior = a;
if (b > maior) {
    maior = b;
}
if (c > maior) {
    maior = c;
}
printf("%d\n", maior);
```

Na tela:

```tela
12
```

São dois `if` separados, e não `else if`: as duas perguntas precisam ser feitas. Com mais valores, a mesma ideia vai para dentro de um laço.

## Repetir

### 8. Teste de mesa
**Enunciado.** O que aparece?
```c
int a = 20, passos = 0;
while (a > 1) {
    a = a / 2;
    passos = passos + 1;
}
printf("%d %d\n", a, passos);
```

**Resposta na tela:**

```tela
1 4
```

**Resolução.** O `a` vai de 20 para 10, 5, 2 e 1. A divisão entre inteiros leva o 5 para 2. Foram 4 voltas.

### 9. Contagem regressiva
**Enunciado.** Mostre 5 4 3 2 1 e depois "Ja!".

**Resposta em C:**

```c
for (int i = 5; i > 0; i--) {
    printf("%d ", i);
}
printf("Ja!\n");
```

Na tela:

```tela
5 4 3 2 1 Ja!
```

**Repare:** o "Ja!" fica fora do bloco. Dentro, apareceria cinco vezes.

### 10. O mesmo laço, de outro jeito
**Enunciado.** Reescreva o exercício 9 com `while`.

**Resposta em C:**

```c
int i = 5;
while (i > 0) {
    printf("%d ", i);
    i--;
}
printf("Ja!\n");
```

Na tela:

```tela
5 4 3 2 1 Ja!
```

As três partes do `for` continuam ali: antes do laço, nos parênteses e no fim do bloco. Esquecer a última é a causa mais comum do laço sem fim.

### 11. Quantas semanas?
**Enunciado.** Leia uma meta e quanto se guarda por semana. Diga em quantas semanas a meta é alcançada. O que acontece se a pessoa guarda 0?

**Resolução.** Com 0, o total nunca cresce, e o laço não termina. O programa pergunta isso **antes** de repetir.

**Resposta:** programa `cofre.c`. Com 40 e 15, são 3 semanas, e sobram 5 reais.

### 12. A caminhada
**Enunciado.** Leia os quilômetros de cada dia até a pessoa digitar 0. Mostre a soma, a média e o maior.

**Resolução.** São um acumulador, um contador e um "maior até agora". O `maior` pode começar em 0, porque nenhum dia tem distância negativa. Se ninguém digitou nada, a média seria uma divisão por zero: pergunte antes.

**Resposta:** programa `caminhada.c`.

### 13. Pares de meias
**Enunciado.** Quantas linhas aparecem?
```c
for (int cor = 1; cor <= 3; cor++) {
    for (int tam = 1; tam <= 2; tam++) {
        printf("cor %d, tamanho %d\n", cor, tam);
    }
}
```

**Resposta na tela:**

```tela
cor 1, tamanho 1
cor 1, tamanho 2
cor 2, tamanho 1
cor 2, tamanho 2
cor 3, tamanho 1
cor 3, tamanho 2
```

**Resposta.** Seis: 3 cores vezes 2 tamanhos. O de dentro muda mais depressa.

### 14. A escada ao contrário
**Enunciado.** O programa `escada.c` desenha uma escada que cresce. Desenhe uma de 3 andares que diminui.

**Resolução.** Basta o laço de fora andar para trás:
```c
for (int a = 3; a > 0; a--) {
    for (int c = 0; c < a; c++) {
        printf("*");
    }
    printf("\n");
}
```

Na tela:

```tela
***
**
*
```

## Lembrar e somar

### 15. Todos passaram?
**Enunciado.** Leia 5 notas e diga se **todas** são 6 ou mais. Depois, ache o erro desta versão:
```c
int todos = 1;
for (int i = 0; i < 5; i++) {
    double nota = 0;
    scanf("%lf", &nota);
    if (nota >= 6) {
        todos = 1;
    } else {
        todos = 0;
    }
}
```

**Resolução.** "Todas" é o contrário de "alguma não". A bandeira começa em 1 e cai quando aparece uma nota abaixo de 6. Ninguém a levanta de novo:
```c
if (nota < 6) {
    todos = 0;
}
```

A versão do enunciado esquece o passado. Com 3, 8, 7, 9 e 6, ela termina com 1, porque só a última nota conta. A certa termina com 0.

**Resposta:** programa `turma.c`.

### 16. A soma das metades
**Enunciado.** Some 1/2 + 1/4 + 1/8 + …, com 5 termos, sem usar potência. Faça o teste de mesa. De que número a soma se aproxima?

**Resolução.** Cada termo é a metade do anterior:
```c
double termo = 0.5, soma = 0;
for (int i = 0; i < 5; i++) {
    soma = soma + termo;
    termo = termo / 2;
}
```

| volta | soma | próximo termo |
|---|---|---|
| 1 | 0.5 | 0.25 |
| 2 | 0.75 | 0.125 |
| 3 | 0.875 | 0.0625 |
| 4 | 0.9375 | 0.03125 |
| 5 | 0.96875 | 0.015625 |

A soma se aproxima de **1**. O que falta para chegar lá é sempre igual ao último termo somado.

**A ordem das duas linhas importa.** Se a divisão viesse primeiro, a soma começaria em 1/4.

**Resposta:** programa `metades.c`.

### 17. E se o valor crescer?
**Enunciado.** Uma pessoa guarda 10 reais na primeira semana e, a cada semana, 5 reais a mais que na anterior. Em qual semana o total passa de 200?

**Resolução.** Não se sabe quantas voltas serão. É um `while`, com um contador. No exercício 11, o valor era sempre o mesmo. Aqui ele também muda a cada volta:
```c
int total = 0, semana = 0, valor = 10;
while (total <= 200) {
    semana = semana + 1;
    total = total + valor;
    valor = valor + 5;
}
printf("%d semanas, total %d\n", semana, total);
```
```tela
8 semanas, total 220
```

Na 7ª semana, o total ainda é 175.

**E para passar de 1.000?** São 19 semanas. A meta ficou 5 vezes maior, e o tempo não chegou a 3 vezes, porque o valor guardado cresce.

**A ordem das linhas importa.** Se `valor` aumentasse antes de entrar no total, a primeira semana valeria 15, e a conta daria 7 semanas.

**Resposta:** programa `crescente.c`.
