# Dominós: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O laço que se prova
Dafny é uma linguagem que confere o programa antes de ele rodar. Num laço, quem escreve diz o que é **sempre verdade**. A ferramenta então confere duas coisas: que a frase vale **ao entrar**, e que cada volta a **conserva**.

É a indução deste capítulo, com o primeiro caso e o passo. Se uma das duas falha, o programa nem é aceito, e ninguém precisou testar volta por volta.

**Fonte:** [Dafny, guia de início](https://dafny.org/latest/OnlineTutorial/guide), em inglês. A comparação com a indução é nossa.

## 2. O teste que parou no trinta
**Exemplo nosso.** Uma função de numerar notas funcionou nas 30 primeiras. A de número 100 saiu com um zero a menos. Todos tinham testado de 1 a 30, e a regra mudava quando o número ganhava uma casa. Passaram a testar as beiradas: 9, 10, 99 e 100.

## 3. Pagar com fichas
**Exemplo nosso.** Uma quermesse só tinha fichas de 3 e de 5 reais, e temia não conseguir cobrar alguns preços. Uma pessoa mostrou 8, 9 e 10. Dali em diante, basta juntar uma ficha de 3. Nenhum preço a partir de 8 precisou mudar.
