# Grafos em uso: exercícios resolvidos

Algumas respostas citam um programa pelo nome. O código inteiro dele entra nesta página quando terminar de ser compilado e testado.

As linhas soltas ficam dentro do `main`. As posições contam a partir de 0.

## Entender

### 1. A ordem do bolo
**Enunciado.** São 5 tarefas: 1 bater a massa, 2 untar a forma, 3 assar, 4 fazer o recheio e 5 rechear. As regras são 1 → 3, 2 → 3, 3 → 5 e 4 → 5. Em que ordem `tarefas.c` as põe?

**Resolução.** As tarefas 1, 2 e 4 não esperam ninguém, e entram na fila nessa ordem. A 3 só fica livre depois da 1 e da 2. A 5 espera a 3 e a 4.

**Resposta:** 1 2 4 3 5. Também estaria certo 4 1 2 3 5, entre outras.

### 2. O cabo mais barato
**Enunciado.** Os cabos possíveis são: 1–2 por 4, 1–3 por 2, 2–3 por 1, 2–4 por 7, 3–4 por 5, 4–5 por 3 e 1–5 por 9. Quais comprar para ligar os 5 pontos?

**Resolução.**

| Cabo | Preço | Compra? |
|---|---|---|
| 2–3 | 1 | sim |
| 1–3 | 2 | sim |
| 4–5 | 3 | sim |
| 1–2 | 4 | não, já estão ligados |
| 3–4 | 5 | sim |

**Resposta:** quatro cabos, com total 11. Os de 7 e de 9 nem são olhados.

### 3. Quantos passos?
**Enunciado.** Quantos passos tem o menor caminho de `E` até `S`? O `#` é parede.
```
E.#..
..#.S
.....
##.#.
```

**Resolução.** Escreva em cada casa livre a distância até a entrada:

| \ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| **0** | 0 | 1 | # | 7 | 8 |
| **1** | 1 | 2 | # | 6 | 7 |
| **2** | 2 | 3 | 4 | 5 | 6 |
| **3** | # | # | 5 | # | 7 |

**Resposta:** 7 passos. A saída está na linha 1, coluna 4.

### 4. Ir e voltar
**Enunciado.** As ruas são 1 → 2, 2 → 3, 3 → 1, 3 → 4 e 4 → 2. Dá para ir de qualquer esquina a qualquer outra? E se a rua 4 → 2 fechar?

**Resolução.** Seguindo as setas a partir da 1: 2, 3 e 4. Ao contrário, chegam à 1: a 3, depois a 2, e depois a 4, pela rua 4 → 2.

**Resposta:** dá. Sem a 4 → 2, não: quem entra na 4 não sai mais.

## Consertar

### 5. O grupo que se partiu
**Enunciado.** O grupo de 1 e 2 e o grupo de 3 e 4 foram juntados pela amizade entre a 2 e a 4. Por que a 3 ficou de fora?
```c
int pai[5] = {0, 1, 1, 3, 3};
pai[4] = 2;
int x = 3, y = 4;
while (pai[x] != x) {
    x = pai[x];
}
while (pai[y] != y) {
    y = pai[y];
}
printf("a 3 chega em %d, e a 4, em %d\n", x, y);
```

**Resposta na tela:**

```tela
a 3 chega em 3, e a 4, em 1
```

**Resolução.** Só a seta da 4 mudou. A 3 representava o grupo e continua apontando para si mesma.

**Resposta:** suba antes. Quem muda é a seta de quem representa: `pai[3] = 1`.

### 6. A tarefa que entra duas vezes
**Enunciado.** O colega põe a tarefa na fila cada vez que ela passa a esperar uma a menos. A 3 espera a 1 e a 2. O que acontece?
```c
int a[2] = {1, 2};
int falta[4] = {0, 0, 0, 2};
int fila[4] = {1, 2, 0, 0};
int fim = 2;
for (int ini = 0; ini < 2; ini++) {
    if (a[ini] == fila[ini]) {
        falta[3]--;
        fila[fim] = 3;
        fim++;
    }
}
printf("%d %d %d %d\n", fila[0], fila[1], fila[2], fila[3]);
```

**Resposta na tela:**

```tela
1 2 3 3
```

**Resolução.** A 3 entrou quando ainda faltava a 2, e entrou de novo depois.

**Resposta:** depois de diminuir, pergunte se deu **zero**, e só então ponha na fila. Isso acontece uma vez só para cada tarefa.

### 7. Uma fila pequena demais
**Enunciado.** Num labirinto de 20 por 20, um colega fez a fila com 40 lugares, porque "a onda nunca é maior que duas laterais". Está certo?

**Resolução.** O tamanho da onda é uma coisa. Mas em `labirinto.c` a fila não reaproveita os lugares: `ini` e `fim` só crescem. Cada casa livre entra uma vez.

**Resposta:** não. São precisos até 400 lugares, um por casa. Para usar menos, faça uma fila circular.

### 8. O caminho que atravessa a quina
**Enunciado.** O jogo só deixa andar para os lados, para cima e para baixo. Mas o boneco passa na diagonal entre duas paredes. Onde procurar?

**Resolução.** Os passos saem dos vetores `dl` e `dc`. Se em alguma posição os dois são diferentes de zero, aquele passo é na diagonal.

**Resposta:** em cada par, um dos dois tem de ser 0. Os quatro passos certos são (−1, 0), (0, 1), (1, 0) e (0, −1).

## Usar

### 9. Quantas ilhas?
**Enunciado.** No mapa, 1 é terra e 0 é água. Conte as ilhas. Terra que só se encosta pela quina é de ilhas diferentes.

**Resposta em C:**

```c
int m[3][4] = {{1, 1, 0, 0}, {0, 1, 0, 1}, {1, 0, 0, 1}};
int filaL[12] = {0}, filaC[12] = {0};
int dl[4] = {-1, 0, 1, 0};
int dc[4] = {0, 1, 0, -1};
int ilhas = 0;
for (int casa = 0; casa < 12; casa++) {
    if (m[casa / 4][casa % 4] == 1) {
        int ini = 0, fim = 1;
        ilhas++;
        filaL[0] = casa / 4;
        filaC[0] = casa % 4;
        m[casa / 4][casa % 4] = 2;
        while (ini < fim) {
            for (int d = 0; d < 4; d++) {
                int l = filaL[ini] + dl[d], c = filaC[ini] + dc[d];
                if (l >= 0 && l < 3 && c >= 0 && c < 4 && m[l][c] == 1) {
                    m[l][c] = 2;
                    filaL[fim] = l;
                    filaC[fim] = c;
                    fim++;
                }
            }
            ini++;
        }
    }
}
printf("%d\n", ilhas);
```

Na tela:

```tela
3
```

**Resolução.** Cada terra ainda não vista começa uma ilha nova. A busca marca com 2 tudo o que está ligado a ela.

**Resposta:** 3 ilhas: a de cima, a da direita e a casa sozinha embaixo.

### 10. Quantas amizades faltam?
**Enunciado.** Numa turma de 30 pessoas, as amizades formam 6 grupos. Quantas amizades novas, no mínimo, juntam todo mundo?

**Resolução.** Cada amizade nova entre grupos diferentes diminui a conta em 1.

**Resposta:** 5. É por isso que `grupos.c` guarda a quantidade de grupos: ela cai 1 a cada junção de verdade.

### 11. Fazer ao mesmo tempo
**Enunciado.** No bolo do exercício 1, cada tarefa leva 1 hora, e há gente de sobra. Em quantas horas fica pronto?

**Resolução.** Na primeira hora, 1, 2 e 4. Na segunda, a 3. Na terceira, a 5.

**Resposta:** 3 horas. Quem manda é o caminho mais longo de setas, 1 → 3 → 5, e não a quantidade de tarefas.

### 12. Que grafo é este?
**Enunciado.** Diga o que é vértice, o que é aresta e qual método usar:
1. descobrir se uma planilha tem uma fórmula que depende dela mesma;
2. pintar uma área fechada de um desenho;
3. ligar 8 prédios com a menor metragem de fibra.

**Resolução.** Procure a pergunta parecida na primeira tabela do capítulo.

**Resposta:**
1. Vértice: célula. Aresta: "é usada por". Ordem topológica: se sobrar célula, há um ciclo.
2. Vértice: ponto da imagem. Aresta: vizinho da mesma cor. Busca, como no labirinto.
3. Vértice: prédio. Aresta: trecho possível, com a metragem. Árvore geradora mínima.
