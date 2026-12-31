# Quando nada encaixa

A conta da área do círculo começa com uma raiz que não obedece a ninguém: não há a derivada de dentro, e não há produto. O truque é trocar x por um **seno**. A raiz some, e aparece o π.

**Antes de começar:** substituição e partes, do [capítulo 3](/disciplinas/calculo-2/desfazer-as-regras).

## A ideia central: reescrever antes de integrar
Quando nenhuma regra serve, a saída é escrever a **mesma** função de outro jeito. São três reescritas famosas.

## 1. Seno e cosseno em potência
O quadrado do seno não tem primitiva na tabela. Mas ele é igual a (1 − cos(2x)) ÷ 2, e isso se integra:

> `sen(x)²` tem primitiva `x/2 − sen(2x)/4`

Potência **ímpar** é mais fácil: separe um seno, e o resto vira cosseno pela igualdade sen² + cos² = 1.

## 2. Raiz de soma ou diferença de quadrados
Pitágoras desenha a troca:

| Aparece | Troque x por |
|---|---|
| raiz(a² − x²) | a·seno |
| raiz(a² + x²) | a·tangente |
| raiz(x² − a²) | a·secante, que é a ÷ cosseno |

**Exemplo completo.** Meio círculo de raio 2: `raiz(4 − x²)`, de −2 a 2. Com x = 2·sen(t), a raiz vira 2·cos(t), e dx, 2·cos(t) dt. As pontas passam a −π/2 e π/2. Sobra 4·cos², que o item 1 resolve: **2π**, a metade de um círculo de raio 2. Bate com π·2²/2.

## 3. Divisão de polinômios
Somar duas frações é fácil. **Frações parciais** desfazem a soma.

**Exemplo completo.** `(5x + 1)/((x + 1) · (x + 2))` é A/(x + 1) + B/(x + 2). Multiplique tudo por baixo:

> 5x + 1 = A(x + 2) + B(x + 1)

Vale para **todo** x. Escolha os espertos. Em x = −1: −4 = A. Em x = −2: −9 = −B, e B = 9. Cada pedaço dá um logaritmo. Aqui, com x > 0; no geral, use o módulo dentro do ln:

> `(5x + 1)/((x + 1) · (x + 2))` tem primitiva `9ln(x + 2) − 4ln(x + 1)`

Se o grau de cima não é menor que o de baixo, **divida primeiro**. Se o de baixo tem fator repetido ou que não se quebra, há mais parcelas.

A [demonstração](/laboratorio/quando-nada-encaixa) mostra por que a média do seno ao quadrado é a metade, troca x por um ângulo, desfaz uma soma de frações e cerca por número uma área sem fórmula.

## Quando não existe fórmula
`exp(−x²)`, `sen(x)/x` e muitas outras não têm primitiva escrita com as funções comuns. Está provado: não é falta de esforço. A área existe, e se calcula somando fatias. De 0 a 1, a de `exp(−x²)` é 0,7468.

## Passo a passo: na dúvida
1. Simplifique. Às vezes some tudo.
2. Tente o [capítulo 3](/disciplinas/calculo-2/desfazer-as-regras).
3. Potência de seno ou cosseno? Item 1.
4. Raiz com quadrados? Item 2.
5. Polinômio sobre polinômio? Item 3.
6. Nada? Some fatias, e diga com que erro.
7. Confira por número, num trecho qualquer.

## Para fazer hoje
Some 2/(x + 1) e 3/(x − 1) numa fração só. Agora desfaça.
