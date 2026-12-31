# O atalho: exercícios resolvidos

Os ângulos são sempre em radianos. Confira cada primitiva derivando.

## Um polinômio

### 1. Achar a primitiva
**Enunciado.** Ache uma primitiva de `6x² − 4x + 1` e confira derivando.

**Resolução.** Pela tabela, termo a termo: `6x² − 4x + 1` tem primitiva `2x³ − 2x² + x`.

### 2. De zero a dois
**Enunciado.** Use a primitiva do exercício 1 e calcule a integral de 0 a 2.

**Resolução.** Em 2, ela vale 16 − 8 + 2. Em 0, vale 0. A integral de `6x² − 4x + 1` de 0 a 2 é `10`.

## As da tabela

### 3. Um arco do cosseno
**Enunciado.** Quanto é a integral de `cos(x)`, de 0 a `π/2`?

**Resolução.** Uma primitiva é `sen(x)`, que vai de 0 a 1. A integral de `cos(x)` de 0 a `π/2` é `1`.

### 4. A exponencial
**Enunciado.** Quanto é a integral de `exp(x)`, de 0 a 1? Dê também o valor com três casas.

**Resolução.** A exponencial é primitiva dela mesma. A integral de `exp(x)` de 0 a 1 é `exp(1) − 1`: perto de **1,718**.

### 5. O logaritmo como área
**Enunciado.** Quanto é a integral de `1/x`, de 1 até o número e?

**Resolução.** Uma primitiva é `ln(x)`, que vai de 0 a 1. A integral de `1/x` de 1 a `exp(1)` é `1`.

## Movimento e acúmulo

### 6. A pedra em três segundos
**Enunciado.** Uma pedra solta tem velocidade 10x, em metros por segundo, com x em segundos. Quanto ela cai em 3 segundos?

**Resolução.** A integral de `10x` de 0 a 3 é `45`. São **45 metros**, sem contar o ar.

### 7. A derivada da área
**Enunciado.** A(x) é a área sob exp(−t²), de t = 0 até t = x. Qual é a derivada de A?

**Resolução.** **exp(−x²)**. Não foi preciso achar primitiva.

### 8. Encheu e esvaziou
**Enunciado.** Um cano enche uma caixa-d'água a 6 − 2x litros por minuto, de x = 0 a x = 5. Negativo é esvaziar. Quanto a caixa ganhou no fim, e quanta água passou pelo cano?

**Resolução.** A integral de `6 − 2x` de 0 a 5 é `5`. A caixa ganhou **5 litros**. Mas a vazão troca de sinal em 3: entraram 9 e saíram 4. Pelo cano, passaram **13 litros**.
