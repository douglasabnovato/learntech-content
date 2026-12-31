# Por que vale

"Se a derivada é zero o tempo todo, a função não muda." Óbvio? Tente provar. A derivada fala de **um** ponto, e a frase fala do trecho inteiro. Para atravessar de um para o outro, é preciso uma ponte. Ela tem nome.

**Antes de começar:** continuidade, do [capítulo 3](/disciplinas/calculo-1/sem-tirar-o-lapis), e derivada, do [capítulo 4](/disciplinas/calculo-1/a-velocidade-de-agora). Sobre provar, veja [Por que é sempre assim?](/disciplinas/matematica-e-logica/por-que-e-sempre-assim).

## A ideia central: uma escada de provas
Cada resultado se apoia no anterior. Se alguém duvidar de um, desça um degrau.

## 1. O limite é um só
Suponha dois limites, L e M, diferentes. Escolha uma folga menor que a **metade** da distância entre eles. Perto do ponto, f estaria a menos dessa folga de L **e** de M. Então L e M estariam a menos de duas folgas um do outro, menos que a própria distância. Impossível. Logo, L = M.

## 2. Quem tem derivada é contínua
Para h diferente de zero:

> f(a + h) − f(a) = [(f(a + h) − f(a)) ÷ h] × h

O colchete vai à derivada, um número. O h vai a 0. O produto vai a 0. Logo, f(a + h) vai a f(a), e isso é ser contínua.

## 3. A regra do produto
Some e tire o mesmo termo, u(a)·v(a + h):

> u(a+h)v(a+h) − u(a)v(a) = [u(a+h) − u(a)]·v(a+h) + u(a)·[v(a+h) − v(a)]

Divida por h. O primeiro pedaço vai a u'v, e aqui se usa que v é **contínua**, pelo degrau 2. O segundo vai a uv'.

## 4. No topo, a derivada é zero
Seja a um topo, dentro do trecho, com derivada. À direita, a função não sobe: as inclinações são ≤ 0. À esquerda, são ≥ 0. A derivada é o limite dos dois lados. Só pode ser **0**. Num fundo é igual, com os sinais trocados.

## 5. Rolle: saiu e voltou à mesma altura
f é contínua em [a, b], tem derivada dentro, e f(a) = f(b). Então há um ponto, dentro, com derivada zero.

**Prova.** Uma função contínua num trecho fechado tem um maior e um menor valor. Aqui se usa um teorema que não provamos, o de Weierstrass. Se um deles está **dentro**, é o degrau 4. Se os dois estão nas pontas, que são iguais, a função é constante, e qualquer ponto serve.

## 6. O valor médio
f é contínua em [a, b] e tem derivada dentro. Então, em algum ponto, a derivada é igual à inclinação média.

**Prova.** Tire de f a reta que liga as pontas. O que sobra vale 0 nas duas. Continua contínua e com derivada dentro, porque a reta também é. Use Rolle: em algum ponto, a derivada do que sobra é zero, e a de f é a da reta.

## 7. O que se queria
**Derivada zero num intervalo inteiro, função constante nele.** Pegue dois pontos quaisquer do intervalo. Pelo degrau 6, a inclinação média entre eles é a derivada em algum lugar do meio: 0. Logo, os dois valores são iguais.

**Derivada positiva num intervalo, função crescente nele.** A mesma frase, com "positiva" no lugar de "0".

**"Num intervalo" não é enfeite.** A função que vale 0 para x negativo e 1 para x positivo tem derivada zero em todo o domínio, e não é constante. Há um buraco em 0, e o valor médio não o atravessa.

E, se duas funções têm a mesma derivada num intervalo, elas diferem por uma constante. É o "+ C" das integrais, assunto de [Cálculo II](/disciplinas/calculo-2/o-atalho).

## As condições não são enfeite
O módulo de x, de −1 a 1, volta à mesma altura e não tem derivada zero em lugar nenhum. Falta a derivada em 0. Tire uma condição e procure o estrago: é a melhor forma de entender um teorema.

A [demonstração](/laboratorio/por-que-vale) desce a escada das provas, acha o ponto de Rolle e o do valor médio, e tira uma condição para ver o estrago.

## Passo a passo: ler uma prova
1. O que se supõe? O que se quer?
2. Que resultado anterior ela usa?
3. Ache a linha em que cada condição entra.
4. Tire uma condição e procure um contraexemplo.
5. Refaça com um exemplo concreto.
6. Conte a alguém, sem olhar.

## Para fazer hoje
Escolha uma regra que você usa sem saber por quê. Procure a condição que ela exige.
