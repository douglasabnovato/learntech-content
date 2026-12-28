# Funções: exercícios resolvidos

## Entender

### 1. Dê nome às partes
**Enunciado.** Em `int minutos(int episodios, int duracao)`, diga o nome da função, os parâmetros e o tipo de retorno. O que são o 8 e o 45 em `minutos(8, 45)`?

**Resposta.** O nome é `minutos`. Os parâmetros são `episodios` e `duracao`, os dois `int`. O tipo de retorno é o primeiro `int`. O 8 e o 45 são os argumentos.

### 2. Escreva só a primeira linha
**Enunciado.** Escreva a declaração de funções para: a) o preço de uma corrida, dados os quilômetros e o preço de cada um; b) mostrar uma linha de traços; c) quantas caixas cheias dá para montar, dados os ovos e quantos cabem por caixa.

**Resposta.**
```c
double precoCorrida(double km, double porKm);
void mostrarTracos(void);
int caixasCheias(int ovos, int porCaixa);
```

Os nomes podem ser outros. O que importa é o que entra e o que sai.

### 3. Ache os três erros
**Enunciado.**
```c
int triplo(int n);
{
    int r = 3 * n;
}

int main(void) {
    int x = triplo(4, 5);
    return 0;
}
```

**Resposta.**
1. Há um `;` depois de `int triplo(int n)`, na linha que abre o corpo.
2. Falta `return r;`. A função promete um `int` e não entrega. O compilador costuma só avisar, e a resposta pode ser qualquer valor.
3. A chamada entrega dois valores, e a função pede um.

## Fazer o teste de mesa

### 4. Nomes trocados
**Enunciado.** O que aparece na tela?
```c
int soma(int a, int b) {          // 1
    a = a + b;                    // 2
    return a;                     // 3
}                                 // 4
int main(void) {                  // 5
    int a = 1;                    // 6
    int b = 4;                    // 7
    int c = soma(b, a);           // 8
    printf("%d\n", a + c);        // 9
    return 0;                     // 10
}                                 // 11
```

**Resolução.** Vale a ordem, e não o nome. O `a` de `soma` recebe o valor de `b`, que é 4.

| linha | main: a | main: b | main: c | soma: a | soma: b |
|---|---|---|---|---|---|
| 6 | 1 | – | – | – | – |
| 7 | 1 | 4 | – | – | – |
| 8, chama | 1 | 4 | – | – | – |
| 1 | 1 | 4 | – | 4 | 1 |
| 2 | 1 | 4 | – | 5 | 1 |
| 3 | 1 | 4 | – | 5 | 1 |
| 8, volta | 1 | 4 | 5 | – | – |
| 9 | 1 | 4 | 5 | – | – |

**Resposta:** 6. O `a` de `main` continua 1, e 1 + 5 é 6.

### 5. O que muda?
**Enunciado.** A função `dobro` do programa `copia.c` muda o próprio parâmetro. Com `int a = 5;`, quanto vale `a` depois de cada linha, começando sempre do 5?
- a) `dobro(a);`
- b) `int b = dobro(a);`
- c) `a = dobro(a);`

**Resposta.** a) 5, e o 10 se perde. b) 5, e `b` vale 10. c) 10, porque o `main` guardou a resposta em `a`.

## Escrever

### 6. Preço com desconto
**Enunciado.** Escreva uma função que recebe o preço e o desconto em porcentagem e devolve o preço final.

**Resolução.**
1. **Recebe:** dois `double`.
2. **Devolve:** um `double`.
3. **Exemplo:** 80 com 10% dá 72.
4. **Conta:** o desconto é `preco * porcento / 100`. Tire do preço.

**Resposta:** programa `desconto.c`. Teste também os extremos: com 0%, o preço não muda; com 100%, dá 0.

### 7. Quantos minutos?
**Enunciado.** Uma série tem 8 episódios de 45 minutos. Outra tem 3 de 20. Quantos minutos dão as duas? Use uma função só.

**Resolução.**
```c
int minutos(int episodios, int duracao) {
    return episodios * duracao;
}
```

A função é chamada duas vezes na mesma conta:
```c
int total = minutos(8, 45) + minutos(3, 20);
```

**Resposta:** 360 + 60 = **420**. A solução está só aqui no texto.

### 8. Uma função dentro da outra
**Enunciado.** Com `int quadrado(int n)`, que devolve `n * n`, quanto dá `quadrado(3) + quadrado(4)`? E `quadrado(quadrado(2))`?

**Resolução.**
- A primeira soma duas respostas: 9 + 16 = **25**.
- Na segunda, a chamada de dentro roda antes e devolve 4. A de fora recebe 4 e devolve **16**.

A solução está só aqui no texto.

### 9. Tinta para a parede
**Enunciado.** Um litro cobre 10 metros quadrados. Leia a largura e a altura da parede e mostre a área e os litros. Separe em funções.

**Resolução.** São duas tarefas: `area` e `litros`. Como `litros` precisa da área, ela chama `area` em vez de repetir a conta. O rendimento é um parâmetro, porque muda de tinta para tinta.

**Confira:** 4 por 2,5 metros são 10 metros quadrados, ou 1 litro.

**Resposta:** programa `tinta.c`. Ele declara as funções antes do `main` e escreve os corpos depois.

### 10. O recibo
**Enunciado.** Mostre a quantidade, o preço e o subtotal de dois produtos, e depois o total.

**Resolução.** `subtotal` **devolve** um número, e `mostrarLinha` só **mostra**. O total precisa somar dois subtotais. Se `subtotal` apenas mostrasse o valor, não haveria o que somar.

**Resposta:** programa `recibo.c`. Com 2 cafés e 3 pães, o total é 9.00 + 3.75 = 12.75.

## Pensar

### 11. Vale a pena separar?
**Enunciado.** Para cada caso, diga se você criaria uma função: a) uma conta usada em três lugares; b) uma conta usada uma vez, mas difícil de entender; c) `int somaUm(int n)`, que devolve `n + 1`.

**Resposta.**
- **a)** Sim. Escrever três vezes é ter três lugares para errar.
- **b)** Sim. O nome explica a conta, e dá para testá-la sozinha.
- **c)** Quase nunca. `n + 1` já é claro, e o leitor teria de ir ver o que a função faz.
