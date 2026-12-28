# Matrizes: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Os efeitos de uma foto
Uma imagem em tons de cinza é uma matriz de números. Muitos efeitos vêm de uma ideia só: combinar cada ponto com os vizinhos.

A web tem uma peça pronta para isso, o `feConvolveMatrix`, do SVG. Uma matriz pequena diz quanto vale cada vizinho. Mudando os números dela, saem o desfoque, a nitidez, o contorno e o relevo.

O programa `desfocar.c` é o caso mais simples: todos os vizinhos valem o mesmo.

**Fonte:** [MDN, feConvolveMatrix](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feConvolveMatrix)

## 2. A altura do planeta
Em fevereiro de 2000, um ônibus espacial mediu com radar a altura de boa parte da Terra. O resultado é uma grade: cada casa tem a altura de um quadrado de uns 30 metros de lado.

Com a grade, perguntas sobre o terreno viram laços:
- o ponto mais alto é o programa `relevo.c`;
- comparar uma casa com as vizinhas diz para onde a água desce;
- o lugar da casa na grade diz onde ela fica no mapa.

Os três exemplos são nossos.

**Fonte:** [USGS, SRTM 1 Arc-Second Global](https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm-1)

## 3. O Jogo da Vida
O matemático John Conway criou, em 1970, um jogo sem jogador. Num tabuleiro, cada casa está viva ou morta e olha os 8 vizinhos:
- uma viva continua viva com 2 ou 3 vizinhas vivas;
- uma morta nasce com exatamente 3;
- nos outros casos, fica morta.

Com regras tão curtas, aparecem desenhos que piscam e desenhos que andam. O programa `vida.c` faz uma geração. A barra de três casas é um dos que piscam: em pé, deitada, em pé.

O jogo original não tem bordas. O nosso tem, para caber numa matriz.

**Fonte:** [Wikipedia, Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life)
