# Hash perfeito: exercícios resolvidos

Algumas respostas citam um programa pelo nome. O código inteiro dele entra nesta página quando terminar de ser compilado e testado.

As linhas soltas ficam dentro do `main`. As posições contam a partir de 0.

## Entender

### 1. Tentar no papel
**Enunciado.** As chaves são 12, 7 e 23, e há 5 lugares. A conta é `a * chave % 31 % 5`. Tente `a` igual a 1, 2 e 3. Qual serve?

**Resolução.**

| `a` | 12 | 7 | 23 |
|---|---|---|---|
| 1 | 2 | 2 | 3 |
| 2 | 4 | 4 | 0 |
| 3 | 0 | 1 | 2 |

**Resposta:** o 3. Com 1 e com 2, o 12 e o 7 vão juntos.

### 2. Quantos lugares?
**Enunciado.** Seis chaves formaram grupos de 3, 1, 0, 2, 0 e 0. Quantos lugares pede o segundo nível? E uma tabela só, com n × n?

**Resolução.** Some os quadrados: 9 + 1 + 0 + 4 + 0 + 0 = 14.

**Resposta:** 14 lugares, contra 36.

### 3. A chance com cinco
**Enunciado.** Cinco chaves caem em lugares sorteados. Qual é a chance de ninguém colidir com 5 lugares? E com 25?

**Resolução.** A primeira pode cair em qualquer um. Para cada chave seguinte, sobra um lugar livre a menos.
- Com 5: 5/5 × 4/5 × 3/5 × 2/5 × 1/5 = 0,0384.
- Com 25: 25/25 × 24/25 × 23/25 × 22/25 × 21/25 = 0,6529.

**Resposta:** 3,84% e 65,29%.

### 4. Serve ou não serve?
**Enunciado.** Para quais listas você usaria um hash perfeito: as siglas dos estados, os contatos do telefone, as palavras de uma linguagem, os itens de um carrinho de compras?

**Resolução.** Pergunte se a lista é conhecida antes e se ela muda.

**Resposta:** as siglas e as palavras da linguagem. Contatos e carrinho mudam o tempo todo: use uma tabela hash comum.

## Consertar

### 5. Nenhum multiplicador serve
**Enunciado.** Um colega tirou o primo da conta. Com 5 lugares, por que nenhum `a` separa o 7 do 12?
```c
int serve = 0;
for (int a = 1; a <= 1000; a++) {
    if (a * 7 % 5 != a * 12 % 5) {
        serve++;
    }
}
printf("%d\n", serve);
```

**Resposta na tela:**

```tela
0
```

**Resolução.** 12a é 7a + 5a. Somar um múltiplo de 5 não muda o resto por 5.

**Resposta:** use `a * chave % PRIMO % 5`, com um primo maior que todas as chaves. O primeiro resto quebra essa coincidência.

### 6. A tabela suja
**Enunciado.** O colega esqueceu de limpar a tabela entre uma tentativa e outra. O 3 servia. Por que ele foi recusado?
```c
int k[3] = {12, 7, 23};
int ocupado[5] = {0};
int achou = 0;
for (int a = 1; a <= 3; a++) {
    int livre = 1;
    for (int i = 0; i < 3; i++) {
        int h = a * k[i] % 31 % 5;
        if (ocupado[h] == 1) {
            livre = 0;
        }
        ocupado[h] = 1;
    }
    if (livre == 1) {
        achou = a;
    }
}
printf("%d\n", achou);
```

**Resposta na tela:**

```tela
0
```

**Resolução.** As marcas das tentativas com 1 e 2 continuam lá. Na terceira, os lugares já parecem ocupados.

**Resposta:** declare `ocupado` **dentro** do laço do `a`, com `{0}`. Assim, ele nasce limpo em cada tentativa.

### 7. O primo pequeno demais
**Enunciado.** O primo é 31, e as chaves são 5 e 36. Dá para achar um multiplicador?

**Resolução.** 36 é 5 + 31. As duas chaves deixam o mesmo resto por 31, com qualquer `a`.

**Resposta:** não. O primo precisa ser maior que a maior chave. Em `procura.c`, as chaves vão até 9.999, e o primo é 10.007.

### 8. A conta que não cabe
**Enunciado.** Um colega aumentou as chaves para até 1.000.000 e trocou o primo por 1.000.003. O que falta mudar?

**Resolução.** O produto `a * chave` pode passar de 1.000.000.000.000. Um `int` comum vai até 2.147.483.647, e passar disso é um erro sem resultado definido.

**Resposta:** faça a conta em `long long`, que vai até perto de 9 × 10¹⁸: `(long long) a * chave % PRIMO % m`.

## Usar

### 9. Os dias da semana
**Enunciado.** Em seg, ter, qua, qui, sex, sab e dom, a terceira letra nunca se repete. Qual é o menor número de lugares que separa as sete com `(letra - 'a') % m`?

**Resposta em C:**

```c
char letra[8] = "graixbm";
int menor = 0;
for (int m = 7; m <= 26 && menor == 0; m++) {
    int ocupado[26] = {0};
    int livre = 1;
    for (int i = 0; i < 7; i++) {
        int h = (letra[i] - 'a') % m;
        if (ocupado[h] == 1) {
            livre = 0;
        }
        ocupado[h] = 1;
    }
    if (livre == 1) {
        menor = m;
    }
}
printf("%d\n", menor);
```

Na tela:

```tela
10
```

**Resolução.** O laço começa em 7, porque sete chaves não cabem em menos lugares. Ele para no primeiro tamanho sem colisão.

**Resposta:** 10 lugares, e três ficam vazios.

### 10. Por que 834?
**Enunciado.** Em `procura.c`, com 12, 7 e 23 em 5 lugares, o primeiro multiplicador que serve é o 834. Por que nenhum menor?

**Resolução.** O primo é 10.007. Enquanto `12 * a` for menor que ele, o primeiro resto não muda nada, e o 12 e o 7 vão juntos, como no exercício 5. Isso vale até 833, porque 12 × 833 = 9.996.

**Resposta:** com 834, o produto é 10.008, e o resto passa a ser 1. Quem não quiser esse começo lento pode sortear o `a`, em vez de começar no 1.

### 11. Uma chave nova
**Enunciado.** A tabela de dois níveis está pronta, e chega mais uma chave. É preciso refazer tudo?

**Resolução.** Ache o grupo dela. O grupo passa de c para c + 1 chaves, e precisa de mais lugares e, talvez, de outro multiplicador.

**Resposta:** só o grupo precisa de uma função nova. Mas, com todos os grupos no mesmo vetor, os seguintes têm de ser empurrados. Se chegam chaves toda hora, use uma tabela hash comum.

### 12. Como testar?
**Enunciado.** Que testes você faria para uma tabela com hash perfeito?

**Resolução.** Pense em quem está na lista e em quem não está.

**Resposta:**
1. Procurar **todas** as chaves da lista: cada uma deve ser achada.
2. Procurar valores de fora, inclusive os que caem num lugar ocupado.
3. Uma lista de uma chave só, a menor e a maior chave permitidas.
4. Uma chave repetida, que deve ser recusada sem travar.
