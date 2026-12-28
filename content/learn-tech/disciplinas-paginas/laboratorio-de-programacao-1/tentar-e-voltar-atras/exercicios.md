# Tentar e voltar atrás: exercícios resolvidos

Algumas respostas citam um programa pelo nome. O código inteiro dele entra nesta página quando terminar de ser compilado e testado.

As linhas soltas ficam dentro do `main`. Linhas e colunas contam a partir de 0, menos na entrada dos programas, que conta a partir de 1.

## Entender

### 1. Quantos saltos cabem?
**Enunciado.** Num tabuleiro de 8 por 8, quantos saltos o cavalo pode dar da linha 1, coluna 0?

**Resposta em C:**

```c
int dl[8] = {2, 1, -1, -2, -2, -1, 1, 2};
int dc[8] = {1, 2, 2, 1, -1, -2, -2, -1};
int cabem = 0;
for (int i = 0; i < 8; i++) {
    int l = 1 + dl[i];
    int c = 0 + dc[i];
    if (l >= 0 && l < 8 && c >= 0 && c < 8) {
        cabem++;
    }
}
printf("%d\n", cabem);
```

Na tela:

```tela
3
```

**Resolução.** Os 4 saltos para a esquerda saem do tabuleiro. Dos 4 para a direita, um sobe 2 linhas e também sai. Sobram 3.

### 2. A árvore de chamadas
**Enunciado.** Com os valores 4 e 3 e o alvo 2, quantas vezes a função da soma é chamada?

**Resolução.** Cada linha é uma chamada:

| Posição | Falta | O que acontece |
|---|---|---|
| 0 | 2 | tenta com o 4 e sem o 4 |
| 1 | −2 | passou do alvo |
| 1 | 2 | tenta com o 3 e sem o 3 |
| 2 | −1 | passou do alvo |
| 2 | 2 | acabaram os valores |

**Resposta:** 5 chamadas, e nenhuma serve.

### 3. E sem o corte?
**Enunciado.** Tire o `falta < 0` do teste. No pior caso, quantas chamadas são feitas com 10 valores? E com 20?

**Resolução.** Sem o corte, cada valor dobra o número de caminhos: 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1.

**Resposta:** com 10, 2.047. Com 20, 2.097.151. Cada valor a mais dobra o trabalho. O corte não muda essa regra no pior caso, mas costuma tirar muitos caminhos.

### 4. O tabuleiro de 3 por 3
**Enunciado.** Sem rodar nada, mostre que não há passeio num tabuleiro de 3 por 3.

**Resolução.** Do centro, todo salto sai do tabuleiro. E, se nenhum salto sai do centro, nenhum chega nele.

**Resposta:** quem começa no centro fica preso, e quem começa em outra casa nunca pisa nele. O programa `cavalo.c` descobre o mesmo a partir do canto, pisando em casas 15 vezes.

### 5. A cor da casa
**Enunciado.** Num tabuleiro de 5 por 5, por que não há passeio a partir da linha 0, coluna 1?

**Resolução.** Pinte o tabuleiro como o de xadrez. Cada salto do cavalo troca de cor. Em 25 casas, o passeio alterna as cores, e a cor do começo aparece 13 vezes. Só a cor dos cantos tem 13 casas. A casa da linha 0, coluna 1 é da outra cor, que tem 12.

**Resposta:** faltaria uma casa. Sem essa conta, o programa pisaria em casas 1.829.421 vezes antes de dizer que não dá. Com ela, a resposta sai na hora.

### 6. Quatro rainhas no papel
**Enunciado.** Ponha 4 rainhas num tabuleiro de 4 por 4, sem que uma ataque a outra. Comece com a rainha da linha 0 na coluna 0.

**Resolução.**
- Linha 0, coluna 0. Na linha 1, só servem as colunas 2 e 3.
- Com a 2, nenhuma coluna da linha 2 serve. Volte.
- Com a 3, a linha 2 aceita a coluna 1, e a linha 3 não aceita nenhuma. Volte até a linha 0.
- Linha 0, coluna 1: a linha 1 só aceita a 3, a linha 2 só aceita a 0, e a linha 3 aceita a 2.

**Resposta:** as colunas são 1, 3, 0 e 2. A outra resposta é o espelho: 2, 0, 3 e 1.

## Consertar

### 7. Só saiu uma ordem
**Enunciado.** O programa deveria mostrar as 6 ordens de 1, 2 e 3. Por que só mostra uma?
```c
#include <stdio.h>
void ordens(int v[], int usa[], int i) {
    if (i == 3) {
        printf("%d%d%d\n", v[0], v[1], v[2]);
        return;
    }
    for (int k = 0; k < 3; k++) {
        if (usa[k] == 0) {
            usa[k] = 1;
            v[i] = k + 1;
            ordens(v, usa, i + 1);
        }
    }
}
int main(void) {
    int v[3] = {0};
    int usa[3] = {0};
    ordens(v, usa, 0);
    return 0;
}
```

**Resposta na tela:**

```tela
123
```

**Resolução.** Depois da primeira ordem, os três números continuam marcados como usados. Ninguém fica livre para as outras.

**Resposta:** depois da chamada, desmarque: `usa[k] = 0;`. Aí saem as 6: 123, 132, 213, 231, 312 e 321.

### 8. Quantos grupos?
**Enunciado.** Mude a função para contar **quantos** grupos de 1, 2, 3 e 4 somam 5.

**Resposta em C:**

```c
#include <stdio.h>
int grupos(const int v[], int n, int i, int falta) {
    if (falta == 0) {
        return 1;
    }
    if (falta < 0 || i == n) {
        return 0;
    }
    return grupos(v, n, i + 1, falta - v[i]) + grupos(v, n, i + 1, falta);
}
int main(void) {
    int v[4] = {1, 2, 3, 4};
    printf("%d\n", grupos(v, 4, 0, 5));
    return 0;
}
```

Na tela:

```tela
2
```

**Resolução.** Em vez de parar no primeiro que serve, a função soma os dois lados: os grupos com o valor e os grupos sem ele. Os dois são 1 + 4 e 2 + 3.

Parar quando falta 0 só está certo porque os valores são maiores que zero. Com um zero na lista, haveria mais grupos adiante.

## Usar

### 9. O labirinto
**Enunciado.** No mapa, 1 é parede. Ache um caminho do canto de cima até o de baixo, andando para a direita, para baixo, para a esquerda ou para cima. Marque o caminho com 2.

**Resposta em C:**

```c
#include <stdio.h>
int anda(int m[][3], int l, int c) {
    if (l < 0 || l > 2 || c < 0 || c > 2 || m[l][c] != 0) {
        return 0;
    }
    m[l][c] = 2;
    if (l == 2 && c == 2) {
        return 1;
    }
    if (anda(m, l, c + 1) || anda(m, l + 1, c) || anda(m, l, c - 1) || anda(m, l - 1, c)) {
        return 1;
    }
    m[l][c] = 0;
    return 0;
}
int main(void) {
    int m[3][3] = {{0, 0, 0}, {0, 1, 1}, {0, 0, 0}};
    printf("%d\n", anda(m, 0, 0));
    for (int l = 0; l < 3; l++) {
        printf("%d %d %d\n", m[l][0], m[l][1], m[l][2]);
    }
    return 0;
}
```

Na tela:

```tela
1
2 0 0
2 1 1
2 2 2
```

**Resolução.** Primeiro, o programa vai para a direita e fica preso no canto de cima. Volta, desmarca as duas casas e tenta descer. O `m[l][c] != 0` recusa a parede e também as casas do próprio caminho. Sem isso, o programa andaria em círculos.

O caminho achado é o primeiro que serve, e não o mais curto. Para o mais curto, use a [busca em largura](/disciplinas/estrutura-de-dados-1/grafos).

Desmarcar aqui deixa só o caminho no mapa. Para apenas saber se há saída, é melhor **não** desmarcar: uma casa que já falhou não precisa ser tentada de novo.

### 10. Por que as rainhas não são apagadas?
**Enunciado.** O programa `rainhas.c` volta atrás sem apagar a coluna da rainha que falhou. Por que funciona?

**Resposta.** A função `cabe` só olha as linhas de cima. O valor velho está na linha atual ou abaixo, e é trocado antes de ser lido. No cavalo é diferente: qualquer casa marcada pode ser olhada depois.

### 11. A maior primeiro
**Enunciado.** Você tem uma cédula de 25 e três de 10, num país imaginário, e precisa pagar 30 exatos. Um colega sugere pegar sempre a maior que cabe. Funciona?

**Resolução.** Pega a de 25, e faltam 5. Nenhuma cabe, e o colega para. O programa `soma.c` também começa pela de 25, mas volta atrás e acha 10 + 10 + 10.

**Resposta:** não. Escolher o melhor de cada momento é rápido, mas pode perder a resposta. É a mesma diferença entre `guiado.c` e `cavalo.c`.

### 12. Quando não usar
**Enunciado.** São 30 valores, e o alvo é até 1.000. Há jeito melhor do que tentar os grupos?

**Resolução.** Sim, se só interessa saber **se dá**. Anote quais somas são possíveis, um valor de cada vez:
```c
int v[4] = {4, 3, 8, 6};
int pode[11] = {1};
for (int i = 0; i < 4; i++) {
    for (int s = 10; s >= v[i]; s--) {
        if (pode[s - v[i]] == 1) {
            pode[s] = 1;
        }
    }
}
printf("%d %d %d\n", pode[7], pode[9], pode[5]);
```

Na tela:

```tela
1 1 0
```

**Resposta.** São perto de 30 × 1.000 passos, e não até 2³⁰, que passa de 1 bilhão. O laço de dentro anda do fim para o começo, para não usar o mesmo valor duas vezes. Tentar e voltar atrás fica para quando não há um atalho assim.
