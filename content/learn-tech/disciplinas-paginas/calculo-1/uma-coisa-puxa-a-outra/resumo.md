# Uma coisa puxa a outra

Num gráfico animado, uma barra tem 40 pixels de largura e cresce para cima, 3 pixels por segundo. A **diagonal** dela também cresce 3 por segundo? No começo, quase nada. Depois, cada vez mais perto de 3, sem chegar lá.

**Antes de começar:** a regra da cadeia, do [capítulo 5](/disciplinas/calculo-1/as-regras-do-jogo).

## A ideia central: derive a ligação
Duas medidas estão presas por uma conta. As duas mudam com o tempo. Derive a **conta inteira** em relação ao tempo, e as velocidades ficam presas também.

## Exemplo completo: a barra
A altura é y, e a diagonal, d. Pitágoras prende as duas:

> d² = 40² + y²

Derive em relação ao tempo. Pela cadeia, y² dá 2y vezes y', porque y também muda:

> 2d·d' = 2y·y', ou seja, d' = y·y' ÷ d

Só **agora** ponha os números. Com y = 30, d = 50: d' = 30 × 3 ÷ 50 = **1,8 pixel por segundo**.

| Altura (px) | Diagonal (px) | Cresce a (px/s) |
|---|---|---|
| 0 | 40 | 0,00 |
| 30 | 50 | 1,80 |
| 96 | 104 | 2,77 |

O erro clássico é pôr y = 30 **antes** de derivar. Aí o 30 vira constante, e a derivada dá zero: uma barra parada.

## A mesma ideia sem tempo: derivada implícita
A elipse `x² + 4y² = 100` não é uma função: quase todo x tem dois y. Mesmo assim, em (6, 4) existe tangente. Derive os dois lados, lembrando que y depende de x:

> 2x + 8y·y' = 0, ou seja, y' = −x ÷ (4y)

Em (6, 4): **−3/8**. Em (8, −3): 2/3. Não foi preciso isolar y.

## A função ao contrário
Se y = ln(x), então exp(y) = x. Derive: exp(y)·y' = 1, e y' = 1/x. Foi assim que o logaritmo entrou na tabela.

A mesma manobra dá a derivada do arco-tangente, que devolve o ângulo a partir da inclinação:

> `arctg(x)` tem derivada `1/(1 + x²)`

Em palavras: a derivada da inversa é 1 dividido pela derivada da original, **no ponto correspondente**. Se g é a inversa de f, g'(y) = 1/f'(g(y)), desde que f' não seja zero ali. Em x³, no 0, a derivada é zero, e a raiz cúbica fica em pé no 0.

A [demonstração](/laboratorio/uma-coisa-puxa-a-outra) acompanha a barra em quatro alturas, repete o erro clássico, desenha duas tangentes na elipse e faz crescer a distância de parada de um carro.

## Passo a passo: taxas ligadas
1. Desenhe. Dê letra ao que **muda** e número ao que **não** muda.
2. Escreva o que se sabe e o que se quer, como derivadas, com unidade.
3. Ache a conta que prende as letras.
4. Derive em relação ao tempo.
5. Só então ponha os números do instante.
6. O sinal faz sentido? Cresce ou diminui?

## Para fazer hoje
Encha um copo de lado inclinado com vazão constante. O nível sobe sempre igual? Por quê?
