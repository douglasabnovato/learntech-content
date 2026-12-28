# Strings

Este capítulo usa só o que os capítulos 1 a 4 ensinaram.

## A ideia do capítulo em quatro linhas
- Um texto, ou **string**, é um vetor de `char` que termina com `\0`.
- Reserve sempre uma caixa a mais, para o `\0`.
- Para comparar, copiar e juntar, use as funções de `string.h`, e não `==` e `=`.
- Para ler uma linha com espaços, use `fgets`. Nunca use `gets`.

## Uma letra
```c
char c = 'd';
```

Aspas simples, uma letra. Por dentro, o `char` guarda um **número**: cada letra tem o seu, numa tabela. O `printf` mostra a letra com `%c` e o número com `%d`.

Não decore a tabela. Basta saber que, nos computadores de hoje, as letras de `a` a `z` vêm em ordem e juntas, assim como as de `A` a `Z`. Para os algarismos, a linguagem garante. Por isso funcionam:

| Expressão | Resultado |
|---|---|
| `c >= 'a' && c <= 'z'` | é uma letra minúscula? |
| `c - 'a'` | quantas letras depois do `a` |
| `'7' - '0'` | o número 7 |

O caractere `'7'` e o número 7 são diferentes. O primeiro é um desenho na tela.

`ctype.h` traz isso pronto: `isdigit`, `isalpha`, `toupper` e `tolower`. Elas não aceitam número negativo, e uma letra com acento pode ser guardada assim. Por isso, escreva `tolower((unsigned char) c)`: o tipo entre parênteses converte o valor.

## Um texto
```c
char s[6] = "sol";
```

Aspas duplas, um texto. As caixas ficam `s`, `o`, `l`, `\0`, `\0`, `\0`.

O `\0` é **um** caractere só, e marca o fim. O vetor tem 6 caixas, e o texto tem 3 letras. É o `\0` que separa uma coisa da outra.

| Forma | O que acontece |
|---|---|
| `char s[6] = "sol";` | cabe, e sobra |
| `char s[] = "sol";` | o compilador conta: 4 caixas |
| `char s[6] = "";` | texto vazio |
| `char s[3] = "sol";` | compila, mas fica **sem o `\0`** |

O `=` com aspas duplas só vale na criação. Depois, `s = "lua";` não compila.

`'a'` é uma letra. `"a"` é um texto, com duas caixas: `a` e `\0`.

### Percorrer
```c
for (int i = 0; s[i] != '\0'; i++) {
    printf("%c\n", s[i]);
}
```

A pergunta mudou. No capítulo 4, era "a posição é menor que o tamanho?". Aqui, é "já chegou ao fim?". Por isso, uma função que recebe um texto não precisa receber o tamanho para ler.

## As funções prontas
Ponha `#include <string.h>` no alto.

| Função | O que faz |
|---|---|
| `strlen(s)` | quantas letras, sem contar o `\0` |
| `strcmp(a, b)` | **0** se são iguais |
| `strcpy(destino, origem)` | copia, com o `\0` |
| `strcat(destino, origem)` | põe a origem no fim do destino |

O destino vem primeiro, como em `destino = origem`.

### Comparar
`if (a == b)` compila, mas pergunta se são **o mesmo vetor**, e não se têm as mesmas letras. O certo é `if (strcmp(a, b) == 0)`.

Quando o resultado não é 0, o sinal diz a ordem: negativo, `a` vem antes; positivo, `b` vem antes. Vale a ordem da tabela de letras, e nela **todas as maiúsculas vêm antes das minúsculas**. "Zebra" vem antes de "abelha".

### Caber
`strcpy` e `strcat` não sabem o tamanho do destino. Se não couber, passam do fim do vetor, o erro do capítulo 4. Antes de juntar, faça a conta: letras do primeiro, mais letras do segundo, **mais um**.

## Ler um texto
| Forma | Lê | Cuidado |
|---|---|---|
| `scanf("%5s", s)` | uma palavra, até 5 letras | para no espaço |
| `fgets(s, 6, stdin)` | uma linha, até 5 letras | o Enter vem junto |
| `gets(s)` | uma linha, sem limite | **nunca use** |

- No `scanf`, o nome do vetor vai **sem `&`**. O número no `%5s` é uma letra a menos que o vetor. Sem ele, quem digita demais estraga a memória.
- No `fgets`, o número é o do vetor inteiro: ele mesmo guarda lugar para o `\0`. `stdin` é o teclado.
- `gets` saiu da linguagem em 2011. Aparece em livros e aulas mais antigos.

### Tirar o Enter
```c
int n = strlen(s);
if (n > 0 && s[n - 1] == '\n') {
    s[n - 1] = '\0';
}
```

A pergunta `n > 0` vem antes: num texto vazio, `n - 1` seria −1. E a segunda é necessária porque, se a linha for comprida, o Enter não chega a entrar.

### Um número e depois um texto
Depois de `scanf("%d", &idade)`, o Enter continua na fila. O `fgets` seguinte lê esse Enter e devolve uma linha vazia. Leia o resto daquela linha antes de pedir o texto:

```c
char resto[80] = "";
scanf("%d", &idade);
fgets(resto, 80, stdin);
```

Há quem ponha um espaço depois do `%d`. O Enter some, mas o `scanf` fica esperando a pessoa digitar outra coisa, e o próximo pedido aparece atrasado.

## E os acentos?
Um `char` ocupa um byte, e um byte não dá para todas as letras do mundo. Em muitos computadores, `é` ocupa **duas** caixas. Aí, `strlen("pé")` responde 3, e `toupper` não muda o `é`.

Neste capítulo, os textos lidos não têm acento. Programas de verdade usam bibliotecas feitas para isso.

A [demonstração](/laboratorio/strings) mostra cada letra lida e mudada.

## Para conferir se entendeu
1. Quantas caixas, no mínimo, precisa ter um vetor para guardar "programa"?
2. O que está errado em `if (strcmp(a, b))`, se a ideia é perguntar se são iguais?
3. Por que `fgets(s, 10, stdin)` lê no máximo 9 letras?

<details>
<summary>Respostas</summary>

1. 9: são 8 letras e o `\0`.
2. Quando são iguais, o `strcmp` devolve 0, que é **não**. Falta o `== 0`.
3. Porque a décima caixa é do `\0`.

</details>
