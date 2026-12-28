# Do pseudocódigo ao C++

**Antes de começar:** tipos, `cin` e `cout`, arquivos e `std::string` estão no [resumo do capítulo 1 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/introducao-e-complexidade). Este capítulo não repete essa parte.

## A ideia do capítulo em quatro linhas
- Quase todo comando do pseudocódigo tem um par em C++.
- Três pares enganam: a divisão, o "repita até" e a "escolha".
- Um texto em C só acaba onde houver um `\0`.
- Um programa pode ter vários arquivos, compilados em separado e ligados no fim.

## Comparativo com a pseudolinguagem

### Operadores
| Pseudocódigo | C++ | Cuidado |
|---|---|---|
| x ← 3 | `x = 3` | um `=` guarda |
| x = 3 | `x == 3` | dois `=` comparam |
| x ≠ 3 | `x != 3` | |
| e, ou, não | `&&`, `\|\|`, `!` | |
| a div b | `a / b` | com dois inteiros, já descarta a parte decimal |
| a mod b | `a % b` | só entre inteiros |

**`if (x = 3)` compila.** Guarda 3 em `x`, e o resultado é sempre verdadeiro. Com `-Wall`, o `g++` avisa.

**Com negativos,** a divisão corta em direção ao zero: `-17 / 5` é −3, e o resto é −2.

### Estruturas de controle
| Pseudocódigo | C++ | Quando testa |
|---|---|---|
| se … então … senão | `if (…) { } else { }` | |
| enquanto … faça | `while (…) { }` | antes de cada volta |
| repita … até | `do { } while (…);` | depois de cada volta |
| para i de 1 até n | `for (int i = 1; i <= n; i++)` | antes de cada volta |
| escolha | `switch` | |

#### O "até" vira o contrário
"Repita **até** n = 0" para quando a condição é verdadeira. O `while` continua quando ela é verdadeira. Por isso a condição se inverte:

```cpp
do {
    n /= 10;
    quantos++;
} while (n != 0);
```

Este laço conta os algarismos de `n`. Com `while` no começo, o número 0 ficaria com nenhum algarismo, porque o laço nem rodaria.

#### A escolha não para sozinha
No `switch`, o programa entra no caso certo e **segue para os de baixo** até achar um `break` ou um `return`. Isso ajuda quando vários casos têm a mesma resposta:

```cpp
switch (mes) {
    case 2:
        dias = 28;
        break;
    case 4: case 6: case 9: case 11:
        dias = 30;
        break;
    default:
        dias = 31;
}
```

Sem o primeiro `break`, fevereiro teria 30 dias. O `switch` só aceita valores inteiros, como `int` e `char`. Não funciona com `std::string` nem com `double`.

### Ler até um valor que encerra
Nem sempre sabemos quantos dados virão. Uma saída é combinar um valor que não pode ser dado de verdade. Na chuva, em milímetros, serve um número negativo.

A receita tem duas leituras:
1. uma **antes** do laço;
2. outra **no fim** de cada volta.

Assim, cada valor é testado antes de entrar na conta. Com uma leitura só, no começo da volta, o valor que encerra é somado junto com os outros.

Outra forma é ler dentro da condição: `while (entrada >> milimetros)`. Ela também para se vier uma letra ou se a entrada acabar.

### Mostrar com casas decimais e em colunas
As duas ferramentas estão em `<iomanip>`:

| Comando | Efeito | Dura até |
|---|---|---|
| `std::fixed << std::setprecision(2)` | 2 casas depois do ponto | outra ordem |
| `std::setw(8)` | pelo menos 8 espaços para o valor | **só o próximo** valor |

Sem `std::fixed`, o número do `setprecision` conta **todos** os algarismos: `setprecision(3)` mostra 3.14159 como `3.14`.

Isso muda só o que aparece na tela. O valor guardado continua o mesmo.

## Strings no estilo de C
Antes do `std::string`, um texto era um vetor de `char` com um caractere `\0` no fim:

```cpp
char s[] = "Lua";   // 4 casas: L u a \0
```

| Pergunta | Resposta |
|---|---|
| Quantas letras? | `std::strlen(s)`, que é 3 |
| Quantas casas? | `sizeof(s)`, que é 4 |

O `strlen` anda até achar o `\0`. Se ele faltar, a leitura sai do vetor, e o C++ não garante mais nada: é o **comportamento indefinido**, tema do [capítulo 3 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/ponteiros).

O `std::string` guarda o tamanho e cuida da memória. Use-o sempre que puder. O texto em C aparece em bibliotecas antigas e nas aspas: `"Lua"` escrito no código é um texto em C.

### Partir um texto
Para separar `sol;;mar` em cada `;`, percorremos as letras e juntamos cada uma no pedaço atual. O separador fecha o pedaço.

- Dois separadores seguidos deixam um **pedaço vazio** no meio.
- O último pedaço não tem separador depois. É preciso guardá-lo **fora** do laço.
- Com n separadores, são sempre **n + 1** pedaços.

## Programas com vários arquivos

### Quem faz o quê
| Arquivo | Contém |
|---|---|
| `controle.h` | a **declaração**: nome, o que recebe, o que devolve |
| `controle.cpp` | a **definição**: o corpo da função |
| `main.cpp` | o uso |

Os dois `.cpp` incluem o `.h`. Quem usa fica sabendo como chamar. Quem define deixa o compilador conferir parte da combinação.

Aspas procuram primeiro na pasta do próprio arquivo: `#include "controle.h"`. Os sinais `< >` são para as bibliotecas instaladas: `#include <iostream>`.

### Compilar e ligar
1. **Compilar:** cada `.cpp` vira um arquivo `.o`, sozinho, sem ver os outros.
2. **Ligar:** os `.o` se juntam num programa, e cada chamada encontra a sua função.

Se só um arquivo mudou, só ele precisa ser compilado de novo.

### Os quatro erros mais comuns
| O que faltou ou sobrou | Quando aparece | Mensagem típica do `g++` |
|---|---|---|
| esquecer o `#include "controle.h"` | ao compilar | `was not declared in this scope` |
| esquecer `controle.cpp` no comando | ao ligar | `undefined reference` |
| pôr o corpo da função no `.h` e incluir em dois `.cpp` | ao ligar | `multiple definition` |
| incluir duas vezes um `.h` com `struct`, sem proteção | ao compilar | `redefinition` |

A proteção contra o último é o trio que abre e fecha cada `.h`:

```cpp
#ifndef CONTROLE_H
#define CONTROLE_H
// declarações
#endif
```

A [demonstração](/laboratorio/do-pseudocodigo-ao-cpp) mostra os laços, a escolha, os textos e a ligação, passo a passo.

## Para conferir se entendeu
1. Como fica em C++ "repita … até x > 100"?
2. Por que `std::cin >> x` aparece duas vezes na leitura com valor que encerra?
3. O programa compila, mas o `g++` reclama de `undefined reference`. Onde procurar?

<details>
<summary>Respostas</summary>

1. `do { … } while (x <= 100);`
2. A primeira traz o valor que o laço vai testar. A segunda traz o da volta seguinte.
3. Na ligação: falta um `.cpp` no comando, ou a função foi declarada e nunca definida.

</details>
