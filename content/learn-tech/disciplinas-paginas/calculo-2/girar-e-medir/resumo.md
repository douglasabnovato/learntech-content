# Girar e medir

Quanto cabe numa tigela? Ela não é cilindro, nem esfera, nem cone. Mas é uma curva que girou. Corte-a em rodelas finas, como um pepino, e cada rodela é quase um cilindro. O resto é somar.

**Antes de começar:** fatias, do [capítulo 1](/disciplinas/calculo-2/somar-fatias).

## A ideia central: escolha a fatia, e a integral se escreve
Não decore fórmula de volume. Pergunte: que forma tem **uma** fatia fina? Qual é a medida dela? De onde até onde ela anda?

## Entre duas curvas
A altura da fatia é **a de cima menos a de baixo**. Entre 2x + 3 e x², elas se cruzam em −1 e em 3. A integral de `2x + 3 − x²` de −1 a 3 é `32/3`.

Se as curvas trocam de lugar no meio, quebre ali.

## Discos: a fatia corta o eixo
Gire em volta do eixo x. Cada fatia é um disco, de raio igual à altura da curva: π·raio² vezes a espessura.

**Exemplo completo: a esfera.** Uma esfera de raio 3 é o semicírculo `raiz(9 − x²)` girado. Os quadrados matam a raiz: a integral de `π · (9 − x²)` de −3 a 3 é `36π`. É a fórmula da escola, 4πr³/3, que agora não precisa ser decorada.

**Com furo,** a rodela é uma arruela: disco de fora menos disco de dentro. É R² − r², e **não** (R − r)².

## Cascas: a fatia corre ao lado do eixo
Gire a região sob `x − x³`, de 0 a 1, em volta do eixo **y**. Com discos, seria preciso virar a função do avesso. Mais fácil: cada fatia em pé, ao girar, vira um tubo fino. Desenrole-o: um retângulo de comprimento 2πx, com a altura da curva.

> a integral de `2π · x · (x − x³)` de 0 a 1 é `4π/15`

| \ | Discos | Cascas |
|---|---|---|
| fatia em relação ao eixo | corta de través | corre ao lado |
| medida | π·raio² | 2π·raio·altura |
| boa quando | o raio sai fácil | a altura sai fácil |

As duas dão o mesmo. Se houver tempo, faça as duas: é a melhor conferência.

## O comprimento de uma curva
A mesma ideia mede uma estrada. Uma fatia fina da curva é quase uma reta. Por Pitágoras, ela mede raiz(1 + inclinação²) vezes a largura. Some.

Para a curva de altura (2/3)·x elevado a 3/2, a inclinação é a raiz de x. A integral de `raiz(1 + x)` de 0 a 3 é `14/3`: 4,67 de estrada, para 3 de chão.

**E a superfície de um sólido girado?** Cada pedacinho da curva, ao girar, faz uma fita de comprimento 2π·raio. A área é 2π vezes a integral de raio·raiz(1 + inclinação²). Na esfera de raio 3, esse produto é sempre 3: 2π × 3 × 6 = **36π**, a 4πr² da escola.

A [demonstração](/laboratorio/girar-e-medir) fatia uma esfera em discos, mede uma arruela do jeito certo e do errado, desenrola um tubo e estica uma estrada curva.

## Passo a passo: um volume
1. Desenhe a região, com o eixo.
2. Desenhe **uma** fatia e gire-a com a mão.
3. É disco, arruela ou tubo?
4. Escreva o raio e a altura, a partir do **eixo de giro**.
5. Ponha as pontas.
6. Compare com uma forma conhecida que contém a sua.

## Para fazer hoje
Meça uma tigela em três alturas. Estime o volume com três rodelas e confira com água.
