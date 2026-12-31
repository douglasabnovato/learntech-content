# Perto não é igual

`(x² − 4)/(x − 2)` não existe em x = 2: dá zero sobre zero. Mesmo assim, com 1,99 dá 3,99, e com 2,01 dá 4,01. Todo mundo em volta aponta para o 4. O ponto não respondeu, mas a vizinhança respondeu.

**Antes de começar:** distância e módulo, do [capítulo 1](/disciplinas/calculo-1/distancia-nao-tem-sinal).

## A ideia central: para onde a vizinhança aponta
O **limite** diz de que valor a função se aproxima quando a entrada se aproxima de um ponto. **Não importa** o que acontece **no** ponto. Pode ser buraco, pode ser outro valor.

Com mais cuidado: o limite é L se dá para deixar a saída **tão perto de L quanto se queira**, bastando pôr a entrada perto o suficiente, sem ser o próprio ponto. Você escolhe a tolerância da saída, e alguém sempre acha uma tolerância para a entrada.

## Exemplo completo: o buraco

| x | 1,9 | 1,99 | 2 | 2,01 | 2,1 |
|---|---|---|---|---|---|
| saída | 3,9 | 3,99 | não existe | 4,01 | 4,1 |

Por quê? Porque x² − 4 = (x − 2)(x + 2). **Fora do 2**, os (x − 2) se cancelam, e sobra x + 2.

> limite de `(x² − 4)/(x − 2)` em 2 é `4`

"Zero sobre zero" não é resposta: é o aviso de que falta conta.

## Quando não há limite
**Os lados discordam.** Entrega até 5 km custa 8 reais; acima, 12. Chegando ao 5 pela esquerda, 8. Pela direita, 12. Cada lado tem o seu, e o limite dos dois juntos não existe.

**Cresce sem parar.** `1/x²` perto de zero passa de qualquer número. Escreve-se "infinito", que é um jeito de dizer **como** o limite falha.

## Muito longe
Uma gráfica cobra 100 de preparo e 3 por cópia. O custo de **cada** cópia é (3x + 100)/x. Com 10 cópias, 13 reais. Com 1.000, 3,10. No infinito, **3**: o preparo se dilui.

Em divisão de polinômios, só o maior grau conta lá longe.

## As regras
Se f vai a L e g vai a M no mesmo lugar, com L e M **números**:

- a soma vai a L + M, e a diferença, a L − M;
- o produto vai a L·M. Em especial, um número fixo sai para fora;
- a divisão vai a L/M, **se M não é zero**;
- potência e raiz: Lⁿ, e raiz(L) se L é positivo.

Valem também muito longe. Lá, use que 1/x vai a 0: divida em cima e embaixo pelo maior grau. (3x + 100)/x = 3 + 100/x vai a 3 + 0.

As regras **não** respondem quando um dos dois é infinito ou quando M é zero. Infinito menos infinito pode dar qualquer coisa.

## A tabela pode mentir
Um limite famoso: `sen(x)/x` em 0 é 1, com x em radianos. A tabela sugere, e o [capítulo 10](/disciplinas/calculo-1/espremer-entre-dois) mostra. Mas veja `((5 + x²)² − 25)/x²`, cujo limite em 0 é 10:

| x | o computador diz |
|---|---|
| 1 | 11,0000 |
| 0,01 | 10,0001 |
| 0,00000001 | **0** |

No último, x² é tão pequeno que some ao lado de 5. A conta perdeu tudo. O nome disso é **cancelamento catastrófico**. A tabela **sugere**, e a álgebra **mostra**.

A [demonstração](/laboratorio/perto-nao-e-igual) chega ao buraco pelos dois lados, mostra dois lados que discordam, dilui um custo fixo e flagra uma tabela que mente.

## Passo a passo: achar um limite
1. Ponha o ponto na conta. Deu um número, e a função é das comuns? Acabou.
2. Deu 0/0? Fatore, ou multiplique pelo conjugado se houver raiz.
3. Deu número sobre 0? Olhe os dois lados, com o sinal.
4. Há módulo ou pedaços? Faça os dois lados.
5. Longe? Divida tudo pelo maior grau.
6. Confira com três valores próximos.

## Para fazer hoje
Pegue um preço com taxa fixa. Quanto sai cada unidade com 1, com 10 e com 1.000?
