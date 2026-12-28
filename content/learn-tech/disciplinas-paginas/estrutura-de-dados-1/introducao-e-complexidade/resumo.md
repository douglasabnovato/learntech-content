# Introdução ao C++ e complexidade

## A ideia do capítulo em quatro linhas
- C++ é uma linguagem compilada: o programa vira um executável antes de rodar.
- Todo dado que entra precisa ser conferido, venha do teclado ou de um arquivo.
- Para comparar algoritmos, contamos operações, e não segundos.
- O que importa é como esse número **cresce** quando a entrada aumenta.

## Parte 1 · Introdução à Linguagem C++

### Tipos de dados
| Tipo | Guarda | Tamanho comum |
|---|---|---|
| `char` | um caractere | 1 byte |
| `int` | um número inteiro | 4 bytes |
| `float` | um número com vírgula, cerca de 7 algarismos | 4 bytes |
| `double` | um número com vírgula, cerca de 15 algarismos | 8 bytes |
| `bool` | `true` ou `false` | 1 byte |
| `std::string` | um texto | varia |

O tamanho pode mudar de uma máquina para outra. O operador `sizeof` responde na hora.

**A armadilha da divisão.** Entre dois inteiros, a divisão joga a parte decimal fora: `7 / 2` é 3. Guardar o resultado num `float` não ajuda, porque a perda já aconteceu. O certo é converter antes: `7 / 2.0` é 3,5.

**Onde uma variável vive.** Do ponto em que é declarada até a chave que fecha o bloco. Declarar perto do uso evita valores esquecidos.

### Entrada e Saída
```cpp
int idade = 0;
std::cout << "Idade: ";
if (!(std::cin >> idade)) std::cerr << "Isso nao e um numero.\n";
```

O `cin` já converte o texto para o tipo da variável. Quando não consegue, a leitura falha, e o programa precisa perguntar se deu certo. É para isso que serve o `if`.

**O `cout` arredonda.** Por padrão, ele mostra no máximo 6 algarismos de um `double`. O número 1048576 sai como `1.04858e+06`. Ele continua inteiro na memória, mas a tela mostra só uma parte. Para ver mais, use `std::cout.precision(15)`.

### Arquivos
Ler e gravar em arquivo usa os mesmos operadores `>>` e `<<`:

| Tipo | Serve para |
|---|---|
| `std::ofstream` | gravar |
| `std::ifstream` | ler |

Três cuidados:
1. **Conferir se abriu.** O nome pode estar errado, ou a pasta pode não existir.
2. **Conferir cada leitura.** O arquivo pode acabar antes do esperado.
3. **Combinar o formato.** Quem grava e quem lê precisam concordar com a ordem dos campos.

### Strings
```cpp
std::string cidade = "Juiz";
cidade += " de Fora";
cidade.size();   // 12
cidade[0];       // 'J'
```

`std::cin >> texto` para no primeiro espaço. Para ler a linha toda, use `std::getline(std::cin, texto)`.

## Parte 2 · Introdução à Análise de Complexidade

### Contar em vez de cronometrar
O tempo em segundos muda com o computador, o compilador e o que mais estiver aberto. O **número de vezes** que cada instrução roda não muda. Esse número se chama **frequência**.

```cpp
float soma = 0;                  // 1
for (int i = 0; i < n; i++)      // n + 1 testes
    soma += nota[i];             // n
std::cout << soma / n;           // 1
```

O total é **2n + 3**. O teste do laço roda uma vez a mais, porque a última resposta é "não".

Outra forma de contar pode dar 3n + 4. Não faz mal, como mostra o próximo tópico.

### Comportamento assintótico
Com n pequeno, qualquer algoritmo serve. A diferença aparece quando n cresce, e aí só o termo que cresce mais importa.

Para achar a ordem de grandeza:
1. fique só com o termo que cresce mais;
2. troque o número que o multiplica por 1.

| Frequência | Ordem |
|---|---|
| 2n + 3 | O(n) |
| 5n² + 100n + 7 | O(n²) |
| n + 40 log n | O(n) |

Com n = 1.000, os 5n² do segundo exemplo são 5 milhões, e os 100n são 100 mil: 2% do total.

**O que o O esconde.** Um algoritmo de 100n operações perde para um de n² enquanto n for menor que 100. A ordem diz quem ganha **a partir de algum ponto**, e não sempre.

### As ordens mais comuns
| Ordem | Nome | Quando n dobra | Exemplo |
|---|---|---|---|
| O(1) | constante | não muda | ler `v[i]` |
| O(log n) | logarítmica | ganha 1 operação | busca binária |
| O(n) | linear | dobra | somar um vetor |
| O(n log n) | n log n | um pouco mais que dobra | boas ordenações |
| O(n²) | quadrática | fica 4 vezes maior | comparar todos com todos |
| O(n³) | cúbica | fica 8 vezes maior | multiplicar matrizes do jeito direto |
| O(2ⁿ) | exponencial | **eleva ao quadrado** | testar todos os subconjuntos |
| O(n!) | fatorial | cresce ainda mais | testar todas as ordens |

A [demonstração](/laboratorio/introducao-e-complexidade) conta as operações de verdade, para vários valores de n. Ela não mostra as ordens cúbica e fatorial.

### Como ler um laço
1. **Laços em sequência somam.** Fica o maior.
2. **Laços um dentro do outro multiplicam.**
3. **`i++` dá n voltas. `i *= 2` dá log n voltas.**
4. **Se o laço de dentro depende do de fora, some.** O laço `for (j = i; j < n; j++)` dá n + (n − 1) + … + 1 = n(n + 1)/2 voltas, e isso é O(n²).

Contar laços sem olhar o que eles fazem engana: uma linha como `soma += f(i)` pode esconder outro laço dentro de `f`.

### Melhor caso e pior caso
A busca num vetor pode achar o valor na primeira posição ou só descobrir no fim que ele não existe. Quando não dizemos nada, falamos do **pior caso**. É a garantia que vale sempre.

### Exemplo: três jeitos de fazer a mesma soma
Queremos 1 + x + x² + … + xⁿ.

| Jeito | Ideia | Multiplicações | Com n = 32 |
|---|---|---|---|
| direto | refaz cada potência do começo | n(n + 1)/2 | 528 |
| Horner | 1 + x·(1 + x·(1 + …)) aproveita a conta anterior | n | 32 |
| fórmula | (xⁿ⁺¹ − 1)/(x − 1), com potência rápida | cerca de 2 log n, no máximo | 7 |

Os três dão a mesma resposta quando a conta é exata. A fórmula tem dois cuidados: não vale para x = 1 e perde precisão quando x está muito perto de 1.

## Para conferir se entendeu
1. Um algoritmo leva 3 segundos com n = 1.000 e é O(n²). Quanto deve levar com n = 2.000?
2. Qual é a ordem de `for (int i = n; i > 0; i /= 3)`?
3. Um programa O(n) pode ser mais lento que um O(n²)?

<details>
<summary>Respostas</summary>

1. Cerca de 12 segundos, 4 vezes mais.
2. O(log n). Dividir por 3 em vez de 2 só muda a constante.
3. Sim, com n pequeno ou se a constante dele for muito grande.

</details>
