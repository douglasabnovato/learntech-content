# As regras do jogo: exercícios resolvidos

Confira cada resposta num ponto, pela aproximação do passo 5.

## Um encaixe só

### 1. Um polinômio
**Enunciado.** Qual é a derivada de `4x³ − 5x + 7`? Derive um termo de cada vez.

**Resolução.** O 7 não muda, e some: `4x³ − 5x + 7` tem derivada `12x² − 5`.

### 2. Produto com logaritmo
**Enunciado.** Qual é a derivada de `x² · ln(x)`? A última conta é um produto.

**Resolução.** São 2x vezes ln(x), mais x² vezes 1/x. `x² · ln(x)` tem derivada `2x · ln(x) + x`.

### 3. Seno de oito x
**Enunciado.** Qual é a derivada de `sen(8x)`? A última conta é o seno.

**Resolução.** A de fora é o cosseno, e a de dentro, 8. `sen(8x)` tem derivada `8cos(8x)`.

## Cadeia e quociente

### 4. A curva do sino
**Enunciado.** Qual é a derivada de `exp(−x²)`, a curva do sino sem as constantes?

**Resolução.** A exponencial se repete, e a de dentro é −2x. `exp(−x²)` tem derivada `−2x · exp(−x²)`.

### 5. Uma divisão
**Enunciado.** Qual é a derivada de `x/(x + 1)`? A última conta é uma divisão.

**Resolução.** Em cima fica 1·(x + 1) − x·1, que é 1. `x/(x + 1)` tem derivada `1/(x + 1)²`.

### 6. Raiz por fora
**Enunciado.** Qual é a derivada de `raiz(x² + 9)`? A última conta é a raiz.

**Resolução.** É 1 ÷ (2 vezes a raiz), vezes 2x. `raiz(x² + 9)` tem derivada `x/raiz(x² + 9)`.

## Achar o erro e ir além

### 7. A de dentro sumiu
**Enunciado.** "A derivada de `sen(x⁴)` é `cos(x⁴)`." Ache o erro e escreva a derivada certa.

**Resolução.** Faltou a de dentro. `sen(x⁴)` tem derivada `4x³ · cos(x⁴)`.

### 8. Duas vezes
**Enunciado.** Qual é a segunda derivada do seno de x, ou seja, a derivada da derivada?

**Resolução.** Derive duas vezes: seno, cosseno, menos seno. É **−sen(x)**.
