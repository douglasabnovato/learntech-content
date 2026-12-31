# A reta que faz conta de cabeça

Quanto é a raiz de 16,4? Sem calculadora: 4,05. O valor certo é 4,04969. Não houve mágica. Perto do 16, a curva da raiz e a sua tangente são quase a mesma linha, e a reta é fácil.

**Antes de começar:** a tangente, do [capítulo 4](/disciplinas/calculo-1/a-velocidade-de-agora).

## A ideia central: de perto, tudo é reta
Quem conhece o valor e a derivada num ponto **a** conhece bem a vizinhança:

> f(x) é perto de f(a) + f'(a)·(x − a)

Escolha para **a** um ponto fácil. Quanto mais longe dele, pior.

## Exemplo completo: a raiz
Em 16: a raiz é 4, e a derivada é 1/(2 × 4) = 0,125. Para 16,4, ande 0,4:

> 4 + 0,125 × 0,4 = 4,05

| x | Pela reta | De verdade | Erro |
|---|---|---|---|
| 16,4 | 4,0500 | 4,0497 | 0,0003 |
| 20 | 4,5000 | 4,4721 | 0,0279 |
| 36 | 6,5000 | 6,0000 | 0,5000 |

Dez vezes mais longe, um erro quase **cem** vezes maior: ele cresce com o quadrado da distância. E sempre para cima, porque a curva da raiz se dobra para baixo da reta.

## O erro que se espalha
Se uma medida tem 1% de erro, o quadrado dela tem cerca de 2%, e o cubo, cerca de 3%. Mediu o lado de uma sala com 1% de folga? A área tem 2%. O expoente multiplica o erro relativo.

## Quem ganha a corrida

| x | ln(x) | x | x² | exp(x) |
|---|---|---|---|---|
| 10 | 2,3 | 10 | 100 | 22.026 |
| 100 | 4,6 | 100 | 10.000 | 2,7 × 10⁴³ |

Muito longe, a exponencial vence qualquer potência, e qualquer potência positiva vence o logaritmo. É a ordem que decide se um programa aguenta crescer.

Para comparar duas que vão **ambas** a zero, ou **ambas** ao infinito, há a **regra de L'Hôpital**: troque as duas pelas derivadas e tente de novo. O limite de `(x³ − 1)/ln(x)` em 1 é `3`, porque a divisão vira 3x²/(1/x).

**Só vale** se a forma é 0/0 ou infinito sobre infinito. Fora disso, ela devolve um número errado sem reclamar. E só vale se o novo limite existir, ou for infinito: muito longe, (x + sen(x))/x vai a 1, mas (1 + cos(x))/1 não vai a lugar nenhum.

## Quanto tempo para dobrar?
Com taxa de i% por período, divida 70 por i. O 70 vem de ln(2), que é 0,693, e de ln(1 + x) ser perto de x. É prima da [regra do 72](https://en.wikipedia.org/wiki/Rule_of_72), que troca o número por um mais fácil de dividir. A 7% ao ano: 10 anos. A conta exata dá 10,24.

A [demonstração](/laboratorio/a-reta-que-faz-conta-de-cabeca) compara a reta com a raiz em três distâncias, espalha 1% de erro, faz uma corrida de quatro funções e testa quando L'Hôpital vale.

## Passo a passo: aproximar
1. Escolha um ponto próximo e fácil.
2. Valor e derivada ali.
3. Ande: derivada vezes a distância.
4. Sobra ou falta? Veja para que lado a curva se dobra.
5. Precisa de mais precisão? Um ponto mais perto, ou mais termos, como no [capítulo 12](/disciplinas/calculo-1/a-curva-que-imita-a-outra).

## Para fazer hoje
Estime a raiz de 26 e a de 50 de cabeça. Depois confira.
