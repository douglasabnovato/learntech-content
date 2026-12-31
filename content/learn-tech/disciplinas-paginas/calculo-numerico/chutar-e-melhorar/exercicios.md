# Chutar e melhorar: exercícios resolvidos

Comece sempre de zeros, a não ser quando o enunciado diz outra coisa.

## Um sistema, dois métodos

### 1. Um passo de Jacobi
**Enunciado.** Dê um passo de Jacobi em 5x + y = 6 e x + 4y = 5, partindo de zeros.

**Resolução.** Com os zeros: x é 6 ÷ 5, e y é 5 ÷ 4. Dá **(1,2; 1,25)**.

### 2. Um passo de Seidel
**Enunciado.** Dê um passo de Seidel no sistema do exercício 1, partindo de zeros.

**Resolução.** O x é 1,2, e já entra na segunda linha: y = (5 − 1,2)/4 = **0,95**.

## Critérios

### 3. O critério das linhas
**Enunciado.** Aplique o critério das linhas ao sistema do exercício 1. O método converge?

**Resolução.** 1/5 e 1/4: o maior é **0,25**. Converge.

### 4. Os números de Sassenfeld
**Enunciado.** Calcule os dois números de Sassenfeld do sistema do exercício 1.

**Resolução.** O primeiro é 1/5, ou 0,2. O segundo é 0,2 × 1/4 = **0,05**.

### 5. Trocar para passar
**Enunciado.** A matriz `[1 2; 3 1]` passa no critério das linhas? E com as linhas trocadas?

**Resolução.** Não: 2 e 3. Trocando as linhas: 1/3 e **1/2**. Passa.

## O que o critério não diz

### 6. O critério falhou
**Enunciado.** O critério das linhas falhou. Dá para dizer que o método diverge?

**Resolução.** **Não se sabe.** O critério é uma garantia, e não uma exigência.

### 7. Já é triangular
**Enunciado.** A matriz é triangular inferior. Quantos passos o método de Seidel leva?

**Resolução.** **Um** só: cada linha usa letras já achadas. É a substituição direta.

### 8. Um erro no caminho
**Enunciado.** Um erro de conta no meio do caminho estraga o resultado de um método iterativo?

**Resolução.** Não: vira um chute novo. Se converge, **se corrige sozinho**.
