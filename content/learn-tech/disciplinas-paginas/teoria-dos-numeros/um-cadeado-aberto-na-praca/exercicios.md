# Um cadeado aberto na praça: exercícios resolvidos

Nas contas em destaque, `*` é vezes e `^` é elevado a. Os números são de brinquedo: não servem para proteger nada.

## Fabricar

### 1. Cinco e onze
**Enunciado.** Com p = 5 e q = 11, quanto valem n e φ?

**Resolução.** n = 5 × 11 = **55**, e φ = 4 × 10 = **40**.

### 2. A chave privada
**Enunciado.** Com os mesmos primos e com e = 3, qual é d?

**Resolução.** É **27**, porque 3 × 27 = 81: `3 * 27 ≡ 1 (mod 40)`.

### 3. Ida e volta
**Enunciado.** Com essas chaves, cifre a mensagem 8 e traga-a de volta.

**Resolução.** `8^3 ≡ 17 (mod 55)` e `17^27 ≡ 8 (mod 55)`.

## Erros comuns

### 4. Um e que não serve
**Enunciado.** No exemplo do capítulo, com φ = 216, e = 3 serviria?

**Resolução.** Não: 3 divide 216, e não há inverso.

### 5. Grande demais
**Enunciado.** Cifre 300 com n = 247 e depois decifre. O que volta?

**Resolução.** `300 ≡ 53 (mod 247)`: volta **53**. Perdeu-se a mensagem.

## Atacar e conferir

### 6. Fi entrega os primos
**Enunciado.** Alguém descobriu que n = 187 e φ = 160. Ache os primos.

**Resolução.** Soma 28, produto 187: **11 e 17**.

### 7. Múltipla de treze
**Enunciado.** No exemplo do capítulo, a mensagem 13 é múltipla de p. Ela volta?

**Resolução.** `13^865 ≡ 13 (mod 247)`, e 865 = 5 × 173. **Volta.**

### 8. Um cadeado de enfeite
**Enunciado.** Por que escolher e = 1 é uma má ideia?

**Resolução.** m¹ = m: o cifrado é a **própria mensagem**.
