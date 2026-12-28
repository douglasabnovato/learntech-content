# Contagem e radix: exercícios resolvidos

Algumas respostas citam um programa pelo nome. O código inteiro dele entra nesta página quando terminar de ser compilado e testado.

As linhas soltas ficam dentro do `main`. As posições contam a partir de 0.

## Entender

### 1. Contar no papel
**Enunciado.** Ordene 3, 1, 4, 1, 5, 3 e 1 por contagem.

**Resolução.**

| Valor | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Quantos | 3 | 0 | 2 | 1 | 1 |

**Resposta:** 1 1 1 3 3 4 5. A soma dos contadores é 7, a quantidade de valores. Essa conta é um bom teste.

### 2. Onde cada um começa
**Enunciado.** Com as mesmas quantidades, em que posição começa cada valor?

**Resolução.** Some as quantidades de quem vem antes.

| Valor | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Começa em | 0 | 3 | 3 | 5 | 6 |

**Resposta:** 0, 3, 3, 5 e 6. O 2 e o 3 têm o mesmo começo, porque não há nenhum 2.

### 3. Radix no papel
**Enunciado.** Ordene 63, 308, 5, 250, 418 e 91 com o radix. Mostre cada passada.

**Resolução.**

| Passada | Vetor |
|---|---|
| unidades | 250 91 63 5 308 418 |
| dezenas | 5 308 418 250 63 91 |
| centenas | 5 63 91 250 308 418 |

Na passada das unidades, o 308 e o 418 têm algarismo 8, e ficam na ordem em que vieram. Na das dezenas, o 5 e o 308 têm 0: falta de algarismo conta como zero.

### 4. Vale a pena?
**Enunciado.** Em qual caso a contagem é melhor: 1.000.000 de idades, de 0 a 120, ou 100 números de 0 a 1.000.000.000?

**Resolução.** No primeiro, são 121 contadores e um milhão de valores: perto de 1.000.121 passos. Por comparação, seriam perto de 20 milhões, porque log₂ de 1 milhão é quase 20.

No segundo, seria preciso percorrer 1 bilhão de contadores para achar 100 valores.

**Resposta:** no primeiro. No segundo, compare: 100 × 7 = 700 comparações, mais ou menos.

## Consertar

### 5. Uma nota some
**Enunciado.** As notas vão de 0 a 10. Por que o 10 não apareceu?
```c
int notas[4] = {10, 7, 0, 7};
int quantas[11] = {0};
for (int i = 0; i < 4; i++) {
    quantas[notas[i]]++;
}
for (int x = 0; x < 10; x++) {
    for (int k = 0; k < quantas[x]; k++) {
        printf("%d ", x);
    }
}
printf("\n");
```

**Resposta na tela:**

```tela
0 7 7 
```

**Resolução.** De 0 a 10 são 11 notas. O vetor tem 11 lugares, mas o laço da escrita para no 9.

**Resposta:** use `x < 11`. Melhor ainda: dê um nome a esse número com `#define` e use o nome nos dois lugares.

### 6. Quem chegou antes?
**Enunciado.** O colega passou pelas fichas de trás para a frente. A ordem das notas está certa. O que mudou?
```c
char nome[3] = {'A', 'B', 'C'};
int nota[3] = {7, 3, 7};
int posicao[11] = {0};
char pronta[3] = {0};
posicao[7] = 1;
for (int i = 2; i >= 0; i--) {
    pronta[posicao[nota[i]]] = nome[i];
    posicao[nota[i]]++;
}
printf("%c %c %c\n", pronta[0], pronta[1], pronta[2]);
```

**Resposta na tela:**

```tela
B C A
```

**Resolução.** O C e o A têm a mesma nota, e o A chegou antes. De trás para a frente, o C é visto primeiro e pega o primeiro lugar.

**Resposta:** a ordenação deixou de ser estável. Passe do começo para o fim. Outra saída, que aparece em muitos livros, é guardar onde cada nota **termina** e andar de trás para a frente nos dois.

### 7. O radix que não termina
**Enunciado.** Um colega escreveu `while (maior / casa > 0)` e, dentro, `casa *= 10`. O maior número é 2.000.000.000. O que acontece?

**Resolução.** A casa chega a 1.000.000.000, e a divisão ainda dá 2. A próxima casa seria 10.000.000.000, que não cabe num `int` comum, de até 2.147.483.647. Em C, passar desse limite é um erro sem resultado definido.

**Resposta:** o programa pode dar qualquer resultado, ou não terminar. Em `radix.c`, o maior é dividido por 10 a cada passada, e a casa só cresce se ainda houver algarismo.

### 8. O teste que não testa
**Enunciado.** Para testar uma ordenação, um colega confere só se cada valor é menor ou igual ao seguinte. A função abaixo passa no teste. Ela está certa?
```c
int v[3] = {5, 2, 9};
for (int i = 0; i < 3; i++) {
    v[i] = 0;
}
int certo = 1;
for (int i = 1; i < 3; i++) {
    if (v[i - 1] > v[i]) {
        certo = 0;
    }
}
printf("%d: %d %d %d\n", certo, v[0], v[1], v[2]);
```

**Resposta na tela:**

```tela
1: 0 0 0
```

**Resolução.** Três zeros estão em ordem, mas não são os valores de antes.

**Resposta:** não. Falta conferir se os valores são os mesmos, por exemplo comparando com outra ordenação, como em `provas.c`.

## Usar

### 9. A letra mais comum
**Enunciado.** Ache a letra que mais aparece numa palavra minúscula, sem acento.

**Resposta em C:**

```c
char palavra[8] = "arara";
int quantas[26] = {0};
for (int i = 0; palavra[i] != '\0'; i++) {
    quantas[palavra[i] - 'a']++;
}
int melhor = 0;
for (int k = 1; k < 26; k++) {
    if (quantas[k] > quantas[melhor]) {
        melhor = k;
    }
}
printf("%c: %d\n", 'a' + melhor, quantas[melhor]);
```

Na tela:

```tela
a: 3
```

**Resolução.** `palavra[i] - 'a'` leva o `a` para 0 e o `z` para 25. No empate, fica a que vem antes no alfabeto.

### 10. Anagramas
**Enunciado.** Como saber se "roma" e "amor" têm as mesmas letras, sem ordenar nenhuma?

**Resposta.** Conte as letras da primeira somando 1 e as da segunda tirando 1. Se todos os contadores terminam em 0, são anagramas. É o que faz `anagrama.c`, com um vetor só.

### 11. Datas em ordem
**Enunciado.** Como ordenar datas com o radix?

**Resolução.** Da parte que vale menos para a que vale mais: primeiro o dia, depois o mês, depois o ano. Cada passada é uma contagem estável: 31 contadores, depois 12, depois os anos da faixa.

**Resposta:** três passadas. Outra saída é transformar a data num número só, como 20261226, e ordenar esse número.

### 12. Diminuir o caso
**Enunciado.** Uma ordenação falha com 8 5 3 8 1, e só quando há valores repetidos. Qual é o menor caso que você guardaria?

**Resolução.** Tire um valor de cada vez. Sem o 5, ainda falha? Sem o 3? Sem o 1? Se o defeito depende só da repetição, sobra 8 8.

**Resposta:** 8 8, com dois valores. Com ele, dá para acompanhar o programa linha a linha no papel.
