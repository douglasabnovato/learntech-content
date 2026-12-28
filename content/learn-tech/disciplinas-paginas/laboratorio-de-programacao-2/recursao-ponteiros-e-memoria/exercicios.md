# Recursão, ponteiros e memória: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Somar algarismos, inverter um vetor, uma função com dois resultados e um vetor que cresce com `new` já estão nos exercícios de Estrutura de Dados I, nos capítulos [2](/disciplinas/estrutura-de-dados-1/recursividade#exercicios-resolvidos) e [3](/disciplinas/estrutura-de-dados-1/ponteiros#exercicios-resolvidos).

## Recursão

### 1. De quanto em quanto
**Enunciado.** Mostre os números de `a` até `b`, de passo em passo, sem laço. O passo pode ser negativo.

**Resolução.**
1. Caso base: `a` passou de `b`. Subindo, é `a > b`. Descendo, é `a < b`.
2. Mostrar `a` e chamar de novo com `a + passo`.
3. Recusar o passo 0 **antes** da primeira chamada.

**Exemplos.** De 1 a 10, passo 4: `1 5 9`. De 3 a 0, passo −1: `3 2 1 0`. De 5 a 1, passo 2: nada.

**Cuidado escondido:** se `b` for o maior `int`, a última conta `a + passo` não cabe num `int`. A nossa função usa `long long` por dentro.

**Resposta:** função `mostrarIntervalo`.

### 2. Seguir a soma
**Enunciado.** Siga `somar(v, 3)` com `v = {5, 2, 8}`.

**Resolução.**

| Chamada | `v[0]` | Espera por | Devolve |
|---|---|---|---|
| n = 3 | 5 | a soma de {2, 8} | 5 + 10 = **15** |
| n = 2 | 2 | a soma de {8} | 2 + 8 = 10 |
| n = 1 | 8 | a soma de nada | 8 + 0 = 8 |
| n = 0 | não lê | ninguém | 0 |

São **4** chamadas para 3 valores. A tabela se preenche de cima para baixo, e a última coluna, de baixo para cima.

### 3. O menor, ao meio
**Enunciado.** Ache o menor valor dividindo o vetor em duas partes.

**Resolução.**
1. Com 1 valor, ele é o menor.
2. `meio = n / 2`. A esquerda tem `meio` valores, e a direita, `n - meio`. Escrever `n / 2` nas duas perde um valor quando `n` é ímpar.
3. A direita começa em `v + meio`.
4. Fica a menor das duas respostas.

**Exemplo.** {7, 3, 9, 4}: a esquerda dá 3, a direita dá 4, e a resposta é 3.

**E um vetor vazio?** Não existe menor valor de nada. A função exige `n` maior que zero, e isso está no comentário dela.

**Resposta:** função `menor`.

### 4. Contar pares, nas duas formas
**Enunciado.** Conte os pares de um vetor com recursão e com laço. Compare.

**Resolução.** Zero e os negativos também contam: `-4 % 2` é 0.

| \ | Recursão | Laço |
|---|---|---|
| Voltas ou chamadas | n + 1 chamadas | n voltas |
| Memória extra | cresce com n | sempre a mesma |
| O que muda | o ponteiro anda | o índice anda |

**Exemplo.** {7, −4, 9, 0, −3} tem 2 pares: −4 e 0.

**Resposta:** funções `contarPares` e `contarParesComLaco`. Nos testes, as duas dão a mesma resposta.

### 5. Quantas chamadas, que altura?
**Enunciado.** Para 16 valores, quantas chamadas faz e que altura de pilha atinge: a) `somar`; b) `menor`?

**Resolução.**
- **a)** Uma chamada por valor e mais uma para o vetor vazio: **17**. Todas ficam abertas ao mesmo tempo, então a altura também é **17**.
- **b)** São 2 × 16 − 1 = **31** chamadas. Os tamanhos são 16, 8, 4, 2 e 1, então a altura é **5**.

## Trocas e resultados

### 6. Qual delas troca?
**Enunciado.** Com `x = 3` e `y = 8`, diga o que cada versão faz:
```cpp
void a(int m, int n)   { int t = m;  m = n;    n = t; }
void b(int* m, int* n) { int* t = m; m = n;    n = t; }
void c(int* m, int* n) { int t = *m; *m = *n;  *n = t; }
void d(int& m, int& n) { int t = m;  m = n;    n = t; }
```

**Resposta.**
- **a)** Não troca: mexe em cópias dos valores.
- **b)** Não troca: mexe em cópias dos **endereços**. É a mais enganosa, porque recebe ponteiros.
- **c)** Troca.
- **d)** Troca.

As versões corretas são c e d.

### 7. O que aparece?
**Enunciado.**
```cpp
int x = 3, y = 8;
int *p = &x, *q = &y;
trocarPonteiros(p, q);
*p = 10;
std::cout << x << ' ' << y;
```

**Resolução.** Depois da troca, `p` aponta para `y`. Então `*p = 10` muda `y`.

**Resposta:** `3 10`.

### 8. Onde entra o `const`
**Enunciado.** Quais linhas não compilam?
```cpp
int x = 1;
const int* p = &x;
*p = 2;        // 1
p = nullptr;   // 2
x = 3;         // 3
int* q = p;    // 4
```

**Resolução.** `const int* p` promete não mudar o valor **por meio de p**.
- **1** não compila: tenta mudar por meio de `p`.
- **2** compila: o ponteiro pode mudar de alvo.
- **3** compila: `x` não é `const`.
- **4** não compila: `q` permitiria furar a promessa.

**Resposta:** 1 e 4.

### 9. Produto escalar
**Enunciado.** Some os produtos das casas de mesma posição de dois vetores: `{2, 0, −1}` e `{5, 7, 4}`.

**Resolução.** 2 × 5 + 0 × 7 + (−1) × 4 = 10 + 0 − 4 = **6**.

A soma começa em 0 antes do laço. Os dois vetores precisam ter `n` valores, e a função não tem como conferir isso.

**Resposta:** função `produtoEscalar`.

## Blocos que mudam de tamanho

### 10. Ler sem saber quantos
**Enunciado.** Leia inteiros até a entrada acabar e guarde todos. Ninguém diz quantos serão.

**Resolução.** Começamos sem bloco. Quando não há casa livre, pedimos o dobro, copiamos, devolvemos o antigo e seguimos.

| Chega | Casas antes | Copia | Casas depois |
|---|---|---|---|
| 6 | 0 | 0 | 1 |
| 1 | 1 | 1 | 2 |
| 4 | 2 | 2 | 4 |
| 7 | 4 | 0 | 4 |

O dobro de 0 é 0. Por isso, a primeira vez é um caso à parte.

**Limite desta versão:** se a memória acabar no meio, o `new` lança uma exceção, a função sai, e o bloco que já existia vaza. Com `std::vector`, isso não acontece.

**Resposta:** função `lerTodos`.

### 11. Vale a pena dobrar?
**Enunciado.** Quantos valores são copiados para ler 1.000 números: a) crescendo 1 casa por vez; b) dobrando?

**Resolução.**
- **a)** As cópias são 0 + 1 + 2 + … + 999 = 999 × 1.000 / 2 = **499.500**.
- **b)** As trocas acontecem com 1, 2, 4, … e 512 valores: 1 + 2 + 4 + … + 512 = **1.023**.

Dobrando, cada número custa, em média, cerca de uma cópia.

### 12. Separar os pares
**Enunciado.** Devolva um vetor novo só com os pares, do tamanho certo.

**Resolução.**
1. Contar os pares primeiro.
2. Se não houver nenhum, devolver `nullptr`.
3. Pedir um bloco com esse total.
4. Copiar, com **dois** índices: `i` anda em todos, e `j`, só quando um par entra.

São duas passadas pelo vetor, e nenhuma casa sobra.

**Resposta:** função `separarPares`.

### 13. Ache o erro
**Enunciado.**
```cpp
int* v = new int[2]{6, 1};
int* maior = new int[4];
delete[] v;
for (int i = 0; i < 2; i++) maior[i] = v[i];
v = maior;
```

**Resolução.** O `delete[]` veio antes da cópia. O laço lê um bloco já devolvido. Pode até copiar 6 e 1, porque nada garante que o valor sumiu, e aí o erro passa despercebido.

**Resposta:** mover o `delete[] v;` para depois do laço.

### 14. O maior, guardado por endereço
**Enunciado.** Um programa guarda `int* maiorAteAgora = &v[2];` e continua lendo números com o vetor que cresce. Por que às vezes funciona e às vezes não?

**Resolução.** Enquanto há casa livre, os valores não saem do lugar, e o endereço vale. Na primeira troca de bloco, ele fica velho. O erro só aparece com entradas maiores, e por isso escapa dos testes pequenos.

**Resposta:** guardar a posição, `int posicaoDoMaior = 2;`, e ler `v[posicaoDoMaior]`.
