# A conta do relógio: exercícios resolvidos

Nas contas em destaque, `*` é vezes e `^` é elevado a. "Módulo m" quer dizer: só importa o resto por m.

## Restos de contas grandes

### 1. Vezes, por nove
**Enunciado.** Ache o resto de 1234 × 5678 por 9, sem multiplicar.

**Resolução.** 1234 ≡ 1 e 5678 ≡ 8: `1234 * 5678 ≡ 8 (mod 9)`.

### 2. Dois elevado a cem
**Enunciado.** Ache o resto de 2¹⁰⁰ por 7, sem calcular a potência.

**Resolução.** `2^3 ≡ 1 (mod 7)`, e 100 = 33 × 3 + 1: `2^100 ≡ 2 (mod 7)`.

### 3. Os dois últimos
**Enunciado.** Quais são os dois últimos algarismos de 7²²²? Use o módulo 100.

**Resolução.** `7^4 ≡ 1 (mod 100)`, e 222 deixa 2: `7^222 ≡ 49 (mod 100)`.

## Classes

### 4. Um de cada classe
**Enunciado.** O conjunto {5, 12, 7, 16, 9} é um sistema completo módulo 5?

**Resolução.** Restos 0, 2, 2, 1, 4: **não**. Falta o 3.

### 5. Cinco contas para todos
**Enunciado.** Mostre que n⁵ − n é múltiplo de 5, para todo n.

**Resolução.** Teste 0, 1, 2, −2 e −1: em todos, dá 0. Cinco contas provam **todos** os n.

### 6. O quadrado impossível
**Enunciado.** A congruência x² ≡ 3 (mod 4) tem alguma solução inteira?

**Resolução.** Não: os quadrados são 0 ou 1. Então 4k + 3 nunca é quadrado.

## Inverter e cortar

### 7. O inverso de três
**Enunciado.** Qual é o inverso de 3 em Z₇, e como conferir?

**Resolução.** É o **5**, porque `3 * 5 ≡ 1 (mod 7)`.

### 8. Cortar com cuidado
**Enunciado.** De 6a ≡ 6b (mod 15), o que se pode concluir?

**Resolução.** O mdc de 6 e 15 é 3, então **a ≡ b (mod 5)**, e não módulo 15.
