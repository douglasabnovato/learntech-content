# Decidir e repetir

Este capítulo usa só o que os capítulos 1 e 2 ensinaram.

## A ideia do capítulo em quatro linhas
- Um teste é uma pergunta de sim ou não.
- Com `if`, a resposta decide qual linha roda.
- Com `while`, `do` e `for`, a resposta decide se repete.
- Todo laço precisa de algo que mude, para um dia a resposta ser não.

## Fazer uma pergunta
| Sinal | Pergunta |
|---|---|
| `a == b` | é igual? |
| `a != b` | é diferente? |
| `a < b` e `a > b` | é menor? é maior? |
| `a <= b` e `a >= b` | é menor ou igual? é maior ou igual? |

Em C, a resposta é um número: **0 é não, e 1 é sim**. Quando o programa olha a resposta, qualquer valor diferente de zero vale sim.

### `=` guarda, `==` compara
`x = 3` põe 3 em `x`. `x == 3` pergunta se `x` vale 3. Trocar um pelo outro num teste compila, muda a variável e quase sempre responde sim. O compilador costuma avisar.

### Juntar perguntas
| Sinal | Leia | É sim quando |
|---|---|---|
| `&&` | e | as duas são sim |
| `\|\|` | ou | pelo menos uma é sim |
| `!` | não | a pergunta é não |

O programa para assim que souber a resposta. Em `n != 0 && 10 / n > 2`, se `n` for zero, a primeira já é não, e a divisão nem é feita. Por isso a ordem importa.

**Um intervalo são duas perguntas.** Para saber se `x` está entre 1 e 5:

```c
x >= 1 && x <= 5
```

A forma da matemática, `1 <= x <= 5`, compila, mas faz outra coisa: compara 5 com a resposta da primeira pergunta, que é 0 ou 1. Dá sempre sim.

### Cuidado com números com parte decimal
O `double` guarda aproximações. `0.1 + 0.2 == 0.3` responde **não**. Para comparar igualdade, prefira inteiros, como centavos.

## Decidir

### `if` e `else`
```c
if (compra >= 150) {
    frete = 0;
} else {
    frete = 18;
}
```

Se a resposta é sim, roda o primeiro bloco. Senão, roda o segundo. Nunca os dois. O `else` é opcional: sem ele, se a resposta é não, o programa só segue em frente.

O **bloco** é o que está entre `{` e `}`. Sem as chaves, só **uma** linha pertence ao `if`, mesmo que o recuo sugira duas. Use chaves sempre.

Não ponha `;` depois dos parênteses. `if (x > 0);` termina ali, e o bloco de baixo roda em qualquer caso.

### Vários caminhos
```c
if (carga < 20) {
    printf("Baixa\n");
} else if (carga < 80) {
    printf("Media\n");
} else {
    printf("Cheia\n");
}
```

As perguntas são feitas de cima para baixo, e a primeira resposta sim fica com a vez. Quem chega à segunda pergunta já tem 20 ou mais, e não é preciso repetir isso.

### `switch`: escolher por um valor exato
```c
switch (cor) {
    case 'v':
        printf("Siga\n");
        break;
    case 'r':
        printf("Pare\n");
        break;
    default:
        printf("Cor desconhecida\n");
}
```

- Serve para inteiros e caracteres, comparados com valores fixos. Não serve para faixas nem para `double`.
- O `case` marca **onde entrar**. O `break` marca onde sair. Sem ele, o programa segue pelo caso de baixo.
- O `default` recebe o que não combinou com nenhum caso.

## Repetir

### `while`: pergunta antes
```c
while (total < meta) {
    total = total + porSemana;
    semanas = semanas + 1;
}
```

Se a resposta é sim, roda o bloco e **volta para a pergunta**. Se já começa com não, o bloco não roda nenhuma vez.

Três cuidados, em todo laço:
1. **Antes:** que valor as variáveis têm na primeira pergunta?
2. **Dentro:** o que muda, para a resposta um dia ser não?
3. **Depois:** quanto valem as variáveis quando ele acaba?

Se nada muda, o laço não termina. No terminal, Ctrl+C interrompe o programa.

### `do while`: pergunta depois
```c
do {
    scanf("%d", &n);
} while (n < 1 || n > 5);
```

O bloco roda ao menos uma vez. É bom para pedir de novo até a resposta servir. Repare no `;` do fim.

E se a pessoa digitar uma letra? O `scanf` não lê nada, a letra fica na fila, e o laço repete para sempre. A saída é olhar o que o `scanf` responde: **quantos valores ele leu**.

```c
if (scanf("%d", &n) != 1) {
    printf("Isso nao e um numero\n");
    return 0;
}
```

### `for`: quando se sabe quantas vezes
```c
for (int i = 0; i < 3; i++) {
    printf("*");
}
```

| Parte | Quando roda |
|---|---|
| `int i = 0` | uma vez, no começo |
| `i < 3` | antes de cada volta |
| `i++` | depois de cada volta |

`i++` soma 1 ao `i`. Também existem `i--`, que tira 1, e `soma += i`, que é o mesmo que `soma = soma + i`.

**Começar do 0 e usar `<`** dá exatamente o número de voltas escrito. Com `<=`, dá uma a mais. O próximo capítulo mostra por que o zero é o costume em C.

O `i` criado no `for` só existe dentro dele.

### Um laço dentro do outro
Para cada volta do laço de fora, o de dentro roda **inteiro**. Com 3 voltas fora e 4 dentro, o bloco de dentro roda 12 vezes.

### Sair antes
O `break` também sai de um laço. O `continue` pula para a próxima volta. Use pouco: um laço com uma saída só é mais fácil de seguir.

## Cinco variáveis que aparecem sempre
| Papel | Começa com | Em cada volta |
|---|---|---|
| **contador** | 0 | soma 1 |
| **acumulador** | 0 | soma o valor lido |
| **maior até agora** | o primeiro valor | troca, se achar um maior |
| **sinal de parada** | o primeiro valor lido | lê o próximo |
| **sinalizador** | 0 | vira 1, se acontecer |

A média sai de duas delas: soma dividida por contador. **Antes de dividir, veja se o contador é zero.**

O sinal de parada, como o 0 que encerra a digitação, não entra na conta. Escolha um valor que nunca seria um dado de verdade.

### O sinalizador
É uma variável que guarda a resposta de uma pergunta sobre o caminho todo: **aconteceu alguma vez?** Em inglês, *flag*, que quer dizer bandeira. Ela começa abaixada, com 0, e é levantada, com 1, quando acontece:

```c
int teveFebre = 0;
for (int i = 0; i < 4; i++) {
    double t = 0;
    scanf("%lf", &t);
    if (t >= 37.8) {
        teveFebre = 1;
    }
}
if (teveFebre) {
    printf("Teve febre\n");
}
```

**O erro comum** é pôr um `else` que volta para 0. Aí a bandeira só conta como foi a **última** medida, e as outras se perdem. Uma vez levantada, ela fica.

## Somar uma série
Uma **série** é uma soma em que cada termo segue uma regra. É um acumulador em que o valor não vem do teclado: o programa o calcula.

### O termo sai do número da volta
Uma torta de 8 fatias é repartida por igual a cada noite. Na noite 1 vem 1 pessoa, na noite 2 vêm 2, e assim por diante. Quantas fatias come quem foi às 4 noites?

```c
double soma = 0;
for (int i = 1; i <= 4; i++) {
    soma = soma + 8.0 / i;
}
```

| i | termo | soma |
|---|---|---|
| 1 | 8.0000 | 8.0000 |
| 2 | 4.0000 | 12.0000 |
| 3 | 2.6667 | 14.6667 |
| 4 | 2.0000 | 16.6667 |

**Cuidado:** com `8 / i`, os dois lados são inteiros: a terceira noite daria 2, e o total, 16. É a divisão do [capítulo 1](/disciplinas/algoritmos/dados-entrada-e-saida).

### O sinal que alterna
Um elevador está no andar 10. Ele sobe 1, desce 2, sobe 3 e desce 4. Guarde o sinal numa variável e multiplique por −1:

```c
int andar = 10;
int sinal = 1;
for (int i = 1; i <= 4; i++) {
    andar = andar + sinal * i;
    sinal = -sinal;
}
```

Ele passa por 11, 9 e 12, e para no **8**.

### O termo sai do termo anterior
Em 1 + 1/1 + 1/(1×2) + 1/(1×2×3) + …, cada termo é o anterior dividido por mais um número. Não refaça a multiplicação inteira:

```c
double termo = 1, soma = 0;
int i = 1;
while (termo >= 0.001) {
    soma = soma + termo;
    termo = termo / i;
    i = i + 1;
}
```

Aqui ninguém diz quantos termos somar. O laço **para quando o termo fica pequeno**: 7 termos entram, e a soma dá 2.7181. É perto do número **e**, 2.71828…

**Parar quando o termo é pequeno só funciona se os termos diminuem depressa.** Em 1 + 1/2 + 1/3 + …, eles também diminuem, mas a soma cresce sem limite: o que ficou de fora nunca é pouco.

## Qual usar?
| Situação | Use |
|---|---|
| um caminho ou outro | `if` e `else` |
| faixas de valores | `else if` |
| um valor entre poucos fixos | `switch` |
| repetir um número conhecido de vezes | `for` |
| repetir até algo acontecer | `while` |
| perguntar ao menos uma vez | `do while` |

A [demonstração](/laboratorio/decidir-e-repetir) mostra a resposta de cada teste, linha a linha.

## Para conferir se entendeu
1. Quantas vezes roda o bloco de `for (int i = 2; i < 6; i++)`?
2. Com `x` igual a 10, o que faz `if (x = 5)`?
3. Qual é a diferença entre `while` e `do while` quando a primeira resposta é não?

<details>
<summary>Respostas</summary>

1. Quatro: com `i` valendo 2, 3, 4 e 5.
2. Muda `x` para 5 e responde sim, porque 5 não é zero.
3. O `while` não roda o bloco. O `do while` já rodou uma vez.

</details>
