# Do pseudocódigo ao C++: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Traduzir e seguir

### 1. Operadores
**Enunciado.** Com `int a = 17, b = 5;`, calcule `a / b`, `a % b`, `a / 2.0`, `-a / b` e `-a % b`.

**Resolução.**

| Expressão | Valor | Por quê |
|---|---|---|
| `a / b` | 3 | dois inteiros: a parte decimal sai |
| `a % b` | 2 | 17 − 3 × 5 |
| `a / 2.0` | 8,5 | um dos dois é `double` |
| `-a / b` | −3 | corta em direção ao zero |
| `-a % b` | −2 | −17 − (−3) × 5 |

**Confira sempre assim:** `(a / b) * b + a % b` volta a dar `a`.

### 2. Do "repita até" ao `do … while`
**Enunciado.** Passe para C++: *repita leia x; soma ← soma + x; até soma ≥ 100*.

**Resolução.** A condição se inverte. O contrário de ≥ é <.

```cpp
double soma = 0, x = 0;
do {
    std::cin >> x;
    soma += x;
} while (soma < 100);
```

**Cuidado:** esta tradução confia na entrada. Se a leitura falha antes de chegar a 100, a soma sai errada ou o laço não acaba:
- veio uma **letra**: `x` vira 0, a soma não anda, e o laço roda para sempre;
- a entrada **acabou**: `x` fica com o último valor, que é somado de novo a cada volta. Com `30 40`, a soma termina em 110, e não em 70.

A versão segura só soma o que foi lido:

```cpp
while (soma < 100 && std::cin >> x) soma += x;
```

Aqui o teste pode vir antes, porque a soma começa em 0 e a primeira volta sempre acontece.

### 3. Contar voltas
**Enunciado.** Quantas vezes roda cada laço?
a) `for (int v = 10; v >= 1; v -= 3)`
b) `for (int v = 0; v < 10; v += 3)`
c) `for (int v = 5; v > 5; v--)`

**Resolução.**
- **a)** 10, 7, 4, 1: **4 voltas**.
- **b)** 0, 3, 6, 9: **4 voltas**.
- **c)** 5 não é maior que 5: **nenhuma**.

### 4. Quantos algarismos
**Enunciado.** Escreva uma função que diga quantos algarismos tem um inteiro. O zero tem 1.

**Resolução.** Dividir por 10 tira o último algarismo. Contamos as divisões até sobrar 0. Com 407: 40, 4, 0. São 3.

O teste fica no fim, para o 0 passar uma vez pelo laço.

**Resposta:** função `algarismos`. Com negativos, também funciona: −1000 passa por −100, −10, −1 e 0.

## Escolher

### 5. O que aparece na tela?
**Enunciado.** Com `nota` igual a `'B'`:
```cpp
switch (nota) {
    case 'A': std::cout << "otimo ";
    case 'B': std::cout << "bom ";
    case 'C': std::cout << "regular "; break;
    default:  std::cout << "estudar ";
}
```

**Resposta:** `bom regular `. Entra no `'B'`, não acha `break` e segue para o `'C'`, que tem um. O `default` fica de fora.

### 6. Dias do mês
**Enunciado.** Escreva uma função que receba o mês, de 1 a 12, e diga quantos dias ele tem. Ela também recebe se o ano é bissexto.

**Resolução.** Só há três respostas: 28 ou 29, 30 e 31. Os quatro meses de 30 dias dividem o mesmo caso, e o `default` fica com os sete de 31.

O mês 13 cairia no `default` e teria 31 dias. Por isso a função testa antes e devolve 0 para um mês que não existe.

**Resposta:** função `diasDoMes`.

## Ler e mostrar

### 7. A chuva da semana
**Enunciado.** A entrada é `12 0 8 0 4 -1`, em milímetros. O número negativo encerra. Dê a média, a maior chuva e a porcentagem de dias secos.

**Resolução.**

| Lido | Dias | Soma | Maior | Secos |
|---|---|---|---|---|
| 12 | 1 | 12 | 12 | 0 |
| 0 | 2 | 12 | 12 | 1 |
| 8 | 3 | 20 | 12 | 1 |
| 0 | 4 | 20 | 12 | 2 |
| 4 | 5 | 24 | 12 | 2 |
| −1 | para | | | |

**Resposta:** média 24 / 5 = **4,8 mm**, maior **12 mm**, dias secos 2 / 5 = **40%**. Função `resumir`.

### 8. Quando a entrada vem errada
**Enunciado.** O que `resumir` deve responder para `-1`, para `3 4` e para `3 x -1`?

**Resolução.** Em nenhum dos três há um resultado confiável:
- `-1`: nenhum dia. A média seria uma divisão por zero.
- `3 4`: a entrada acabou sem o valor que encerra. Pode faltar dado.
- `3 x -1`: veio uma letra, e a leitura falha.

**Resposta:** a função devolve `false` nos três casos e não mexe no resumo que recebeu.

### 9. Casas e colunas
**Enunciado.** O que mostra cada linha, se cada uma começa sem ajustes anteriores?
```cpp
std::cout << std::setprecision(3) << 3.14159;
std::cout << std::fixed << std::setprecision(2) << 2.5;
std::cout << std::setw(4) << 7 << 7;
```

**Resposta.**
1. `3.14`: sem `fixed`, são 3 algarismos ao todo.
2. `2.50`: com `fixed`, são 2 casas depois do ponto.
3. `   77`: três espaços e um 7. O segundo 7 não ganha espaço, porque o `setw` já acabou.

## Textos

### 10. Tamanho e casas
**Enunciado.** Dê o `strlen` e o `sizeof` de cada um: `char a[] = "Lua";`, `char b[10] = "Lua";` e `char c[] = "";`.

**Resposta.**

| Vetor | `strlen` | `sizeof` |
|---|---|---|
| `a` | 3 | 4 |
| `b` | 3 | 10 |
| `c` | 0 | 1 |

O `sizeof` mede o vetor inteiro. O texto vazio ainda precisa de uma casa para o `\0`.

### 11. Cabe ou não cabe?
**Enunciado.** O que acontece com `char s[3] = "Lua";` e com `char s[3] = {'L', 'u', 'a'};`?

**Resolução.** O primeiro **não compila** em C++: são 4 caracteres, com o `\0`, para 3 casas. O segundo compila, mas não é um texto em C, porque não tem fim. Mostrar esse vetor com `std::cout` ou medir com `strlen` lê fora dele.

**Resposta:** use `char s[] = "Lua";` e deixe o compilador contar. Melhor ainda é `std::string`.

### 12. Partir um texto
**Enunciado.** Em quantos pedaços fica `sol;;mar;` cortado em cada `;`? Quais?

**Resolução.** São 3 separadores, portanto 4 pedaços: `sol`, vazio, `mar` e vazio. O último é vazio porque o texto termina com um separador.

**Resposta:** função `partir`.

### 13. Arrumar os espaços
**Enunciado.** Transforme `  bom   dia ` em `bom dia`.

**Resolução.** Corte em cada espaço, jogue fora os pedaços vazios e junte os outros com um espaço só. O espaço entra **antes** de cada palavra, menos da primeira. Assim não sobra nenhum no fim.

**Resposta:** função `arrumarEspacos`, que usa `partir`.

## Vários arquivos

### 14. Qual é o defeito?
**Enunciado.** O programa tem `main.cpp`, `textos.h` e `textos.cpp`. Diga a causa provável de cada mensagem:
a) `undefined reference to partir`
b) `partir was not declared in this scope`
c) `multiple definition of partir`

**Resposta.**
- **a)** `textos.cpp` ficou fora do comando de ligação.
- **b)** falta `#include "textos.h"` no arquivo que chama a função.
- **c)** o corpo da função está no `.h`, incluído pelos dois `.cpp`. Ele deve ir para `textos.cpp`.

As mensagens do `g++` são mais longas. Estas são as partes que importam.

### 15. O que compilar de novo?
**Enunciado.** Os três `.o` já existem: `main.o`, `textos.o` e `chuva.o`. `main.cpp` inclui os dois cabeçalhos. O que refazer se mudar: a) `chuva.cpp`; b) `textos.h`?

**Resolução.** Um `.o` depende do seu `.cpp` e de todo `.h` que ele inclui.
- **a)** só `chuva.o`, e ligar de novo.
- **b)** `textos.o` e `main.o`, porque os dois incluem `textos.h`. Depois, ligar.

**Resposta:** mexer num cabeçalho custa mais que mexer num `.cpp`. É mais um motivo para o `.h` ter só o necessário.
