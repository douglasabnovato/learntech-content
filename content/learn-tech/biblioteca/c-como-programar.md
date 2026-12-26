# C: como programar, de Paul e Harvey Deitel: o livro de mesa

**O que é.** Um livro grande, na 6ª edição, de 2011: C do começo às estruturas de dados, e uma segunda parte com C++.

**Para quem.** Quem faz uma disciplina de C. Para começar do zero por conta própria, pode cansar.

**O que foi lido para esta página.** Do capítulo 7, sobre ponteiros: declaração, operadores, passagem por referência, `const`, `sizeof`, aritmética e a relação com vetores. Os outros capítulos não são avaliados aqui. Os exemplos e os exercícios são nossos.

## A ideia central: o endereço também é um valor
Uma variável guarda um valor. Um ponteiro guarda **onde** o valor está. São só dois sinais:

- `&x` é "o endereço de x";
- `*p` é "o que está no endereço p".

```text
   p            x
[ 1000 ] ---> [ 7 ]   (x mora no endereço 1000)
```

`p` vale 1000. `*p` vale 7. E `*p = 9` muda o `x`.

## A tabela que evita metade dos erros

| Escrevo | Significa |
|---|---|
| `int *p;` | p é um ponteiro para int, ainda sem destino |
| `int *p = NULL;` | não aponta para nada, e dá para testar |
| `int *a, b;` | só `a` é ponteiro; `b` é um int comum |
| `*(v + 2)` | o mesmo que `v[2]` |
| `const int *v` | prometo não mudar o conteúdo por aqui |

**Aviso sobre o livro.** Na tradução lida (6ª edição, de 2011, 2ª reimpressão, de janeiro de 2014), uma frase da seção 7.5 saiu trocada: diz que `const` marca o que "deve ser modificado". É o contrário, como o resto da própria seção mostra.

## Exemplo completo: uma função que devolve duas respostas
C passa **cópias** para as funções. Por isso, esta troca não troca nada:

```c
void troca_errada(int a, int b) {
    int t = a;
    a = b;
    b = t;
}
```

Ela mexe nas cópias e as joga fora. Para mexer no original, envie o endereço:

```c
void troca_certa(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}
```

Chama-se com `troca_certa(&x, &y);`. O mesmo truque serve para devolver mais de uma resposta. Qual a maior e a menor nota da turma?

```c
int maior_e_menor(const int *v, int n, int *maior, int *menor) {
    if (n <= 0) return 0;
    *maior = v[0];
    *menor = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] > *maior) *maior = v[i];
        if (v[i] < *menor) *menor = v[i];
    }
    return 1;
}
```

Três decisões para copiar:

1. **O tamanho vai junto.** Dentro da função, o vetor virou um endereço, e o endereço não sabe quantas casas existem.
2. **O retorno diz se deu certo.** Com a turma vazia, devolve 0 e não toca nas respostas.
3. **O `const`** avisa que as notas não serão mudadas, e o compilador cobra a promessa.

## Passo a passo para depurar um ponteiro
1. **Desenhe** as caixas e as setas. Sem desenho, não siga.
2. Pergunte de cada ponteiro: para onde aponta? Já recebeu destino? O destino ainda existe?
3. Confira os limites: a última casa de um vetor de n é a `n - 1`.
4. Compile com avisos: `gcc -Wall -Wextra -g programa.c -o programa`.
5. Se ainda falhar, acrescente `-fsanitize=address`, que aponta a linha do acesso errado, nos sistemas em que está disponível.
6. Só então mude o código. Trocar `*` por `&` até compilar não é depurar.

## Exercícios resolvidos
### 1. O que imprime?

```c
int v[4] = {10, 20, 30, 40};
int *p = v + 1;
printf("%d %d %d\n", *p, *(p + 2), (int)(p - v));
```

<details>
<summary>Resposta do exercício 1</summary>

**20 40 1.** `v + 1` é a segunda casa. Mais duas, a quarta. E a distância entre ponteiros se conta em **casas**, e não em bytes.

</details>

### 2. Endereços
`v` é um vetor de int, de 4 bytes cada, e começa em 1000. Quanto vale `v + 3`? E se fosse de double, de 8 bytes?

<details>
<summary>Resposta do exercício 2</summary>

1000 + 3 × 4 = **1012**. Com double, 1000 + 3 × 8 = **1024**. O compilador multiplica pelo tamanho do tipo.

</details>

### 3. `*p++` ou `(*p)++`?
Com `v = {10, 20}` e `p = v`, o que fazem `x = *p++;` e depois `(*p)++;`?

<details>
<summary>Resposta do exercício 3</summary>

A primeira pega o 10 e anda uma casa: `x` é 10. A segunda soma 1 ao conteúdo: `v[1]` vira **21**. Na dúvida, escreva em duas linhas.

</details>

### 4. Quantos bytes?
`int v[20]` ocupa 80 bytes, com int de 4. Dentro de uma função que recebeu `int *v`, `sizeof(v)` dá quanto?

<details>
<summary>Resposta do exercício 4</summary>

O tamanho do **ponteiro**: 8 num sistema de 64 bits, e 4 nos de 32, como no exemplo do livro. Por isso o tamanho precisa ir junto.

</details>

### 5. Um a mais
`for (int i = 0; i <= n; i++) soma += v[i];`. Qual o problema?

<details>
<summary>Resposta do exercício 5</summary>

Lê `v[n]`, que está fora. C não avisa: pode somar lixo, travar ou parecer certo por meses. O sinal é `<`.

</details>

### 6. Inverta um vetor sem usar outro.

<details>
<summary>Resposta do exercício 6</summary>

```c
void inverter(int *v, int n) {
    int *ini = v;
    int *fim = v + n - 1;
    while (ini < fim) {
        int t = *ini;
        *ini = *fim;
        *fim = t;
        ini++;
        fim--;
    }
}
```

`{1, 2, 3, 4, 5}` vira `{5, 4, 3, 2, 1}`, e o do meio nem se mexe. Teste também com quatro casas e com uma. Com `n` igual a zero, confira antes de chamar: `v - 1` nem deveria ser calculado.

</details>

### 7. O tamanho de um texto
Quantas letras há, e quantas casas ocupa "casa"?

<details>
<summary>Resposta do exercício 7</summary>

```c
int tamanho(const char *s) {
    int n = 0;
    while (*s != '\0') {
        n++;
        s++;
    }
    return n;
}
```

Quatro letras e **cinco** casas: a última guarda o `\0`, que marca o fim. Quem reserva quatro escreve fora. E, em UTF-8, `"ção"` dá 5, porque `ç` e `ã` ocupam dois bytes cada.

</details>

### 8. O endereço que venceu

```c
int *errada(void) {
    int x = 7;
    return &x;
}
```

<details>
<summary>Resposta do exercício 8</summary>

`x` deixa de existir quando a função termina, e o endereço devolvido não vale mais. Pode até imprimir 7 uma vez. Devolva o valor, ou receba de quem chama o lugar para escrever.

</details>

### 9. Ponteiro sem destino
`int *p; *p = 5;`

<details>
<summary>Resposta do exercício 9</summary>

Escreve num lugar qualquer. Comece com `int *p = NULL;` e confira antes de usar: `if (p != NULL)`. Escrever em NULL também é erro, mas costuma parar na hora, em vez de estragar outra coisa em silêncio.

</details>

## Vale a pena hoje?
C mostra o que outras linguagens escondem: memória, endereço, tamanho. Vale para sistemas, eletrônica e para entender o resto. Para fazer uma página, não. E a parte de C++ do livro é anterior ao C++ moderno: para isso, busque outro.

## Onde encontrar
Paul Deitel e Harvey Deitel, Pearson Prentice Hall. Lemos a 6ª edição brasileira, de 2011. A edição atual, a 9ª, em inglês, está na [página dos autores](https://deitel.com/c-how-to-program-9-e/).

## Para fazer hoje
- [ ] Desenhei o vetor e as setas do exercício 3 antes de rodar.
