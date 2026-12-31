# A velocidade de agora

Você fez 120 km em 2 horas: média de 60. O radar não quer saber da média. Ele quer a velocidade **naquele** instante. Só que num instante o carro não anda nada, e nada dividido por nada é… um limite.

**Antes de começar:** limite, do [capítulo 2](/disciplinas/calculo-1/perto-nao-e-igual).

## A ideia central: a inclinação que sobra
Pegue dois pontos da curva e calcule a inclinação entre eles: quanto mudou a saída, dividido por quanto mudou a entrada. Aproxime os dois pontos. O valor para onde a inclinação vai é a **derivada**.

> f'(a) = limite de (f(a + h) − f(a)) ÷ h, com h indo a zero

É uma velocidade, uma inclinação e uma taxa. O número é o mesmo, e a **unidade** conta a história: saída por entrada.

## Exemplo completo: o download
Um download começa devagar e acelera: em t segundos, já chegaram `3t²` megabytes. Que velocidade ele tem no segundo 4?

| Intervalo depois do 4 | Velocidade média |
|---|---|
| 1 s | 27 MB/s |
| 0,1 s | 24,3 MB/s |
| 0,01 s | 24,03 MB/s |

Aponta para 24. A álgebra confirma:

> (3(4 + h)² − 48) ÷ h = (24h + 3h²) ÷ h = 24 + 3h

Com h indo a zero, **24 MB/s**. Repare que se dividiu por h **antes** de ele sumir.

Fazendo a mesma conta num instante qualquer, dá 6t. Agora a derivada é uma função inteira: a velocidade em cada momento. A derivada **dela** é 6: a aceleração, quanto a velocidade ganha por segundo.

## A reta que encosta
A **tangente** é a reta que passa pelo ponto com a inclinação da curva ali. Para `x²` em 3, a inclinação é 6, e a reta é `6x − 9`. Bem perto do 3, a curva e a reta quase não se distinguem. É a ideia do [capítulo 8](/disciplinas/calculo-1/a-reta-que-faz-conta-de-cabeca).

## Onde não há derivada
- **No bico:** |x| em 0. Pela esquerda, −1. Pela direita, 1.
- **No salto:** sem continuidade, não há derivada.
- **Na subida em pé:** a raiz cúbica de x, em 0. A inclinação cresce sem parar.

Ter derivada **obriga** a ser contínua. O contrário não vale: o bico é contínuo.

## A multa sem radar
Dois postos ficam a 240 km. Você passou pelo primeiro às 10h e pelo segundo às 12h. A velocidade máxima é 110. Ninguém viu você correndo, mas a média foi 120. Em **algum** instante a velocidade foi exatamente 120. É o **teorema do valor médio**. Ele pede que a posição seja contínua das 10h às 12h e tenha velocidade definida em cada instante entre as duas horas. Então, em algum instante, a velocidade é igual à média. A prova está no [capítulo 11](/disciplinas/calculo-1/por-que-vale).

A [demonstração](/laboratorio/a-velocidade-de-agora) aproxima os dois pontos no download, olha os dois lados do bico, acha a velocidade média numa viagem e compara a derivada com o que a pessoa seguinte traz a um grupo.

## Passo a passo: derivada pela definição
1. Escreva f(a + h), abrindo os parênteses.
2. Tire f(a). O que não tem h some.
3. Ponha h em evidência e divida.
4. Só agora faça h ir a zero.
5. Escreva a unidade.
6. Confira com h = 0,01.

## Para fazer hoje
Anote o medidor de água ou de luz em duas horas diferentes. Qual foi a taxa? E a unidade?
