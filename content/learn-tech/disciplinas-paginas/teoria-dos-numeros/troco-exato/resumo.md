# Troco exato

Um caixa só tem notas de 20 e de 50. Ele paga 110 sem troco? E 105? A primeira tem jeito, a segunda não, e uma conta de um segundo diz qual é qual, mesmo com números enormes.

**Antes de começar:** mdc e Bézout, do [capítulo 4](/disciplinas/teoria-dos-numeros/a-maior-medida-comum).

## A ideia central: só múltiplos do mdc
Uma **equação diofantina linear** é a·x + b·y = c, em que só servem x e y **inteiros**. Seja d = mdc(a, b).

> tem solução **se, e só se,** d | c

Se há solução, d divide a·x + b·y, que é c. Se d | c, pegue Bézout e multiplique por c/d.

20 e 50: d = 10. O 110 serve, e o 105, não.

## Todas as soluções
Achada uma, (x₀, y₀), as outras são, para cada inteiro t:

> x = x₀ + (b/d)·t e y = y₀ − (a/d)·t

O que se ganha de um lado se perde do outro. E não há mais nenhuma: a diferença entre duas soluções satisfaz (a/d)·X = −(b/d)·Y, com a/d e b/d primos entre si. Então b/d divide X.

## Exemplo completo: ingressos
Ingressos a 18 e a 30 reais. A venda deu 84. Quantos de cada?

1. mdc(18, 30) = 6, e 6 | 84. Há soluções inteiras.
2. Divida tudo por 6: 3x + 5y = 14.
3. Bézout: 3 × 2 + 5 × (−1) = 1. Vezes 14: x₀ = 28, y₀ = −14.
4. Todas: x = 28 + 5t, y = −14 − 3t.
5. **Agora o mundo real:** nenhum pode ser negativo. 28 + 5t ≥ 0 dá t ≥ −5. −14 − 3t ≥ 0 dá t ≤ −5. Só t = −5.

**3 de 18 e 1 de 30.** `18 * 3 + 30 * 1` = `84`. Única.

São duas perguntas diferentes: há solução inteira? E há solução **sem negativos**?

A [demonstração](/laboratorio/troco-exato) tenta pagar 110 e 105, anda pelas soluções dos ingressos e mede 4 litros com dois baldes.

## Com dois tamanhos, o que nunca dá?
Se a e b são primos entre si, maiores que 1, o maior valor que **não** se paga sem negativos é **a·b − a − b**. Com 4 e 5, é 11: os selos do [capítulo 1](/disciplinas/teoria-dos-numeros/dominos). Com 3 e 5, é 7.

## Passo a passo: resolver
1. Ache d. Divide c? Se não, pare.
2. Divida tudo por d.
3. Ache uma solução: por tentativa, se é pequena, ou por Bézout.
4. Escreva todas, com t.
5. Aplique as condições do problema. Elas prendem t entre dois números.
6. Confira na conta **original**.

## Para fazer hoje
Veja duas embalagens do mesmo produto no mercado. Que quantidades nunca se conseguem?
