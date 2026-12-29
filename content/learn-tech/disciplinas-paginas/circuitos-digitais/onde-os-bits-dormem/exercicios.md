# Onde os bits dormem: exercícios resolvidos

Aqui, K é 2¹⁰ (1.024) e M é 2²⁰ (1.048.576).

## Contar bits e chips

### 1. Um milhão por oito
**Enunciado.** Quantos bits há num chip de 1 M × 8?

**Resolução.** São 2²⁰ lugares com 8 bits: `2**20 * 8` dá 8.388.608.

### 2. Os fios do endereço
**Enunciado.** E quantos fios de endereço tem esse chip de 1 M × 8?

**Resolução.** São **20** fios, porque 2²⁰ dá um milhão de lugares.

### 3. Chips menores
**Enunciado.** Uma memória de 32 K × 8 é feita com chips de 8 K × 4. Quantos chips?

**Resolução.** Dois por grupo, quatro grupos: **8**. Dois fios a mais escolhem o grupo.

## Esquecer e regravar

### 4. Passou do prazo
**Enunciado.** A DRAM ficou 100 milésimos sem reavivar, com prazo de 64. O que se lê?

**Resolução.** Não se sabe: algumas células aguentam mais, outras não. Na nossa de brinquedo, tudo vira zero.

### 5. Por cima, sem apagar
**Enunciado.** A página tem `10101010`. Dá para gravar `10001000` sem apagar?

**Resolução.** Dá: só há trocas de 1 para 0. O contrário exige apagar.

### 6. Uma limpeza por minuto
**Enunciado.** Um bloco aguenta 10.000 limpezas, e o programa o limpa uma vez por minuto. Quanto dura?

**Resolução.** `10000/60/24` dá 6,9 dias. Espalhado por 1.000 blocos, quase 19 anos.

## Escolher

### 7. A memória do lado do processador
**Enunciado.** A cache é a memória pequena ao lado do processador. Por que ela não é feita de DRAM?

**Resolução.** A SRAM responde mais depressa e não precisa ser reavivada. Como a cache é pequena, o espaço a mais cabe no preço.

### 8. Uma tabela de quadrados
**Enunciado.** Uma ROM de 256 lugares por 8 bits calcula o quadrado de um número de 4 bits. Ela é grande demais?

**Resolução.** É. Quatro bits de entrada pedem só 16 lugares. O maior quadrado, 225, cabe em 8 bits. Com 256 lugares, daria para multiplicar **dois** números de 4 bits.
