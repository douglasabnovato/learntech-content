# Trocar a função por um polinômio: exercícios resolvidos

Os ângulos são em radianos, a não ser quando o enunciado diz graus.

## Horner

### 1. De dentro para fora
**Enunciado.** Escreva 4x³ + x − 7 pelo método de Horner. Cuidado com o termo que falta.

**Resolução.** O termo em x² falta, e entra com zero: **((4x + 0)x + 1)x − 7**.

### 2. O valor em 2
**Enunciado.** Use a escrita do exercício 1 e calcule o polinômio em x = 2.

**Resolução.** De dentro para fora: 4·2 + 0 = 8; 8·2 + 1 = 17; 17·2 − 7 = **27**.

### 3. Quantas multiplicações?
**Enunciado.** Quantas multiplicações pede um polinômio de grau n, pelo método de Horner?

**Resolução.** Uma multiplicação para cada grau: são **n**, e n somas.

## Trazer para perto

### 4. Sem subtrair
**Enunciado.** Como calcular exp(−20) pela soma de Taylor, sem subtrair nada?

**Resolução.** Some exp(20), em que tudo é positivo, e inverta: **1 ÷ exp(20)**.

### 5. O logaritmo de 1,2
**Enunciado.** Aproxime ln(1,2) por x − x²/2 + x³/3, com x = 0,2. Qual é o erro, no máximo?

**Resolução.** Sinais alternados e termos que caem: menos que o seguinte, 0,2⁴/4 = **0,0004**.

### 6. Uma volta e mais um pouco
**Enunciado.** Que conta fazer para achar o seno de 400 graus com um polinômio curto?

**Resolução.** Tire 360: seno de 40, que é o **cosseno de 50**. Use o de 40, perto de 0.

## Derivada por diferença

### 7. A forma simples
**Enunciado.** Use a forma simples, com h = 0,1, para a derivada de x² no ponto 3.

**Resolução.** (9,61 − 9)/0,1 = **6,1**. Erro 0,1.

### 8. A forma central
**Enunciado.** Faça a mesma derivada pela forma central. Quanto dá, e por quê?

**Resolução.** (9,61 − 8,41)/0,2 = **6**: exata para polinômios até grau 2.
