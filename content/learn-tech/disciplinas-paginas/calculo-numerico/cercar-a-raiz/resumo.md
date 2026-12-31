# Cercar a raiz

Em x³ − x − 2 = 0, não há fórmula de cabeça. Mas em 1 a conta dá −2, e em 2 dá 4. Em algum lugar no meio, passou por zero. Corte o trecho ao meio, e a pergunta continua a mesma, com metade do tamanho. Dez cortes, e o trecho encolhe mil vezes.

**Antes de começar:** o teorema do valor intermediário, em [Cálculo I](/disciplinas/calculo-1/sem-tirar-o-lapis).

## A ideia central: primeiro isolar, depois refinar
**Raiz** ou **zero** de f é onde f(x) = 0. O trabalho tem duas fases.

**1. Isolar:** achar um trecho [a, b] com **uma** raiz só. f contínua e sinais opostos nas pontas garantem **pelo menos uma**. Se a derivada não muda de sinal nem se anula no trecho, é uma só: com duas, o [teorema de Rolle](/disciplinas/calculo-1/por-que-vale) daria um ponto de derivada zero entre elas. Uma tabela ajuda:

| x | −1 | 0 | 1 | 2 |
|---|---|---|---|---|
| x³ − x − 2 | −2 | −2 | −2 | 4 |

Há raiz entre 1 e 2. A derivada, 3x² − 1, é positiva ali: uma só.

**2. Refinar:** um método que se aproxima, passo a passo, até um critério mandar parar.

## Exemplo completo: bisseção
Corte no meio. Fique com a metade em que o sinal troca.

| Passo | a | b | meio | f(meio) |
|---|---|---|---|---|
| 1 | 1 | 2 | 1,5 | −0,1250 |
| 2 | 1,5 | 2 | 1,75 | 1,6094 |
| 3 | 1,5 | 1,75 | 1,625 | 0,6660 |
| 4 | 1,5 | 1,625 | 1,5625 | 0,2522 |
| 5 | 1,5 | 1,5625 | 1,53125 | 0,0591 |

A raiz é 1,52138, com cinco casas.

**Quantos passos?** Depois de n cortes, o trecho mede (b − a)/2ⁿ. Para ficar menor que 0,001, com trecho 1: 2ⁿ > 1.000, **10 cortes**. Sabe-se antes de começar, e não depende de f. É lenta e, se f é contínua e troca de sinal, nunca falha.

## Falsa posição
O meio ignora que −2 está mais perto de zero que 4. A **falsa posição** liga os dois pontos por uma reta e corta onde ela cruza o zero:

> x = (a·f(b) − b·f(a)) ÷ (f(b) − f(a))

No mesmo caso: **1,33333; 1,46269; 1,50402; 1,51633; 1,51992**. No quinto passo, erra perto de 0,0015. A bisseção, no quinto, erra perto de 0,0099.

**O defeito:** aqui, o 2 nunca sai do lugar. Uma ponta fica **presa**, e o trecho não encolhe até zero. Se a curva é muito dobrada, isso a deixa mais lenta que a bisseção. Há versões que soltam a ponta presa.

## Quando parar?
- **o trecho é pequeno:** |b − a| < ε. Bom para a bisseção, inútil na falsa posição;
- **a função é pequena:** |f(x)| < ε. Engana: uma curva quase deitada é pequena longe da raiz;
- **mudou pouco:** |x novo − x velho| < ε. Engana quando o método anda devagar;
- **limite de passos:** sempre. Senão, um dia o programa não volta.

Use dois juntos, e mais o limite.

A [demonstração](/laboratorio/cercar-a-raiz) corta um trecho ao meio, compara com a falsa posição, mostra uma função minúscula longe da raiz e uma raiz sem troca de sinal.

## Passo a passo: cercar
1. Faça a tabela, ou o gráfico.
2. Ache a troca de sinal.
3. Confira que f é **contínua** ali. 1/x troca de sinal em 0, e não tem raiz.
4. Veja o sinal da derivada: uma só?
5. Escolha a tolerância e o limite.
6. Ao fim, ponha a resposta na função.

## Para fazer hoje
Peça a alguém que pense num número de 1 a 1.000. Ache-o com dez perguntas de "maior ou menor".
