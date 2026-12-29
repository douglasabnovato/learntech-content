# Peças que já vêm prontas: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Quando 1,1 não cabe em binário
Peça 1,1 + 2,2 a uma linguagem de programação, e pode sair 3,3000000000000003. O manual do Python explica: esses números **não têm forma exata** em binário.

Por isso a linguagem traz um tipo decimal, que faz a conta como se aprende na escola. Com ele, 0,1 + 0,1 + 0,1 − 0,3 dá **exatamente zero**. O manual o recomenda para contabilidade, onde igual tem de ser igual. É a ideia do BCD: gastar mais para guardar o decimal como ele é.

**Fonte:** [Python, módulo decimal](https://docs.python.org/3/library/decimal.html), em inglês. A comparação com o BCD é nossa.

## 2. A versão 2.10 que parecia velha
**Exemplo nosso.** Um programa avisava "há versão nova: 2.9" a quem já tinha a 2.10. Ele comparava letra por letra, e o 9 ganhava do 1. Separaram pelos pontos e compararam número com número, do mais importante ao menos. O aviso sumiu.

## 3. O placar que mostrava nove
**Exemplo nosso.** O placar de uma quadra às vezes ficava em 9 sem ninguém marcar ponto. O contador, com ruído, caía no 12, e o placar mostrava um número que parecia certo. Passaram a apagar tudo quando a entrada não fosse de 0 a 9. Placar apagado, todo mundo percebe.
