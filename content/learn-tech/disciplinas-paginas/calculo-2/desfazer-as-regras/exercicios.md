# Desfazer as regras: exercícios resolvidos

Os ângulos são sempre em radianos. Confira cada primitiva derivando.

## Substituição

### 1. Potência de uma reta
**Enunciado.** Ache uma primitiva de `(2x + 1)⁴`, sem abrir a potência.

**Resolução.** Com u = 2x + 1, sobra uma metade para fora: `(2x + 1)⁴` tem primitiva `(2x + 1)⁵/10`.

### 2. Seno de três x
**Enunciado.** Ache uma primitiva de `sen(3x)`. Não esqueça a derivada do que está dentro.

**Resolução.** A derivada de dentro é 3, e é preciso dividir por ela: `sen(3x)` tem primitiva `−cos(3x)/3`.

### 3. Quase a derivada do de baixo
**Enunciado.** Ache uma primitiva de `x³/(x⁴ + 7)`. O de cima é quase a derivada do de baixo.

**Resolução.** Com u = x⁴ + 7, a derivada é 4x³, e falta só um 4: `x³/(x⁴ + 7)` tem primitiva `ln(x⁴ + 7)/4`.

## Por partes

### 4. Com cosseno
**Enunciado.** Ache uma primitiva de `(x + 2) · cos(x)`, usando a integração por partes.

**Resolução.** Com u = x + 2 e v' = cos(x), sobra a integral do seno: `(x + 2) · cos(x)` tem primitiva `(x + 2) · sen(x) + cos(x)`.

### 5. O logaritmo, com um atalho
**Enunciado.** Ache uma primitiva de `ln(x + 4)`. É um produto por 1, e o v pode ser x + 4.

**Resolução.** Com u = ln(x + 4), v' = 1 e v = x + 4, que também tem derivada 1, sobra a integral de 1: `ln(x + 4)` tem primitiva `(x + 4) · ln(x + 4) − x`.

### 6. Duas vezes por partes
**Enunciado.** Ache uma primitiva de `(x² + 3x) · exp(x)`, usando a integração por partes duas vezes.

**Resolução.** Cada vez baixa um grau do polinômio: `(x² + 3x) · exp(x)` tem primitiva `(x² + x − 1) · exp(x)`.

## Duas respostas e as pontas

### 7. Quem errou?
**Enunciado.** Para `1/(4x)`, com x positivo, uma pessoa achou ln(x)/4, e outra achou ln(4x)/4. Quem errou?

**Resolução.** Ninguém. `1/(4x)` tem primitiva `ln(4x)/4`, e a outra também serve: elas diferem por **ln(4)/4**, que é uma constante.

### 8. Com as pontas
**Enunciado.** Calcule a integral de `2x · exp(x²)`, de 0 a 1, com a troca u = x².

**Resolução.** As pontas são 0 e 1, por acaso as mesmas. A integral de `2x · exp(x²)` de 0 a 1 é `exp(1) − 1`.
