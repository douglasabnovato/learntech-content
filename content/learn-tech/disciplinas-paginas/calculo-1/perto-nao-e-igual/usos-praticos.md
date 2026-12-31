# Perto não é igual: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A subtração que come casas
Para um x bem pequeno, `exp(x) - 1` é quase 1 menos 1, e a conta perde quase todos os algarismos. É a mesma doença da tabela deste capítulo. O manual do Python mostra: com x igual a 0,00001, a subtração direta acerta 11 casas.

A saída foi criar outra função, `math.expm1`, que calcula o mesmo valor sem passar pela subtração, com a precisão inteira. Quando uma linguagem tem uma função que parece repetida, procure um limite por trás.

**Fonte:** manual do Python, [math.expm1](https://docs.python.org/3/library/math.html#math.expm1), em inglês.

## 2. A nota de quem ainda não tem nota
**Exemplo nosso.** Um aplicativo mostra a média das avaliações de cada entregador. Quem começou hoje tem 0 pontos em 0 avaliações, e a tela mostrou `NaN`.

Zero sobre zero não é zero, nem é cinco estrelas. Falta informação, e a conta não vai inventá-la. A equipe decidiu o que escrever nesse caso: "novo por aqui".

## 3. Dez saem mais barato que nove
**Exemplo nosso.** Uma papelaria cobra 10 reais por caderno. A partir de 10 cadernos, cobra 8 por **todos**. Nove custam 90 reais, e dez, 80.

Chegando à fronteira pela esquerda, o total vai para perto de 100. Pela direita, começa em 80. Os lados discordam, e os clientes descobrem: ninguém compra nove. O conserto é dar o desconto só no que passa.
