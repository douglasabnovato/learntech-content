# Dados, entrada e saída

Não é preciso saber programar.

## A ideia do capítulo em quatro linhas
- Um programa é uma lista de ordens, feitas uma por vez, de cima para baixo.
- Uma variável é uma caixa com nome, que guarda um valor por vez.
- O tipo da caixa decide o que cabe nela e como a conta é feita.
- O teste de mesa mostra o que há em cada caixa depois de cada linha.

## O que é um algoritmo
Um **algoritmo** é uma sequência de passos que resolve um problema e sempre termina. Uma receita é quase isso. A diferença está na precisão: "sal a gosto" serve para uma pessoa, e não para um computador.

Para saber se 3 lápis de R$ 2 cabem em R$ 10:
1. Multiplique 3 por 2.
2. Compare o resultado com 10.
3. Se não passar de 10, responda "cabe". Senão, responda "não cabe".

A ordem importa. Não dá para comparar antes de multiplicar.

Um **programa** é um algoritmo escrito numa linguagem que o computador consegue usar. Aqui, a linguagem é **C**.

### Do texto ao programa
Você escreve um arquivo de texto, como `media.c`. O **compilador** lê esse texto e cria outro arquivo, que o computador executa.

| Tipo de erro | Exemplo | Quem avisa |
|---|---|---|
| de sintaxe: a escrita está errada | faltou um `;` | o compilador, que não cria o programa |
| de lógica: a ideia está errada | somou em vez de subtrair | ninguém: o programa roda e responde errado |

Um terceiro grupo fica no meio: o programa compila, mas usa algo que não deveria, como uma caixa sem valor. Às vezes o compilador avisa. **Leia os avisos.**

### Três jeitos de escrever um algoritmo
| Jeito | Bom para |
|---|---|
| **lista de passos**, em português, como a dos lápis | pensar e explicar |
| **pseudocódigo**: português com a forma de um programa | acertar os detalhes antes de escolher a linguagem |
| **fluxograma**: caixas ligadas por setas | ver os caminhos |

O mesmo algoritmo, em pseudocódigo:

```
leia quantidade, preco
total recebe quantidade vezes preco
se total for menor ou igual a 10, escreva "cabe"
senão, escreva "não cabe"
```

E em fluxograma:

```
        ( começo )
            |
   leia quantidade, preco
            |
 total = quantidade x preco
            |
      < total <= 10? >
       /            \
     sim            não
      |              |
   "cabe"       "não cabe"
       \            /
         (  fim  )
```

No desenho, a pergunta é o único lugar de onde saem **duas** setas.

### O computador por dentro
Todo programa usa as mesmas peças:

| Peça | O que faz |
|---|---|
| **Processador** | faz as contas e as comparações, uma ordem pequena por vez, muito depressa |
| **Memória**, ou RAM | guarda o programa que está rodando e os valores dele. Apaga ao desligar |
| **Armazenamento** | guarda os arquivos, num SSD ou num cartão. Não apaga ao desligar, e é bem mais lento |
| **Entrada** | leva dados para dentro: teclado, microfone |
| **Saída** | traz dados para fora: tela, caixa de som |

Teclado, tela, impressora e outros aparelhos ligados ao computador são os **periféricos**. A tela de toque é de entrada e de saída.

**Do clique ao resultado:** o programa está num arquivo, no armazenamento. Ao abrir, ele é copiado para a memória. O processador busca ali uma ordem, faz o que ela manda e passa para a próxima. É por isso que o programa roda de cima para baixo.

As **variáveis** deste capítulo são pedaços da memória. Quando o programa termina, elas somem. Para guardar um valor de um dia para o outro, é preciso gravar num arquivo.

### Onde escrever e como rodar
O conjunto de ferramentas que se usa para programar é o **ambiente**. Ele tem, ao menos, um **editor** de texto e um **compilador**. Num **ambiente integrado**, ou IDE, os dois ficam na mesma janela, com um botão que compila e roda.

Sem o botão, são dois comandos no terminal. Com o compilador `gcc`, no Linux ou no macOS:

```
gcc -Wall media.c -o media
./media
```

O primeiro lê `media.c` e cria o programa `media`. O `-Wall` pede os avisos. O segundo roda. **Mudou o texto? Compile de novo:** o programa antigo não muda sozinho.

O processador não entende C. Ele só tem ordens muito simples, escritas em números, e cada família de processadores tem as suas. O compilador faz a tradução. Por isso, o mesmo `media.c` serve para vários computadores, mas o programa criado num pode não rodar em outro.

## O primeiro programa
```c
#include <stdio.h>

int main(void) {
    printf("Ola, turma!\n");
    return 0;
}
```

| Parte | Para que serve |
|---|---|
| `#include <stdio.h>` | traz as ferramentas de ler o teclado e escrever na tela |
| `int main(void) { … }` | onde o programa começa e termina |
| `printf("…");` | escreve o texto na tela |
| `\n` | pula para a linha de baixo |
| `return 0;` | termina e avisa que deu tudo certo |

Cada ordem termina com ponto e vírgula. As linhas dos próximos exemplos ficam **dentro** das chaves do `main`.

Os textos dos programas estão sem acento, porque algumas telas do Windows trocam os acentos por outros símbolos.

## Variáveis

### Criar e guardar
```c
int idade = 20;
```

Esta linha faz duas coisas: cria uma caixa chamada `idade` e guarda 20 nela.

O sinal `=` **não** quer dizer "é igual". Leia "recebe": `idade` recebe 20. O computador calcula o lado direito e depois guarda no nome da esquerda:

```c
idade = idade + 1;
```

Na matemática, isso seria impossível. Aqui, pega o 20, soma 1 e guarda 21 no lugar. **O valor antigo some.**

### O nome
- Usa letras, algarismos e `_`, e não começa com algarismo.
- Não tem espaço nem hífen. Evite acento: nem todo compilador aceita.
- Maiúscula e minúscula são diferentes: `nota` e `Nota` são duas caixas.
- Não pode ser uma palavra da linguagem, como `int` e `return`.

Um bom nome diz o que há na caixa: `totalPago` ajuda mais que `x`.

### O tipo
| Tipo | Guarda | Exemplo |
|---|---|---|
| `int` | número inteiro | `42`, `-7` |
| `double` | número com parte decimal | `3.5`, `0.25` |
| `char` | um caractere só | `'A'`, `'?'` |

- A parte decimal vem depois de um **ponto**, e não de uma vírgula.
- O `char` usa aspas simples. `'5'` é um caractere, e `5` é um número.
- O `int` tem limite. Nos computadores comuns, vai até 2.147.483.647, pouco mais de 2 bilhões.
- O material da disciplina usa também o `float`, um `double` com menos precisão. Na dúvida, use `double`.

### O que nunca muda
Para um valor fixo, escreva `const` na frente:

```c
const int DIAS_DA_SEMANA = 7;
```

O compilador recusa qualquer tentativa de trocar esse valor.

### A caixa sem valor
```c
int soma;
```

A caixa existe, mas ninguém guardou nada nela. O C não põe zero sozinho dentro do `main`. Usar o valor assim é erro, e o resultado pode ser qualquer um, até o certo. É isso que torna esse erro difícil de achar.

**Regra:** crie e guarde na mesma linha.

## O teste de mesa
É rodar o programa **no papel**. A tabela tem uma coluna para cada variável e uma linha para cada linha do programa que rodou.

Trocar os valores de `a` e `b`:

```c
int a = 3, b = 8;   // linha 1
int guarda = a;     // linha 2
a = b;              // linha 3
b = guarda;         // linha 4
```

| linha | a | b | guarda |
|---|---|---|---|
| 1 | 3 | 8 | – |
| 2 | 3 | 8 | 3 |
| 3 | 8 | 8 | 3 |
| 4 | 8 | 3 | 3 |

O traço quer dizer que a variável ainda não existe. Uma interrogação, na mesma tabela, diria que ela existe e está sem valor.

O que vem depois de `//` é um **comentário**: serve para as pessoas, e o compilador pula.

Sem a variável `guarda`, o 3 se perderia na hora em que `a` recebe 8. O teste de mesa mostra isso antes de o programa existir.

## Contas
| Sinal | Faz | Com 17 e 5 |
|---|---|---|
| `+` `-` `*` | soma, subtrai, multiplica | 22, 12, 85 |
| `/` | divide | 3 |
| `%` | dá o resto da divisão | 2 |

Multiplicação, divisão e resto vêm antes de soma e subtração. Na dúvida, use parênteses.

### A divisão tem duas caras
- **Dois inteiros:** a parte decimal é jogada fora. `17 / 5` é 3.
- **Um lado com parte decimal:** a conta é completa. `17 / 5.0` é 3.4.

Guardar num `double` não resolve, porque a conta é feita **antes** de guardar:

```c
double media = (7 + 8) / 2;     // guarda 7.0
double certa = (7 + 8) / 2.0;   // guarda 7.5
```

O `%` só funciona entre inteiros. Junto com `/`, ele separa um valor em partes. Com 75 ovos, `75 / 30` diz que enchem 2 caixas de 30, e `75 % 30` diz que sobram 15.

Dividir um inteiro por zero é erro: o programa costuma parar ali, e nada é garantido.

## Mostrar na tela
O `printf` mostra o texto entre aspas. Onde houver um código com `%`, entra um valor da lista que vem depois:

```c
printf("Sala %d, media %.1f\n", sala, media);
```

| Código | Para |
|---|---|
| `%d` | `int` |
| `%f` | `double`, com 6 casas |
| `%.2f` | `double`, com 2 casas |
| `%c` | `char` |
| `%%` | o próprio sinal de porcentagem |

Os valores entram **na ordem**, um para cada código. Trocar o tipo, como `%d` com um `double`, é erro, e o compilador costuma avisar.

**Mostrar não muda o valor.** Com 100 dividido por 3, a tela mostra `33.33`, mas a caixa continua com 33.333 e mais casas.

## Ler do teclado
```c
int idade = 0;
printf("Sua idade: ");
scanf("%d", &idade);
```

O programa espera a pessoa digitar e apertar Enter. O `&` antes do nome diz **onde guardar**: o `scanf` precisa saber em que caixa pôr o valor, e não o que há nela. Esquecer o `&` é um dos erros mais comuns, e o compilador costuma avisar.

| Código | Para |
|---|---|
| `%d` | `int` |
| `%lf` | `double` |
| `" %c"` | `char`, com um **espaço** antes do `%` |

Repare: `double` usa `%lf` para ler e `%f` para mostrar.

### Por que o espaço no `" %c"`
O que a pessoa digita fica numa fila, **com os Enters**. O `%d` e o `%lf` pulam os espaços e os Enters que vierem antes do número. O `%c` não pula nada: ele pega o próximo caractere, que pode ser o Enter da resposta anterior. O espaço manda pular.

### Quando a pessoa digita outra coisa
Se vier uma letra no lugar do número, o `scanf` não guarda nada, e a variável fica como estava. Por isso os programas daqui começam com um valor conhecido. Para descobrir e pedir de novo, é preciso decidir e repetir, que é assunto do capítulo 3.

A [demonstração](/laboratorio/dados-entrada-e-saida) mostra tudo isso linha a linha.

## Para conferir se entendeu
1. Depois de `int x = 4;` e `x = x * 2;`, quanto vale `x`?
2. Quanto é `9 / 2`? E `9 % 2`? E `9 / 2.0`?
3. Por que trocar dois valores pede uma terceira variável?

<details>
<summary>Respostas</summary>

1. 8: pega o 4, multiplica por 2 e guarda no lugar.
2. 4, 1 e 4.5.
3. Porque guardar apaga o valor antigo. A terceira variável fica com a cópia.

</details>
