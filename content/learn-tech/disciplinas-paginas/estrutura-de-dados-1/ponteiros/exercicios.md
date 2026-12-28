# Ponteiros e alocação dinâmica: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Parte 1 · Ponteiros

### 1. Desenhar a memória
**Enunciado.** Desenhe a memória depois de `double preco = 4.5; double *p = &preco; *p = 6.0;`.

**Resolução.** Com endereços inventados:

| Endereço | Nome | Valor |
|---|---|---|
| 1000 | `preco` | 6.0 |
| 1008 | `p` | 1000 |

`p` tem o seu próprio endereço, e o valor dele é o endereço de `preco`. A última instrução mudou `preco` sem escrever o nome dele.

### 2. Verdadeiro ou falso
**Enunciado.** a) Dois ponteiros podem guardar o mesmo endereço. b) Um ponteiro também tem um endereço. c) Mudar `*p` muda o endereço guardado em `p`.

**Resposta: verdadeiro, verdadeiro, falso.** Mudar `*p` altera a variável apontada. Para apontar a outro lugar, a mudança é em `p`, sem o asterisco.

### 3. O endereço que não aparece
**Enunciado.** Com `int n = 5; char letra = 'x';`, `cout << &n;` mostra um endereço, mas `cout << &letra;` não. Por quê?

**Resposta.** O `cout` trata `char*` como texto: mostra letra por letra até achar um zero. Nada garante um zero logo depois de `letra`: a leitura pode passar do fim, e o resultado é indefinido. O certo é `cout << (void*)&letra;`.

### 4. Ler em voz alta
**Enunciado.** Diga com palavras o que faz cada linha, com `int idade = 20;`: `int *onde = &idade;`, `*onde = 30;`, `idade = *onde + 1;` e `onde = nullptr;`.

**Resposta.**
- `int *onde = &idade;` cria um ponteiro para `int` e guarda nele o endereço de `idade`.
- `*onde = 30;` grava 30 no lugar apontado. Agora `idade` vale 30.
- `idade = *onde + 1;` lê o lugar apontado, soma 1 e grava em `idade`: 31.
- `onde = nullptr;` faz o ponteiro não apontar para nada. `idade` continua 31.

### 5. Quem é ponteiro?
**Enunciado.** Nas declarações `int *a, b;`, `int* c, *d;` e `const int *e = &b;`, quais nomes são ponteiros?

**Resposta: `a`, `c`, `d` e `e`.** O asterisco vale só para o nome que vem logo depois, e o espaço não muda nada. Por isso, `b` é um `int` comum. O `const` diz que não se pode mudar `b` **por meio de** `e`. Por outro caminho, pode.

### 6. Mesmo valor, outro lugar
**Enunciado.** Com `int x = 3, y = 3; int *p = &x, *q = &y;`, são verdadeiras `p == q` e `*p == *q`? Quanto valem `x` e `y` depois de `q = p; *q = 8;`?

**Resposta.** `p == q` é falsa: são dois lugares. `*p == *q` é verdadeira: os dois guardam 3. Depois de `q = p`, os dois ponteiros vão para `x`. No fim, `x` vale **8** e `y` continua **3**.

### 7. Siga o ponteiro
**Enunciado.** Quanto valem `a` e `b` no fim?
```cpp
int a = 2, b = 9;
int *p = &a;
*p = b;
p = &b;
*p = *p + a;
```

**Resolução.**
1. `*p = b`: `p` aponta para `a`, e `a` passa a valer 9.
2. `p = &b`: muda o ponteiro. Nenhum número mudou.
3. `*p = *p + a`: agora é `b` que recebe 9 + 9.

**Resposta:** `a` vale **9** e `b` vale **18**.

### 8. Cópia ou endereço?
**Enunciado.** Com a função `void mexe(int n, int *m) { n = n + 5; *m = *m + n; }` e `int a = 1, b = 10;`, quanto valem `a` e `b` depois de `mexe(a, &b);`? E depois de mais uma chamada, `mexe(b, &b);`?

**Resolução.**
1. Na primeira, `n` é uma cópia de `a` e vira 6. `b` recebe 10 + 6 = **16**, e `a` continua **1**.
2. Na segunda, `n` é uma cópia de `b`, que vale 16, e vira 21. `b` recebe 16 + 21 = **37**.

Só mudou o que entrou pelo endereço.

### 9. Certo ou errado?
**Enunciado.** `nota` é `float`, `n` é `int`, `p` é `float*` e `q` é `int*`. Os dois ponteiros já apontam para variáveis válidas. Quais instruções não compilam?
- `p = &nota;`
- `q = &nota;`
- `*p = 7.5f;`
- `p = nota;`
- `*n = 4;`
- `n = *q;`

**Resposta.**

| Instrução | Está certa? | Por quê |
|---|---|---|
| `p = &nota;` | sim | endereço de `float` em `float*` |
| `q = &nota;` | **não** | endereço de `float` em `int*` |
| `*p = 7.5f;` | sim | grava um `float` no lugar apontado |
| `p = nota;` | **não** | um valor no lugar de um endereço |
| `*n = 4;` | **não** | `n` não é ponteiro |
| `n = *q;` | sim | copia o `int` apontado |

### 10. Um ponteiro sem destino
**Enunciado.** O trecho `int *p; *p = 5;` pode compilar. O que está errado?

**Resposta.** `p` não recebeu endereço nenhum, e o 5 vai para um lugar qualquer. O programa pode parar, estragar outro dado ou parecer que funciona. Comece com `int *p = nullptr;` e confira antes de usar. Gravar num ponteiro nulo também é erro, mas dá para testar com `if (p != nullptr)`.

### 11. Andar pelo vetor
**Enunciado.** Com `int v[5] = {10, 20, 30, 40, 50}; int *p = v + 1;`, responda: a) quanto valem `*p`, `p[2]` e `*(p - 1)`? b) quanto dá `p - v`? c) por que `v = p;` não compila?

**Resposta.**

**a)** 20, 40 e 10. `p[2]` é `*(p + 2)`: conta a partir de `p`, e não do começo do vetor.

**b)** 1. A distância sai em **elementos**, e não em bytes.

**c)** `v` é o próprio vetor, e não uma variável que guarda o endereço dele. Não há onde pôr outro endereço.

### 12. De trás para a frente
**Enunciado.** Mostre os valores de `int v[] = {2, 4, 8};` do último ao primeiro, usando só ponteiros.

**Resolução.**
```cpp
for (int *p = v + 3; p != v; ) {
    p--;
    cout << *p << " ";
}
```
1. `v + 3` é a posição logo depois do fim. Ela pode ser guardada, mas **não pode ser lida**.
2. Por isso, o laço volta um passo antes de ler.
3. Ele para quando `p` chega ao começo, que já foi mostrado.

**Resposta:** 8, 4 e 2.

### 13. Qual texto pode mudar?
**Enunciado.** Há `char nome[] = "Bia";` e `const char *fixo = "Bia";`. Em qual dá para trocar a primeira letra por `L`? Quantas posições tem `nome`?

**Resposta.** Em `nome`, com `nome[0] = 'L';`. Ele é um **vetor** com cópia própria e tem 4 posições: as 3 letras e o zero final. `fixo` é um **ponteiro** para um texto que não pode ser alterado, e o `const` faz o compilador recusar a troca.

### 14. O meio da palavra
**Enunciado.** Com `const char *s = "girassol";`, o que mostram `s + 4`, `*(s + 4)`, `s[7]` e `(void*)(s + 4)`?

**Resposta.**

| Expressão | O que aparece |
|---|---|
| `s + 4` | `ssol` |
| `*(s + 4)` | `s` |
| `s[7]` | `l` |
| `(void*)(s + 4)` | o endereço do começo do texto mais 4 |

O `cout` recebe um `char*` e mostra dali até o zero final. É por isso que o endereço pede a conversão para `void*`. Um `char` sozinho, criado com `new char`, não tem zero final: mande `*ponteiro`, e não o ponteiro.

### 15. Matriz com ponteiros
**Enunciado.** Com `int mat[3][4];`, que elemento é `*(*(mat + 2) + 1)`? Quantos inteiros vêm antes dele na memória?

**Resposta.** É `mat[2][1]`: vai à linha 2, anda 1 posição e lê. Antes dele há duas linhas de 4 e mais 1: **9** inteiros.

### 16. O tamanho que some
**Enunciado.** Numa função `void mostra(int v[10])`, `sizeof(v)` dá o tamanho do vetor?

**Resposta: não.** Num parâmetro, o vetor vira ponteiro, e o 10 é ignorado. O resultado é o tamanho de um ponteiro, que costuma ser 8 bytes. A função precisa receber a quantidade à parte.

### 17. Um vetor de textos
**Enunciado.** Com `const char *dias[] = {"seg", "ter", "qua"}; const char **p = dias;`, o que mostram `*p`, `*(p + 1)`, `**p` e `*(*(p + 2) + 1)`?

**Resposta:** `seg`, `ter`, `s` e `u`. O nome do vetor vira o endereço do primeiro elemento, que já é um ponteiro. Por isso, `p` é um ponteiro para ponteiro. Um asterisco chega ao texto, e dois chegam a uma letra.

### 18. A subida mais longa
**Enunciado.** Um vetor guarda a temperatura de cada hora. Uma única função deve dizer onde começa a subida mais longa e quantas horas ela tem. Uma subida é um trecho em que cada valor é maior que o anterior. No empate, vale a primeira.

**Resolução.**
1. São duas respostas, e o `return` entrega uma. As duas saem por ponteiros, e o `return` diz se deu certo.
2. Com o vetor vazio, não há subida. A função devolve `false` e **não grava nada** nos endereços recebidos.
3. Guarde o começo do trecho atual. Quando um valor não é maior que o anterior, o trecho recomeça ali.
4. Só troque a melhor resposta se o trecho atual for **maior** que ela. Com `>=`, o empate ficaria com a última.

**Exemplo.** Em {3, 5, 4, 6, 9, 2}, a subida é 4, 6, 9: começa na posição **2** e tem **3** horas.

**Cuidado.** Um trecho de uma hora só também conta. Em {9, 7, 5}, a resposta é posição 0 e tamanho 1.

**Resposta:** função `maiorSubida`.

## Parte 2 · Alocação Dinâmica de Memória

### 19. O vetor que ficou pequeno
**Enunciado.** Um vetor reservado com `new float[n]` encheu. Crie uma função que o deixe maior, sem perder os valores.

**Resolução.** Não há como esticar um bloco: a memória logo depois dele pode ser de outro. É preciso mudar de lugar, nesta ordem:
1. reservar o bloco novo, com zeros;
2. copiar os n valores antigos;
3. devolver o bloco antigo;
4. guardar o endereço novo no ponteiro.

**Por que não devolver antes?** Se o passo 3 viesse primeiro, a cópia leria um bloco que já não é nosso. E, se faltasse memória, os valores estariam perdidos.

**O parâmetro.** A função muda o ponteiro de quem chamou. Por isso, recebe `float *&v`, uma referência a ele. Com `float *v`, ela mudaria só uma cópia, e quem chamou ficaria com o endereço antigo, já devolvido.

**Resposta:** função `aumenta`. Se o tamanho novo for menor ou faltar memória, ela devolve `false` e deixa tudo como estava.

### 20. Quem ficou sem devolver?
**Enunciado.** Para cada trecho, diga se está certo. Se não estiver, diga qual é o erro.

```cpp
// (a)
int *p = new int(5);
p = new int(7);
delete p;

// (b)
int *a = new int[3];
int *b = a;
delete[] a;
b[0] = 1;

// (c)
int *q = nullptr;
delete q;

// (d)
int *v = new int[3];
v = v + 1;
delete[] v;
```

**Resolução.** Conte os blocos e siga quem guarda cada endereço:
- **(a) Vaza.** Foram dois blocos e uma devolução. O endereço do 5 se perdeu na segunda linha.
- **(b) Usa o que não é mais dele.** Há um bloco só, com dois nomes. Devolver por `a` também vale para `b`.
- **(c) Certo.** Devolver um ponteiro nulo não faz nada.
- **(d) Erro na devolução.** O `delete[]` precisa do endereço que o `new[]` entregou. O `v` já aponta para o segundo valor.

**Resposta:** um vazamento, um uso depois da devolução, um certo e uma devolução com o endereço errado.

### 21. Emendar dois vetores
**Enunciado.** Um vetor tem as vendas da manhã, e outro, as da tarde. Devolva um vetor novo com todas, as da manhã primeiro.

**Resolução.**
1. Os tamanhos podem ser diferentes. A função recebe os dois, porque um ponteiro não diz quantos valores há no bloco.
2. Reserve `n + m` posições com `new`. Um vetor local sumiria no fim da função.
3. Copie a manhã nas posições de 0 a n − 1.
4. Copie a tarde a partir da posição **n**: o valor `j` da tarde vai para a posição `n + j`.
5. Devolva o ponteiro. Quem chama faz o `delete[]`.

**Exemplo.** {10, 20, 30} e {5, 15} dão 10, 20, 30, 5, 15. O último vai para a posição 3 + 1 = 4, a última do bloco.

**Se um dos dois estiver vazio,** o resultado é uma cópia do outro. Com os dois vazios, a função devolve `nullptr`.

**Resposta:** função `emendar`.

### 22. Guardar um texto que vai mudar
**Enunciado.** Um programa lê nomes sempre no mesmo vetor de letras. Guardar o endereço desse vetor não basta: no próximo nome, o texto muda. Crie uma função que devolva uma cópia.

**Resolução.** O texto termina com um zero, que também ocupa um lugar. Para "bolo", são 4 letras e **5** posições.

1. Conte as letras até o zero.
2. Reserve uma posição a mais que isso.
3. Copie as letras **e o zero**.

**O erro comum** é reservar só o número de letras. A cópia do zero cai fora do bloco. O programa pode parecer certo e falhar bem depois.

**Quem devolve?** Quem chamou, com `delete[]`. Em código de todo dia, `std::string` cuida de tudo isso.

**Resposta:** função `copiaTexto`.

### 23. Turmas de tamanhos diferentes
**Enunciado.** Uma escola guarda as faltas de cada aluno. As turmas têm 3, 1 e 4 alunos. Reserve a tabela sem desperdiçar lugar, com tudo em zero, de um jeito que `faltas[t][a]` funcione.

**Resolução.** Uma tabela de 3 × 4 teria 12 lugares, e só 8 seriam usados. Em vez disso:
1. reserve **um bloco** com a soma dos tamanhos, 3 + 1 + 4 = 8;
2. reserve um vetor de ponteiros, um por turma;
3. cada ponteiro começa onde a turma anterior termina: posições 0, 3 e 4 do bloco.

| Turma | Começa em | Alunos |
|---|---|---|
| 0 | 0 | 3 |
| 1 | 3 | 1 |
| 2 | 4 | 4 |

**Se o segundo pedido falhar,** devolva o bloco antes de sair. Senão, ele vaza.

**O que a tabela não sabe:** quantos alunos cada turma tem. Guarde os tamanhos à parte.

**Resposta:** função `reservaTurmas`. Ela reserva um ponteiro a mais, e o próximo exercício mostra para quê.

### 24. Trocar duas turmas de lugar
**Enunciado.** Na tabela do exercício 23, troque as turmas 0 e 2 sem copiar as faltas. Depois, devolva a memória. O que pode dar errado?

**Resolução.** Basta trocar os dois ponteiros. São três atribuições, qualquer que seja o tamanho das turmas. Os valores não saem do lugar.

**A armadilha.** Antes da troca, `faltas[0]` era o começo do bloco, e `delete[] faltas[0]` funcionaria. Depois dela, `faltas[0]` aponta para a posição 4, no **meio** do bloco. Devolver por ele é um erro, como no item (d) do exercício 20.

**A saída.** Guarde o começo do bloco num lugar que a troca não alcança. É o ponteiro a mais: com 3 turmas, `faltas[3]` guarda esse endereço.

**A ordem da devolução:** primeiro o bloco, por `faltas[3]`, e depois o vetor de ponteiros. Na ordem contrária, o endereço do bloco se perderia.

**Não esqueça** de trocar também os tamanhos, guardados à parte.

**Resposta:** funções `trocaTurmas` e `liberaTurmas`.
