# Contar e deslocar: exercícios resolvidos

"Em fila" é o contador em que cada bit espera o anterior.

## Quantos bits

### 1. Até noventa e nove
**Enunciado.** Quantos flip-flops para contar de 0 a 99?

**Resolução.** 2⁶ = 64 não chega, 2⁷ = 128 sim: **7**.

### 2. Sessenta por segundo
**Enunciado.** A tomada dá 60 pulsos por segundo, e se quer 1. Contar até quanto, e com quantos bits?

**Resolução.** De 0 a **59**, com **6** bits.

## O que se vê no meio

### 3. Quinze vira zero
**Enunciado.** Um contador em fila, de 4 bits, vai de 15 para 0. O que se vê no caminho?

**Resolução.** Aparecem `15 14 12 8 0`, porque cada bit espera o anterior.

### 4. De cinco para seis
**Enunciado.** No mesmo contador em fila, o que se vê de 5 para 6?

**Resolução.** `5 4 6`. Mudam só dois bits.

### 5. Quando o terceiro vira
**Enunciado.** Num contador em que todos viram juntos, o bit 3 vira quando?

**Resolução.** Quando os bits 0, 1 e 2 estão em 1: de 7 para 8 e de 15 para 0.

## Fio, luz e sequência

### 6. Que letra veio?
**Enunciado.** O fio serial mostrou a sequência `0010000101`. Que letra veio nela?

**Resolução.** Tire o 0 do começo e o 1 do fim: `01000010`. O primeiro é o menor: 2 + 64 = 66, a letra **B**.

### 7. Uma luz lenta
**Enunciado.** Um relógio de 50 milhões de pulsos deve piscar uma luz: um segundo acesa, um apagada. Contar quantos pulsos por troca?

**Resolução.** **50 milhões**, que pedem **26** bits.

### 8. Um ciclo curto
**Enunciado.** Na sequência embaralhada, entrando o "ou exclusivo" do bit 3 e do bit 1, o ciclo tem 6 números. O que se aprende?

**Resolução.** Que a escolha dos bits importa. Só algumas dão o ciclo cheio, de 15.
