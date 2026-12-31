# A tabela que lê o programa: exercícios resolvidos

As gramáticas e as tabelas são as do resumo. O `$` é o fim do texto.

## A tabela LL(1)

### 1. Falta o parêntese
**Enunciado.** O que a tabela LL(1) diz do texto `(n`, e por que ela só reclama no fim?

**Resolução.** "esperava ), veio $". O `E` de dentro terminou, e a pilha ainda tem o parêntese.

### 2. Uma lista entre colchetes
**Enunciado.** Calcule primeiros e seguintes de `L → [ I ]`, `I → n R | ε` e `R → , n R | ε`.

**Resolução.** Primeiros: `[`; `n`; `,`. Seguintes: `$`; `]`; `]`. O `R` está no fim do `I`, e herda os seguintes dele. É LL(1).

### 3. Recursão na tabela
**Enunciado.** A gramática `E → E + T | T` pode ser lida por uma tabela LL(1)?

**Resolução.** Não. As duas regras começam pelos primeiros de `T`: `n` e `(` ficam com duas regras cada.

### 4. Começo comum
**Enunciado.** As regras `C → x = E | x ( L )` começam igual. Fatore para a tabela decidir.

**Resolução.** Fica `C → x R` e `R → = E | ( L )`. Lido o `x`, a letra seguinte decide qual das duas regras vale.

## Conflitos

### 5. O "senão" na tabela
**Enunciado.** Em `S → i S R | x` e `R → e S | ε`, `i` é "se" e `e` é "senão". Onde está o conflito?

**Resolução.** Conflito em `R` com `e`: pode ler o senão ou sumir e deixá-lo para o "se" de fora. O costume é ler: ele fica com o "se" mais próximo.

### 6. Empilhar ou reduzir
**Enunciado.** Na gramática ambígua, com `E * E` na pilha e `+` à frente, o que fazer para a conta sair certa?

**Resolução.** Reduzir: a multiplicação é mais forte. É o que se declara a um gerador, como **precedência**.

## De baixo para cima

### 7. Quantas reduções
**Enunciado.** Quantas reduções houve na leitura de `n+n*n`, de baixo para cima?

**Resolução.** **8**, uma por troca da árvore. Lidas de trás para a frente, são a derivação que troca sempre o nome mais à **direita**. É daí o R de LR.

### 8. Ficar com a primeira
**Enunciado.** Duas regras caíram na mesma casa da tabela. Posso ficar com a primeira?

**Resolução.** Só se souber o que muda, e tiver escrito um teste. No "senão", é uma decisão da linguagem. Em geral, a segunda regra some em silêncio.
