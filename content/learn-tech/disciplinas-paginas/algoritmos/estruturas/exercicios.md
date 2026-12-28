# Estruturas: exercícios resolvidos

A descrição da ficha fica fora do `main`. As outras linhas soltas ficam dentro.

## Entender

### 1. Quem mudou?
**Enunciado.** O que aparece?
```c
typedef struct {
    int hora, minuto;
} Hora;
Hora a = {8, 30};
Hora b = a;
a.hora = 10;
b.minuto = 0;
printf("%d %d\n", a.hora, a.minuto);
printf("%d %d\n", b.hora, b.minuto);
```

**Resposta na tela:**

```tela
10 30
8 0
```

**Resolução.** O `=` copiou os valores daquele momento. Depois, cada ficha segue a sua vida.

### 2. Ache os quatro erros
**Enunciado.**
```c
typedef struct {
    char nome[21];
    int ramal;
} Contato

Contato a = {"Eva", 201};
Contato b = {"Rui", 305};
a.nome = "Lia";
if (a == b) {
    printf("%d\n", ramal);
}
```

**Resposta.**
1. Falta o `;` depois de `} Contato`.
2. Um texto não é trocado com `=`. O certo é `strcpy(a.nome, "Lia");`.
3. Não há `==` entre fichas. Compare os campos.
4. `ramal` sozinho não existe. De quem? O certo é `a.ramal`.

### 3. Ficha, vetor ou matriz?
**Enunciado.** Como você guardaria:
1. a temperatura de cada hora de um dia;
2. o título, o ano e a duração de um filme;
3. os filmes de uma coleção;
4. um tabuleiro de damas?

**Resposta.**
1. Vetor de 24 `double`: mesmo tipo, e a posição é a hora.
2. Estrutura: tipos e significados diferentes.
3. Vetor de estruturas.
4. Matriz de 8 por 8.

## Uma ficha

### 4. Que horas acaba?
**Enunciado.** Um filme começa às 23:50 e dura 20 minutos. Escreva uma função que recebe a hora e a duração e devolve a hora do fim.

**Resolução.** Somar direto nos minutos daria 70. Transforme tudo em minutos: 23 × 60 + 50 + 20 = 1450. O dia tem 1440: `1450 % 1440` é 10. Volte para horas e minutos: `10 / 60` é 0, e `10 % 60` é 10.

**Resposta:** 00:10. Programa `horario.c`. O `%02d` completa com zero à esquerda.

### 5. Esta data existe?
**Enunciado.** Confira se uma data existe. Cuidado com 29 de fevereiro.

**Resolução.** Um vetor guarda os dias de cada mês. Fevereiro tem 29 quando o ano divide por 4. Os terminados em 00 são exceção: só valem os que dividem por 400. Assim, 2000 teve o dia 29, e 1900, não.

Confira o **mês primeiro**. Ele vira posição do vetor, e um mês 13 passaria do fim. O `&&` para no primeiro "não", e por isso a ordem protege.

**Resposta:** função `valida`, em `data.c`.

### 6. Qual vem antes?
**Enunciado.** Com duas datas válidas, diga qual vem antes.

**Resolução.** Compare do campo que pesa mais para o que pesa menos: ano, mês, dia. Só olhe o seguinte quando o anterior empatar.

**Resposta:** função `vemAntes`, em `data.c`.

### 7. Somar frações
**Enunciado.** Some 1/6 e 1/3 sem usar `double`.

**Resolução.** Cruze: (1 × 3 + 1 × 6) / (6 × 3) = 9/18. Para simplificar, divida os dois pelo maior número que divide ambos, que é 9.

**Resposta:** 1/2. Programa `fracao.c`. A função devolve a ficha com os dois números.

## Vetor de fichas

### 8. Teste de mesa
**Enunciado.** O que aparece?
```c
typedef struct {
    int codigo, qtd;
} Item;
Item v[3] = {{7, 3}, {9, 5}, {4, 8}};
int m = 0;
for (int i = 1; i < 3; i++) {
    if (v[i].codigo < v[m].codigo) {
        m = i;
    }
}
printf("%d %d\n", v[m].codigo, v[m].qtd);
```

**Resposta na tela:**

```tela
4 8
```

**Resolução.** Acha o menor **código**, e não a menor quantidade. Como guarda a posição, tem a ficha inteira no fim.

### 9. Lista de compras
**Enunciado.** Cada item tem código, quantidade e mínimo. Mostre quanto comprar de cada um para voltar ao mínimo.

**Resolução.** A conta de uma ficha vai para uma função: `falta(itens[i])`. O laço só percorre e mostra. Uma variável conta as compras, para avisar quando não há nenhuma.

**Resposta:** programa `estoque.c`.

### 10. Procurar um nome
**Enunciado.** Ache o ramal de uma pessoa pelo nome.

**Resolução.** É a busca do capítulo 4, com o `strcmp` do capítulo 5. A função devolve a posição, ou −1.

**Resposta:** programa `agenda.c`. Conferir o −1 vem antes de usar `agenda[onde]`.

### 11. Quem está na frente?
**Enunciado.** Cada time tem nome, pontos e saldo de gols. Ganha quem tem mais pontos. No empate, o de maior saldo.

**Resolução.** Uma função recebe dois times e devolve o melhor. O laço guarda o líder até agora e o compara com o seguinte.

**Resposta:** programa `placar.c`. A regra está num lugar só: para criar outro desempate, muda-se uma função.

### 12. A ficha não mudou
**Enunciado.** Era para aparecer 45. O que aparece, e como consertar?
```c
typedef struct {
    int hora, minuto;
} Hora;
void atrasar(Hora h) {
    h.minuto = h.minuto + 15;
}
int main(void) {
    Hora a = {8, 30};
    atrasar(a);
    printf("%d\n", a.minuto);
    return 0;
}
```

**Resposta na tela:**

```tela
30
```

**Resolução.** A função mudou a cópia. Troque `void` por `Hora`, termine com `return h;` e chame com `a = atrasar(a);`.
