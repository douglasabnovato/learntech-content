# Saltar até a raiz: exercícios resolvidos

Em Newton, escreva f e f' antes de pôr os números.

## Newton à mão

### 1. A raiz de dois
**Enunciado.** Ache a raiz quadrada de 2 por Newton, em três passos, partindo de 1.

**Resolução.** Use x novo = (x + 2/x) ÷ 2: 1,5; 1,41667; **1,41422**.

### 2. A tangente é a própria reta
**Enunciado.** Use Newton em 2x − 6, de qualquer ponto de partida. Quantos passos leva?

**Resolução.** Um passo: **3**. A tangente é a própria reta.

## Ponto fixo

### 3. Pôr tudo de um lado
**Enunciado.** Escreva a equação x = cos(x) na forma f(x) = 0.

**Resolução.** Passe tudo para um lado: **x − cos(x) = 0**. Então f(x) é x − cos(x).

### 4. O cosseno converge?
**Enunciado.** A iteração x = cos(x) converge? A raiz é perto de 0,739.

**Resolução.** |g'| = sen(0,739) = **0,674**: converge, devagar.

### 5. Dois sobre x
**Enunciado.** Use a iteração x = 2/x, partindo de 1, para achar a raiz de 2. Funciona?

**Resolução.** 1, 2, 1, 2…: **não converge**. |g'| vale 1.

## Sem raiz, um passo e a rapidez

### 6. Não há onde parar
**Enunciado.** O que acontece quando se usa Newton em x² + 1, com números reais?

**Resolução.** Não há raiz real: pula sem chegar, ou cai em 0, onde a derivada é zero. O limite de passos e o teste da derivada salvam.

### 7. Um passo só
**Enunciado.** Faça um passo de Newton em x² − 5, partindo de x = 2.

**Resolução.** f vale −1, e f' vale 4: 2 + 1/4 = **2,25**.

### 8. Casas que dobram
**Enunciado.** O erro é 0,01, e a ordem é 2, com constante perto de 1. Qual é o erro depois de dois passos?

**Resolução.** Cada erro é o quadrado do anterior: 0,0001 no primeiro, e **0,00000001** no segundo.
