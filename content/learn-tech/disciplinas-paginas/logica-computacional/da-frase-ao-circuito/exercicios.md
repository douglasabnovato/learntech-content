# Da frase ao circuito: exercícios resolvidos

Na dúvida, faça a tabela inteira. São poucas linhas, e ela sempre responde.

## Da frase para a tabela

### 1. Quantas linhas?
**Enunciado.** Uma regra tem quatro perguntas de sim ou não. Quantas linhas tem a tabela com todos os casos?

**Resolução.** Cada pergunta dobra o número de linhas: 2 × 2 × 2 × 2 = **16**.

### 2. Faça a tabela
**Enunciado.** Faça a tabela-verdade de `A e não B`, com as quatro linhas.

**Resolução.** Só dá 1 quando A é sim e B é não.

| A | B | `A e não B` |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

### 3. Escreva a expressão
**Enunciado.** Escreva a expressão desta regra: "Entra quem tem convite, ou quem é da equipe e está de crachá."

**Resolução.** `C ou (E e K)`, com C para convite, E para equipe e K para crachá.

## Mexer na expressão

### 4. Troque o não
**Enunciado.** Reescreva `não (A ou B)` sem o "não" do lado de fora dos parênteses.

**Resolução.** `não A e não B`. Ao entrar no parêntese, o "não" troca o OU por E.

### 5. No código
**Enunciado.** Reescreva sem o `!` de fora: `!(x > 0 || y > 0)`.

**Resolução.** `x <= 0 && y <= 0`. O `||` vira `&&`, e o contrário de "maior que" é "menor ou igual".

### 6. Sempre
**Enunciado.** O que há de errado com `if (nota >= 0 || nota <= 10)`?

**Resolução.** É sempre verdadeiro: todo número é maior ou igual a 0, **ou** menor ou igual a 10. O −5 passa, e o 50 também. O certo é `&&`.

### 7. Simplifique
**Enunciado.** Simplifique a expressão `(A e B) ou (A e não B)` e diga por que ela encurta.

**Resolução.** `A`. Tanto faz o B: se A é 1, um dos dois pedaços dá 1.

### 8. Da tabela
**Enunciado.** Três sensores, e a saída é 1 quando **pelo menos dois** são 1. Escreva a expressão.

**Resolução.** Pela receita, saem quatro pedaços. Simplificando: `(A e B) ou (A e C) ou (B e C)`.

## Circuitos e promessas

### 9. Só com uma
**Enunciado.** Faça um NÃO usando só a porta NÃO E.

**Resolução.** Ligue A nas duas entradas: `não (A e A)` é `não A`. Com a NÃO E dá para fazer todas as outras, e por isso ela é tão usada em circuitos.

### 10. A promessa
**Enunciado.** "Se a compra passa de 100, o frete é grátis." Uma compra de 80 teve frete grátis. A loja mentiu?

**Resolução.** Não. A frase só fala das compras acima de 100. Mentira seria cobrar frete de uma compra de 150.

### 11. O contrário
**Enunciado.** "Se o arquivo está vazio, o programa avisa." O programa avisou. O arquivo está vazio?

**Resolução.** Não dá para saber: a volta não vale. Ele pode avisar por outro motivo. Se **não** avisou, aí sim: o arquivo não está vazio.

### 12. Equivalentes?
**Enunciado.** As expressões `A ou (não A e B)` e `A ou B` são equivalentes?

**Resolução.** Sim. A única linha que a primeira poderia perder é A = 0 e B = 1, e nela o segundo pedaço dá 1.

### 13. A frase
**Enunciado.** "Só não vou se chover e fizer frio." Choveu, e fez calor. A pessoa vai?

**Resolução.** Vai. Ela só falta quando as duas coisas acontecem juntas.
