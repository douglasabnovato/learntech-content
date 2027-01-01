# Imersão em C, sem professor

**O que é.** O método das escolas de programação sem aulas, e dois exercícios em C para praticá-lo em casa.

**Para quem.** Quem aprende fazendo e aceita errar em público.

**O que foi lido.** A lista de temas e o começo de três enunciados da etapa de entrada de uma dessas escolas. O material é restrito: nenhum enunciado nem solução aparece aqui. Os exercícios são nossos.

## A ideia central: quem corrige também aprende
Nessas semanas, não há professor. Você resolve exercícios no terminal e em C, e quem corrige são os colegas e um programa.

- **Corrigir ensina.** Para avaliar o colega, você precisa entender o código dele.
- **O corretor automático não negocia.** Um espaço a mais, e a resposta não vale. Irrita, e educa.
- **É puxado.** São semanas quase inteiras. Quem trabalha ou cuida de alguém precisa planejar antes, e isso deixa muita gente boa de fora.

O método cabe em casa, em menos horas:

1. Escolha um problema pequeno, sem procurar a solução.
2. Tente por 40 minutos.
3. Peça uma **dica**, e não o código.
4. Explique para alguém, linha por linha. Onde travar, volte.

## Exemplo completo: contar palavras
Um texto em C é uma fila de letras que termina num byte zero, o `'\0'`. O tamanho não está guardado em lugar nenhum.

```c
int contar_palavras(const char *s)
{
    int total = 0;
    int dentro = 0;

    while (*s != '\0')
    {
        if (*s == ' ')
            dentro = 0;
        else if (dentro == 0)
        {
            dentro = 1;
            total++;
        }
        s++;
    }
    return (total);
}
```

O segredo é não contar espaços, e sim **entradas** em palavra. O teste de mesa com `" oi  tu"`:

| letra | espaço | o | i | espaço | espaço | t | u |
|---|---|---|---|---|---|---|---|
| dentro | 0 | 1 | 1 | 0 | 0 | 1 | 1 |
| total | 0 | 1 | 1 | 1 | 1 | 2 | **2** |

## Segundo exemplo: repetir um texto
**Repetir "oi" 3 vezes, para formar "oioioi". Quantos bytes reservar?** 2 × 3 + 1 = **7**. O último é do `'\0'`.

```c
char *repetir(const char *s, size_t vezes)
{
    size_t n = 0;

    while (s[n] != '\0')
        n++;
    if (n != 0 && vezes > (SIZE_MAX - 1) / n)
        return (NULL);
    char *novo = malloc(n * vezes + 1);
    if (novo == NULL)
        return (NULL);
    for (size_t i = 0; i < n * vezes; i++)
        novo[i] = s[i % n];
    novo[n * vezes] = '\0';
    return (novo);
}
```

**1. A conta pode estourar.** Com um número enorme de vezes, a multiplicação daria a volta e reservaria pouco. A primeira conferência evita isso.

**2. `malloc` pode falhar.** Quando não há memória, ele devolve `NULL`, e usar esse valor derruba o programa.

**3. Quem chamou é o dono.** É dele a tarefa de chamar `free`.

Para compilar, ponha `#include <stdint.h>`, `#include <stdlib.h>` e, para o `printf` do exercício 8, `#include <stdio.h>` no alto do arquivo e use `gcc -Wall -Wextra -Werror`: cada aviso vira erro.

Mais sobre dono e limite em [Pensar como quem programa em C](/biblioteca/pensar-como-quem-programa-em-c).

## Antes de tentar uma seleção dessas
Leia as regras no site oficial da escola. E não publique enunciados nem soluções dela: além do direito de quem criou, você tira do próximo a parte que ensina.

## Exercícios resolvidos
### 1. Quantas palavras há em `"a b "`? Faça o teste de mesa

<details>
<summary>Resposta do exercício 1</summary>

**2.** O `a` entra na primeira, o espaço sai, o `b` entra na segunda, e o último espaço só sai. Nada é contado na saída.

</details>

### 2. Alguém contou os espaços e somou 1. O que dá com `" oi  tu"`?

<details>
<summary>Resposta do exercício 2</summary>

**4**: são três espaços, mais 1. O truque só funciona quando há um espaço entre as palavras e nenhum nas pontas.

</details>

### 3. Quantos bytes para repetir "programa" 4 vezes?

<details>
<summary>Resposta do exercício 3</summary>

8 × 4 + 1 = **33**.

</details>

### 4. O que `contar_palavras("oi\ttu")` devolve, com uma tabulação no meio?

<details>
<summary>Resposta do exercício 4</summary>

**1**: para a função, só o espaço separa. Dê esse trabalho a outra função:

```c
int separa(char c)
{
    return (c == ' ' || c == '\t' || c == '\n');
}
```

E troque `*s == ' '` por `separa(*s)`. O resultado passa a ser 2.

</details>

### 5. Alguém escreveu `malloc(n * vezes)`, sem o `+ 1`, e o programa funcionou. Está certo?

<details>
<summary>Resposta do exercício 5</summary>

**Não.** O `'\0'` foi escrito um byte depois do espaço reservado. O C não avisa: hoje pode funcionar, e amanhã estragar outro dado. Compile os testes também com `-fsanitize=address`, que acusa essa escrita na hora.

</details>

### 6. `repetir("", 5)` divide por zero?

<details>
<summary>Resposta do exercício 6</summary>

**Não.** O `n != 0 &&` vem antes da divisão, e o C para no primeiro falso. O laço também não roda, e o `% n` nunca é calculado. O resultado é um texto vazio, com 1 byte reservado.

</details>

### 7. Num sistema em que `SIZE_MAX` é 4.294.967.295, qual o maior número de vezes para "oi"?

<details>
<summary>Resposta do exercício 7</summary>

(4.294.967.295 − 1) ÷ 2 = **2.147.483.647**. O tamanho seria 4.294.967.295, exatamente o limite. Com uma vez a mais, a conta passaria dele e daria a volta. Na prática, o `malloc` deve recusar bem antes.

</details>

### 8. O que há de errado em `printf("%s\n", repetir("oi", 3));`?

<details>
<summary>Resposta do exercício 8</summary>

Duas coisas: o resultado pode ser `NULL`, e ninguém guardou o endereço para chamar `free`. O certo:

```c
char *t = repetir("oi", 3);
if (t != NULL)
{
    printf("%s\n", t);
    free(t);
}
```

</details>

### 9. Escreva uma função que devolva o tamanho da maior palavra

<details>
<summary>Resposta do exercício 9</summary>

```c
int maior_palavra(const char *s)
{
    int atual = 0;
    int maior = 0;

    for (; *s != '\0'; s++)
    {
        atual = (*s == ' ') ? 0 : atual + 1;
        if (atual > maior)
            maior = atual;
    }
    return (maior);
}
```

Com `"eu programo em C"`, dá **8**. É a mesma ideia do exemplo: lembrar uma coisa enquanto anda.

</details>

### 10. O corretor recusou, e o seu resultado parece igual ao esperado. O que olhar?

<details>
<summary>Resposta do exercício 10</summary>

O que não se vê: um espaço no fim, a quebra de linha que falta ou sobra, maiúscula, acento. No terminal, `cat -A` mostra o fim de cada linha e as tabulações, e `diff` compara os dois arquivos. Não discuta com o corretor antes disso.

</details>

## Para fazer hoje
- [ ] Fiz no papel o teste de mesa de `"a b "`.
- [ ] Expliquei o `+ 1` para outra pessoa, sem olhar.
- [ ] Li o código de um colega e escrevi uma dica, sem dar a resposta.
