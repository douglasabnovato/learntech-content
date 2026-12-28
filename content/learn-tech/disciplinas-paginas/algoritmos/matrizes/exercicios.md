# Matrizes: exercícios resolvidos

As linhas soltas ficam dentro do `main`.

## Entender

### 1. Linha e coluna
**Enunciado.** O que aparece?
```c
int m[2][3] = {{5, 8, 2}, {1, 9, 4}};
printf("%d\n", m[0][2]);
printf("%d\n", m[1][0] + m[1][1]);
printf("%d\n", m[m[1][0]][2]);
```

**Resposta na tela:**

```tela
2
10
4
```

**Resolução.** Na última, faça de dentro para fora: `m[1][0]` é 1, e `m[1][2]` é 4.

### 2. Ache os três erros
**Enunciado.** A matriz tem 2 linhas e 3 colunas.
```c
int m[2][] = {{5, 8, 2}, {1, 9, 4}};
m[2][1] = 7;
m[0, 1] = 7;
```

**Resposta.**
1. O número que pode faltar é o de linhas. O certo é `int m[][3]` ou `int m[2][3]`.
2. As linhas são 0 e 1. A linha 2 não existe, e o compilador pode deixar passar.
3. São dois pares de colchetes: `m[0][1] = 7;`.

### 3. Teste de mesa
**Enunciado.** O que aparece?
```c
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 4; j++) {
        printf("%d", i * j);
    }
    printf("\n");
}
```

**Resposta na tela:**

```tela
0000
0123
0246
```

**Resolução.** Cada casa é a linha vezes a coluna. A linha 0 dá tudo zero. Aqui nem há matriz: os dois laços bastam para desenhar a tabela.

## Linhas e colunas

### 4. A fila mais vazia
**Enunciado.** Numa plateia de 3 filas e 5 lugares, 1 é ocupado e 0 é livre. Qual fila tem mais lugares livres?

**Resolução.** Separe em dois problemas. Uma função conta os livres de **uma** fila, com um laço só. O `main` compara as filas, como quem acha o maior num vetor.

**Resposta:** programa `plateia.c`. No empate, fica a primeira.

### 5. Onde vai o zero?
**Enunciado.** Este trecho devia mostrar a soma de cada linha: 3 e 7. O que ele mostra, e como consertar?
```c
int m[2][2] = {{1, 2}, {3, 4}};
int soma = 0;
for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 2; j++) {
        soma = soma + m[i][j];
    }
    printf("%d\n", soma);
}
```

**Resposta na tela:**

```tela
3
10
```

**Resolução.** A segunda linha começou com o 3 da primeira. O `int soma = 0;` deve ficar dentro do primeiro laço e antes do segundo.

### 6. Cidades e semanas
**Enunciado.** A chuva de 3 cidades em 4 semanas. Mostre o total de cada cidade e o de cada semana.

**Resolução.** São dois pares de laços. No primeiro, a cidade está fora e a semana, dentro. No segundo, é o contrário, e `chuva[i][j]` **não muda**: a cidade continua sendo o primeiro número.

**Resposta:** programa `chuva.c`.

### 7. Quem já jogou contra quem?
**Enunciado.** Num campeonato de 4 times, `jogou[i][j]` vale 1 se o time `i` já jogou contra o `j`, e 0 se ainda não. Se o 0 jogou contra o 2, o 2 jogou contra o 0. Ache onde a tabela se contradiz.

**Resposta em C:**

```c
int jogou[4][4] = {{0, 1, 1, 0}, {1, 0, 0, 1}, {1, 0, 0, 1}, {0, 1, 0, 0}};
int erros = 0;
for (int i = 0; i < 4; i++) {
    for (int j = 0; j < i; j++) {
        if (jogou[i][j] != jogou[j][i]) {
            printf("%d e %d\n", i, j);
            erros++;
        }
    }
}
printf("%d erro\n", erros);
```

Na tela:

```tela
3 e 2
1 erro
```

**Resolução.** Cada jogo aparece duas vezes na tabela, uma de cada lado da diagonal. O limite do segundo laço é `j < i`: olha só o que está abaixo dela. Com `j < 4`, cada erro apareceria duas vezes.

## Mudar de lugar

### 8. O ponto mais alto
**Enunciado.** Ache a maior altura de um mapa e diga a linha e a coluna.

**Resolução.** Como no capítulo 4, guarde a posição, e não só o valor. Agora são dois números. Comece pela casa (0, 0): com um valor inventado, como 0, um mapa todo abaixo do mar daria errado.

**Resposta:** programa `relevo.c`.

### 9. Um quarto de volta
**Enunciado.** Gire um desenho de 3 por 3 para a direita.

**Resolução.** Siga uma casa. A linha de cima vira a **coluna da direita**. Quem estava na linha 0, coluna 0, vai para a linha 0, coluna 2. Quem estava na linha 0, coluna 2, vai para a linha 2, coluna 2.

A coluna vira a linha. A linha, contada de trás para a frente, vira a coluna: `depois[j][2 - i] = antes[i][j]`.

**Resposta:** programa `girar.c`. Quatro giros devolvem o desenho.

## Vizinhos

### 10. Quantos vizinhos?
**Enunciado.** Numa matriz de 4 por 4, quantos vizinhos tem uma casa do canto? E da borda? E de dentro? Conte as diagonais.

**Resolução.** Uma casa de dentro tem as 8 em volta. Na borda, falta um lado com 3. No canto, faltam dois lados, que têm uma casa em comum: 3 + 3 − 1 = 5.

**Resposta:** 3, 5 e 8.

### 11. Desfocar
**Enunciado.** Troque cada ponto de uma imagem pela média dele com os vizinhos. Um ponto de valor 90, sozinho no meio de zeros, vira quanto?

**Resolução.** Ele tem 8 vizinhos, todos zero: 90 / 9 = 10. O ponto espalhou, e é isso que se vê como desfoque. No canto, a conta divide por 4, porque só 4 casas existem.

**Resposta:** 10. Programa `desfocar.c`.

### 12. A próxima geração
**Enunciado.** No Jogo da Vida, uma viva continua com 2 ou 3 vizinhas vivas, e uma morta nasce com 3. Escreva a condição com um `if` só.

**Resolução.** Com 3, a casa fica viva de qualquer jeito. Com 2, só se já estava: `n == 3 || (n == 2 && viva)`.

**Resposta:** programa `vida.c`. Ele lê um tabuleiro e mostra o seguinte sem mudar o primeiro.
