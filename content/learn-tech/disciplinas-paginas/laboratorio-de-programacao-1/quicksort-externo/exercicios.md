# Quicksort externo: exercícios resolvidos

Algumas respostas citam um programa pelo nome. O código inteiro dele entra nesta página quando terminar de ser compilado e testado.

As linhas soltas ficam dentro do `main`. As posições contam a partir de 0.

## Entender

### 1. Uma passada no papel
**Enunciado.** O disco tem `5 3 9 1 8 2 7 6 4`, e a área tem 3 lugares. Como fica o disco depois de uma passada?

**Resolução.** A leitura reveza as pontas, e lê da que não tem lugar livre:

| Lido | Aonde vai |
|---|---|
| 5 | área |
| 4 | área |
| 3 | área, e o 3 sai para a esquerda |
| 6 | área, e o 6 sai para a direita |
| 9 | direita |
| 7 | direita |
| 2 | esquerda |
| 1 | esquerda |
| 8 | direita |

**Resposta:** `3 2 1`, depois `4 5`, já no lugar, e depois `8 7 9 6`.

### 2. Quantos ficam prontos?
**Enunciado.** O disco tem 40 números, e a área, 10 lugares. Quantos números já estão no lugar definitivo depois da primeira passada?

**Resolução.** Quando o décimo entra na área, um sai na mesma hora. No fim, sobram 9, e eles vão para o meio.

**Resposta:** 9 com certeza. Outros podem ter caído no lugar certo por acaso, mas o programa não sabe disso.

### 3. As voltas
**Enunciado.** São 500 números, com 50 lugares na área. Se as pontas sempre saírem do mesmo tamanho, quantas voltas no disco são precisas?

**Resolução.** Em cada passada, 49 ficam prontos, e o resto se divide em dois, arredondando para cima:

| Volta | Tamanho do maior trecho |
|---|---|
| 1 | 500 |
| 2 | 226 |
| 3 | 89 |
| 4 | 20 |

**Resposta:** 4. O trecho de 20 cabe na área e sai pronto.

### 4. Por que revezar?
**Enunciado.** Um colega quer ler sempre da esquerda, porque é mais simples. O que acontece quando um número grande aparece?

**Resolução.** O número grande tem de ser gravado na ponta direita. Mas nada foi lido de lá.

**Resposta:** ele apaga um número que ninguém leu. Só há lugar livre numa ponta depois de ler dela.

## Consertar

### 5. Dois números sumiram
**Enunciado.** O disco tinha 1, 2, 4, 6 e 7. Depois da passada, o 4 e o 6 sumiram. O que falta?
```c
int disco[5] = {1, 2, 3, 9, 7};
int area[2] = {4, 6};
int gravaEsq = 2, na = 0;
for (int i = 0; i < na; i++) {
    disco[gravaEsq + i] = area[i];
}
for (int i = 0; i < 5; i++) {
    printf("%d ", disco[i]);
}
printf("\n");
```

**Resposta na tela:**

```tela
1 2 3 9 7 
```

**Resolução.** O laço que devolve a área existe, mas `na` diz que ela está vazia. O 3 e o 9 são restos de números que já foram para outro lugar.

**Resposta:** `na` tem de ser 2, a quantidade que sobrou na área. O disco fica `1 2 4 6 7`.

### 6. Um sinal a mais
**Enunciado.** Alguém trocou `x > maior` por `x >= maior`, em `externo.c`. O resultado continua certo, mas com 40 números iguais e 3 lugares o programa ficou muito mais lento. Por quê?

**Resolução.** Com `>=`, todo número igual ao último que saiu da área para a direita vai direto para lá. A esquerda para de crescer.

**Resposta:** as pontas ficam desiguais, e são precisas mais voltas: as leituras passam de 138 para 286. Com `>`, o igual entra na área, e o lado que tem menos recebe o próximo.

### 7. Uma área de um lugar só
**Enunciado.** Por que os programas não aceitam `m` igual a 1?

**Resolução.** O primeiro número lido enche a área e sai na mesma hora. Depois de cada leitura, há um lugar livre só, na ponta de onde se leu.

**Resposta:** se o número precisa ir para a outra ponta, não há lugar, e ele apaga um que não foi lido. Com 2 lugares na área, sempre há um livre de cada lado na hora de gravar.

### 8. Os empates trocaram de lugar
**Enunciado.** As fichas têm nome e nota, e estavam em ordem de nome. Depois de ordenar por nota com o quicksort externo, quem empatou ficou fora da ordem dos nomes. É um erro?

**Resolução.** A ponta direita é gravada de trás para a frente. E a leitura vem das duas pontas, e não na ordem do arquivo.

**Resposta:** não é erro. O método **não é estável**. Se a ordem dos nomes importa, compare a nota e, no empate, o nome.

## Usar

### 9. Os três maiores
**Enunciado.** Muitos números chegam, um de cada vez, e só três cabem na memória. No fim, mostre os três maiores.

**Resposta em C:**

```c
int chegam[8] = {4, 9, 1, 7, 7, 3, 8, 2};
int area[3] = {0};
int na = 0;
for (int k = 0; k < 8; k++) {
    int x = chegam[k];
    if (na < 3 || x > area[0]) {
        int i = 0;
        if (na < 3) {
            i = na;
            na++;
            while (i > 0 && area[i - 1] > x) {
                area[i] = area[i - 1];
                i--;
            }
        } else {
            while (i < 2 && area[i + 1] < x) {
                area[i] = area[i + 1];
                i++;
            }
        }
        area[i] = x;
    }
}
printf("%d %d %d\n", area[0], area[1], area[2]);
```

Na tela:

```tela
7 8 9
```

**Resolução.** A área guarda os três maiores até agora, em ordem. Um número só entra se for maior que o menor deles, e o menor sai.

**Resposta:** 7, 8 e 9. É a área do capítulo, com uma saída só. O disco inteiro é lido uma vez.

### 10. Quanto tempo leva?
**Enunciado.** São um milhão de números, com 10.000 na memória e blocos de 100. Ler ou gravar um bloco leva 10 milésimos de segundo. Quanto demora cada método?

**Resolução.** São 10.000 blocos. Cada volta lê e grava todos: 20.000 × 0,01 = 200 segundos. O programa `custo.c` diz as voltas.

**Resposta:** o quicksort externo, com 7 voltas, leva até 1.400 segundos, ou 23 minutos e 20 segundos. A intercalação, com 3, leva 600 segundos, ou 10 minutos.

### 11. Qual dos dois?
**Enunciado.** Escolha o método para cada caso:
1. um arquivo de 80 gigabytes, num disco de 100, sem outro disco;
2. o mesmo arquivo, com um disco vazio ao lado;
3. um arquivo que cabe inteiro na memória.

**Resolução.** Olhe primeiro se há espaço para uma cópia.

**Resposta:**
1. Quicksort externo: sobram 20 gigabytes, e a cópia não cabe.
2. Intercalação, que dá menos voltas.
3. Nenhum dos dois: leia tudo, ordene na memória e grave.

### 12. Com um arquivo de verdade
**Enunciado.** O que muda em `externo.c` se o disco for um arquivo binário, e não um vetor?

**Resolução.** Só dois pontos tocam o disco: ler de uma posição e gravar numa posição. Troque cada um por uma função.

**Resposta:**
- abra o arquivo com `"r+b"`, que permite ler e gravar;
- a posição `i` do vetor vira `i × sizeof(int)` bytes, com `fseek`;
- leia com `fread` e grave com `fwrite`, e confira se cada um devolveu a quantidade pedida;
- entre uma leitura e uma gravação no mesmo arquivo, o C exige um `fseek`;
- trabalhe com uma **cópia** do arquivo nos testes. Se o programa parar no meio, há números só na memória, e eles se perdem.

Um número por vez já funciona, mas é lento. Para ganhar tempo, leia e grave blocos inteiros, com uma área separada para cada ponta.
