# Girar e medir: exercícios resolvidos

Antes de cada conta, desenhe a região, o eixo e uma fatia só.

## Área e comprimento

### 1. Entre duas curvas
**Enunciado.** Ache duas áreas, de 0 a 1: a que fica entre x e x⁵, e a que fica entre x² e x⁵.

**Resolução.** A integral de `x − x⁵` de 0 a 1 é `1/3`. A integral de `x² − x⁵` de 0 a 1 é `1/6`.

### 2. O comprimento da parábola
**Enunciado.** Qual é o comprimento da parábola x²/4, de x = 0 a x = 4?

**Resolução.** A inclinação é x/2. A integral de `raiz(1 + x²/4)` de 0 a 4 é `2raiz(5) + ln(2 + raiz(5))`: **5,92**. A reta entre as pontas mede 5,66.

## Discos

### 3. Um cone
**Enunciado.** Ache o volume de um cone de raio 2 e altura 6, girando uma reta.

**Resolução.** Gire a reta x/3. A integral de `π · (x/3)²` de 0 a 6 é `8π`: **25,1**.

### 4. A raiz girada
**Enunciado.** A curva raiz(3x), de 0 a 2, gira em volta do eixo x. Qual é o volume?

**Resolução.** O raio de cada disco é raiz(3x), e o quadrado dele é 3x. A integral de `π · 3x` de 0 a 2 é `6π`.

## Dois caminhos, superfície e tigela

### 5. Cascas ou arruelas
**Enunciado.** A região sob x², de 0 a 1, gira em volta do eixo y. Ache o volume por cascas e por arruelas.

**Resolução.** Cascas: a integral de `2π · x · x²` de 0 a 1 é `π/2`. Arruelas: o raio de fora é 1, e o de dentro, a raiz de y. A integral de `π · (1 − y)` de 0 a 1 é `π/2`. Bateu.

### 6. A pele do cone
**Enunciado.** Qual é a área da superfície de um cone de raio 1 e altura 1, sem a tampa?

**Resolução.** Gire a reta x: raio x, inclinação 1. A integral de `2π · x · raiz(2)` de 0 a 1 é `raiz(2) · π`: **4,44**.

### 7. A tigela
**Enunciado.** A curva x² gira em volta do eixo y, até a altura 4, e forma uma tigela. Quanto cabe nela?

**Resolução.** Discos deitados, de raio² = y. A integral de `π · y` de 0 a 4 é `8π`. O cilindro que a contém tem 16π: ela é a **metade**.

### 8. A arruela
**Enunciado.** A região entre a reta 1 + x/2 e a reta x, de 0 a 2, gira em volta do eixo x. Qual é o volume?

**Resolução.** Cada fatia é uma arruela, de raio 1 + x/2 por fora e x por dentro. A integral de `π · ((1 + x/2)² − x²)` de 0 a 2 é `2π`.
