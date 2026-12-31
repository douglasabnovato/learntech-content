# Girar e medir: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O vaso que é só uma curva
O three.js, biblioteca que desenha em 3D no navegador, tem a `LatheGeometry`, ou "geometria de torno". Você dá uma lista de pontos, que é o perfil, e ela gira esse perfil em volta do eixo y. O manual cita os vasos como exemplo.

Por padrão, a volta é feita em 12 pedaços: de perto, o vaso é um prisma. Mais pedaços, mais redondo, e mais peso na tela. É a escolha das fatias deste capítulo. O manual pede ainda que o x de cada ponto seja maior que zero: ele é o raio.

**Fonte:** manual do three.js, [LatheGeometry](https://threejs.org/docs/pages/LatheGeometry.html), em inglês. A comparação com as fatias é nossa.

## 2. Um quarto da régua, menos de um quarto do tanque
**Exemplo nosso.** Um tanque é um cilindro deitado. A régua marcou um quarto da altura, e o gerente anotou "25% cheio".

Cada fatia deitada é um retângulo, estreito no fundo e largo no meio. Somando as fatias até um quarto da altura, dá 19,6% do volume. No meio do tanque, as duas contas concordam. Perto do fundo, a régua engana, e é ali que se decide a hora de comprar.

## 3. O cone fatiado pela impressora
**Exemplo nosso.** Uma impressora 3D faz um cone maciço de 20 milímetros de raio e 30 de altura, em 150 camadas de 0,2. Cada camada é um disco reto, com o raio da sua base.

A fórmula dá 12,57 centímetros cúbicos. Somando os discos, 12,69: 1% a mais, porque cada disco sobra um pouco para fora do cone. Com camadas mais finas, a sobra diminui, e a impressão demora mais.
