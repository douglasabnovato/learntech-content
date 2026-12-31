# Saltar até a raiz: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A planilha que pede um palpite
A função de taxa interna de retorno do Excel, a TIR, aceita um segundo argumento: um palpite do resultado. Se você não der, ela parte de 10%. A partir dali, repete a conta até acertar com erro de 0,00001%. Se em 20 tentativas não chega, devolve o erro #NUM!, e o manual sugere tentar com outro palpite.

Agora você sabe por quê. É um método que salta, e o ponto de partida decide se ele chega. O erro não diz que a taxa não existe.

**Fonte:** ajuda da Microsoft, [função IRR](https://support.microsoft.com/en-us/office/irr-function-64925eaa-9988-495b-b290-3ad0c163c1bc), em inglês.

## 2. O lado do terreno, sem calculadora
**Exemplo nosso.** Um terreno quadrado tem 200 metros quadrados. Quanto mede o lado? Chute 14, porque 14 × 14 = 196.

Um passo de Newton é a média entre 14 e 200 ÷ 14. Dá 14,142857. O certo é 14,142136: o erro é menor que um milímetro. Bastou um passo, porque o chute era bom.

## 3. A conta que nunca voltava
**Exemplo nosso.** Um simulador repetia Newton até a mudança ficar minúscula. Funcionou por um ano. Um dia, os dados de um cliente caíram no vai e vem deste capítulo: 0, 1, 0, 1. A página travou.

Faltava uma linha: o limite de passos. Com ela, o programa para em 50 e **avisa** que não achou. Devolver o último valor, calado, seria pior que travar.

