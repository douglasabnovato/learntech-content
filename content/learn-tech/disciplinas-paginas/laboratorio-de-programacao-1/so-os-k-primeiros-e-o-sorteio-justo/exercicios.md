# Só os k primeiros e o sorteio justo: exercícios resolvidos

Algumas respostas citam um programa pelo nome. O código inteiro dele entra nesta página quando terminar de ser compilado e testado.

As linhas soltas ficam dentro do `main`. As posições contam a partir de 0.

## Entender

### 1. A fila no papel
**Enunciado.** Chegam 5, 8, 2, 9 e 1. Mostre a fila dos 2 maiores a cada chegada e conte as comparações.

**Resolução.**

| Chega | O que acontece | Fila | Comparações |
|---|---|---|---|
| 5 | fila vazia | 5 | 0 |
| 8 | passa do 5 | 8 5 | 1 |
| 2 | não passa do último | 8 5 | 1 |
| 9 | passa do 5, que sai, e do 8 | 9 8 | 2 |
| 1 | não passa do último | 9 8 | 1 |

**Resposta:** 9 e 8, com 5 comparações.

### 2. A melhor e a pior ordem
**Enunciado.** Com 6 valores diferentes e fila de 2 lugares, qual ordem de chegada dá menos trabalho? E qual dá mais?

**Resolução.** Do maior para o menor, só os 2 primeiros entram. O segundo custa 1 comparação, e cada um dos outros 4 custa 1: são 5.

Do menor para o maior, todos entram. O segundo custa 1. Cada um dos outros 4 custa 2: uma com o último e uma com o primeiro. São 9.

**Resposta:** decrescente, com 5; crescente, com 9.

### 3. Os menores
**Enunciado.** Mude o laço para achar os 3 **menores** de 6, 2, 9, 4 e 1, em ordem crescente.

**Resposta em C:**

```c
int v[5] = {6, 2, 9, 4, 1};
int fila[3] = {0};
int tem = 0;
for (int k = 0; k < 5; k++) {
    if (tem == 3 && v[k] >= fila[2]) {
        continue;
    }
    int i = tem;
    if (tem == 3) {
        i = 2;
    } else {
        tem++;
    }
    while (i > 0 && fila[i - 1] > v[k]) {
        fila[i] = fila[i - 1];
        i--;
    }
    fila[i] = v[k];
}
printf("%d %d %d\n", fila[0], fila[1], fila[2]);
```

Na tela:

```tela
1 2 4
```

**Resolução.** As duas comparações se invertem: a que recusa e a que empurra. O resto fica igual. Inverter só uma delas é um erro comum.

### 4. A separação no papel
**Enunciado.** Separe 6, 3, 8, 2 e 5, com o 5 de pivô. Em que posição ele para?

**Resposta em C:**

```c
int v[5] = {6, 3, 8, 2, 5};
int m = 0;
for (int i = 0; i < 4; i++) {
    if (v[i] < v[4]) {
        int g = v[i];
        v[i] = v[m];
        v[m] = g;
        m++;
    }
}
int g = v[4];
v[4] = v[m];
v[m] = g;
printf("posicao %d: %d %d %d %d %d\n", m, v[0], v[1], v[2], v[3], v[4]);
```

Na tela:

```tela
posicao 2: 3 2 5 6 8
```

**Resolução.** Há 2 menores que o 5, e por isso ele para na posição 2. Os dois lados não ficaram em ordem, e nem precisavam: já se sabe que o 5 é o terceiro menor.

### 5. Todos iguais
**Enunciado.** Um vetor tem 100 valores iguais. Quanto custa achar o maior com `kesimo.c`?

**Resolução.** Nenhum valor é menor que o pivô, e ele para sempre na primeira posição. Cada separação elimina só um valor: 99 + 98 + … + 1.

**Resposta:** 4.950 comparações, o pior caso. Uma separação em três partes (menores, iguais e maiores) resolve isso.

## Consertar

### 6. O placar trocou os donos
**Enunciado.** Ana tem 30 pontos, e Bia tem 45. O programa deveria pôr Bia na frente. O que saiu errado?
```c
char nome[2][4] = {"Ana", "Bia"};
int pontos[2] = {30, 45};
if (pontos[0] < pontos[1]) {
    int g = pontos[0];
    pontos[0] = pontos[1];
    pontos[1] = g;
}
printf("%s %d\n%s %d\n", nome[0], pontos[0], nome[1], pontos[1]);
```

**Resposta na tela:**

```tela
Ana 45
Bia 30
```

**Resolução.** Só os pontos trocaram de lugar. Os nomes ficaram.

**Resposta:** troque também os nomes ou, melhor, use uma estrutura. Com `Jogador g = f[0]; f[0] = f[1]; f[1] = g;`, a ficha inteira muda de lugar.

### 7. O embaralhador apressado
**Enunciado.** Um colega troca cada carta com outra, sorteada entre **todas**. Com 3 cartas, por que não é justo?

**Resolução.** São 3 sorteios com 3 resultados cada: 3 × 3 × 3 = 27 caminhos. As ordens são 6. Como 27 não se divide por 6, alguma ordem fica com mais caminhos.

| Ordem | 123 | 132 | 213 | 231 | 312 | 321 |
|---|---|---|---|---|---|---|
| Caminhos | 4 | 5 | 5 | 5 | 4 | 4 |

**Resposta:** três ordens saem com 5 em 27, e as outras, com 4 em 27. Sorteie só entre as cartas que ainda não têm lugar: 3 × 2 = 6 caminhos, um para cada ordem.

### 8. Sempre o mesmo sorteio
**Enunciado.** O programa usa sempre a semente 1. Rodou duas vezes, e o resultado foi igual. É um defeito?

**Resposta:** não do gerador: é assim que ele funciona. Para um jogo, a semente precisa mudar, e é comum usar a hora. Para achar um erro, é melhor deixá-la fixa ou escrevê-la na tela.

A hora também não serve para prêmios. Quem sabe mais ou menos quando o programa rodou tem poucas sementes para testar.

## Usar

### 9. O valor do meio
**Enunciado.** Ache a mediana de 9, 1, 7, 3 e 5. Por que ela pode ser melhor do que a média?

**Resolução.** São 5 valores: a mediana é o terceiro menor. Em `kesimo.c`, digite `5 3` e os valores. A resposta é 5.

Se o 9 fosse 900, a média iria de 5 para 183,2. A mediana continuaria 5.

**Resposta:** 5. Um valor muito fora do comum puxa a média e quase não mexe na mediana.

### 10. Quantas ordens o gerador alcança?
**Enunciado.** O gerador deste capítulo aceita 2.147.483.646 sementes. Ele consegue produzir todas as ordens de 12 cartas? E de 13?

**Resolução.** Cada semente dá uma ordem. Com 12 cartas, há 479.001.600 ordens, menos que o número de sementes. Com 13, são 6.227.020.800.

**Resposta:** com 13, é impossível: há mais ordens que sementes. Com 12, sobra semente, mas isso não prova que todas saem. Um baralho de 52 cartas pede um gerador com muito mais estados.

### 11. Três ganhadores
**Enunciado.** São 3 ganhadores, e chegam 10 pessoas. Qual é a chance da primeira? E a da última?

**Resolução.** A última entra com chance de 3 em 10. A primeira já está dentro. A cada chegada m, ela só sai se o sorteio, de m números, cair exatamente no lugar dela: resiste com chance (m − 1)/m. De 4 a 10: 3/4 × 4/5 × 5/6 × 6/7 × 7/8 × 8/9 × 9/10. Quase tudo se cancela, e sobra 3/10.

**Resposta:** 3 em 10 para as duas.

### 12. Só os k primeiros da mistura
**Enunciado.** De 52 cartas, você precisa de 5. Precisa embaralhar todas?

**Resposta em C:**

```c
int v[6] = {1, 2, 3, 4, 5, 6};
int s[2] = {4, 0};
for (int i = 0; i < 2; i++) {
    int j = i + s[i];
    int g = v[i];
    v[i] = v[j];
    v[j] = g;
}
printf("%d %d\n", v[0], v[1]);
```

Na tela:

```tela
5 2
```

**Resolução.** Não. Comece pela frente e pare na quinta carta. A posição i sorteia entre ela mesma e as que vêm depois: são n − i números possíveis. No exemplo, são 2 cartas de 6: o primeiro sorteio vai de 0 a 5, e o segundo, de 0 a 4.

**Resposta:** 5 sorteios bastam, e não 51.
