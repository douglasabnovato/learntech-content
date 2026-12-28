# Strings: exercícios resolvidos

As linhas soltas ficam dentro do `main`, com `stdio.h`, `string.h` e `ctype.h` no alto.

## Entender

### 1. Quantas caixas, quantas letras?
**Enunciado.** O que aparece?
```c
char s[10] = "mar";
printf("%d\n", (int) strlen(s));
s[1] = '\0';
printf("%d\n", (int) strlen(s));
printf("%s\n", s);
```

**Resposta na tela:**

```tela
3
1
m
```

**Resolução.** O vetor tem sempre 10 caixas. O texto tem 3 letras no começo. Com o `\0` na posição 1, ele acaba ali, e o `r` continua na memória, sem ser visto.

O `(int)` está ali porque `strlen` devolve um tipo próprio para tamanhos, e o `%d` pede um `int`. Guardar em `int n = strlen(s);` faz o mesmo.

### 2. Ache os quatro erros
**Enunciado.**
```c
char s[4] = "nuvem";
char c = "n";
s = "lua";
scanf("%s", &s);
```

**Resposta.**
1. São 5 letras e o `\0` para 4 caixas.
2. `"n"` é um texto. Uma letra é `'n'`.
3. Depois da criação, um texto não é trocado com `=`. O certo é `strcpy(s, "lua");`.
4. O vetor vai sem `&`, e falta o limite: `scanf("%3s", s)`.

### 3. Letra ou número?
**Enunciado.** O que aparece?
```c
char c = '4';
int n = c - '0';
printf("%c %d %d\n", c, n, n + 1);
c = c + 1;
printf("%c\n", c);
```

**Resposta na tela:**

```tela
4 4 5
5
```

**Resolução.** `c` é o desenho do 4. Tirar `'0'` dá o número 4. Somar 1 ao caractere leva ao desenho seguinte.

## Percorrer

### 4. Teste de mesa
**Enunciado.** O que aparece?
```c
char s[7] = "cinema";
for (int i = 0; s[i] != '\0'; i = i + 2) {
    printf("%c", s[i]);
}
printf("\n");
```

**Resposta na tela:**

```tela
cnm
```

**Resolução.** As posições lidas são 0, 2 e 4. A próxima é a 6, que tem o `\0`, e o laço para.

### 5. A palavra que quebra o laço
**Enunciado.** No exercício 4, o que acontece com `char s[8] = "abacate"`?

**Resolução.** São 7 letras, e o `\0` está na posição 7. O laço olha 0, 2, 4, 6 e depois 8: **pula o `\0`** e sai do vetor.

**Resposta:** ele passa do fim. Quem anda de 2 em 2 precisa de outra pergunta, como `i < n`, com `int n = strlen(s);` antes do laço.

### 6. Senha
**Enunciado.** Aceite uma senha só se ela tiver 8 letras ou mais e pelo menos um algarismo. Quando é possível parar de olhar?

**Resolução.** No primeiro algarismo já se sabe que tem. O "não tem" só vale depois do `\0`. É a busca do capítulo 4: o `return 1` fica dentro do laço, e o `return 0`, depois dele.

**Resposta:** programa `senha.c`. Use senhas inventadas: ela aparece na tela enquanto é digitada.

### 7. Trocar o ponto pela vírgula
**Enunciado.** Mude `"19.90"` para `"19,90"`.

**Resposta em C:**

```c
char preco[8] = "19.90";
for (int i = 0; preco[i] != '\0'; i++) {
    if (preco[i] == '.') {
        preco[i] = ',';
    }
}
printf("%s\n", preco);
```

Na tela:

```tela
19,90
```

**Resolução.** Trocar uma letra por outra não muda o tamanho, e o `\0` fica no lugar.

## Comparar e juntar

### 8. Quem vem antes?
**Enunciado.** Diga se o resultado de cada `strcmp` é zero, negativo ou positivo:
1. `strcmp("casa", "casa")`
2. `strcmp("bola", "casa")`
3. `strcmp("sol", "solar")`
4. `strcmp("Zebra", "abelha")`

**Resolução.** No 3, as três primeiras letras são iguais. Depois, "sol" tem o `\0`, que é o menor de todos. No 4, as maiúsculas vêm antes na tabela.

**Resposta:** zero, negativo, negativo, negativo. Programa `ordem.c`.

### 9. A conta das caixas
**Enunciado.** O nome e o sobrenome têm até 20 letras cada. Que tamanho precisa ter o vetor para `nome.sobrenome`?

**Resolução.** 20 do nome, 1 do ponto, 20 do sobrenome e 1 do `\0`.

**Resposta:** 42. Programa `usuario.c`.

### 10. Na ordem errada
**Enunciado.** A ideia era escrever "guarda-chuva". O que aparece?
```c
char s[20] = "";
strcat(s, "chuva");
strcpy(s, "guarda-");
printf("%s\n", s);
```

**Resposta na tela:**

```tela
guarda-
```

**Resolução.** O `strcpy` começa sempre da posição 0, e apagou o que havia. Copie primeiro e junte depois.

## Letras e contas

### 11. O segredo
**Enunciado.** Ande 3 letras para a frente em cada letra minúscula. Depois do `z`, volte para o `a`.

**Resolução.** São três passos: tire `'a'`, para ter um número de 0 a 25; some 3 e use `% 26`, para dar a volta; some `'a'`, para voltar a ser letra. Com `y`: 24 + 3 = 27, 27 % 26 = 1, que é o `b`.

Para desfazer, ande 23: 3 + 23 = 26, a volta completa.

**Resposta:** programa `segredo.c`. É um jogo antigo, e não protege nada: são só 25 tentativas.

### 12. O formato da placa
**Enunciado.** As placas novas de carro, no Brasil, têm três letras, um número, uma letra e dois números. Confira o formato sem escrever sete `if`.

**Resolução.** Guarde o formato num texto, `"LLLNLNN"`, e percorra os dois juntos, com o mesmo `i`. Confira antes se os tamanhos são iguais.

**Resposta:** programa `placa.c`. Ele confere só o formato, e não se a placa existe.
