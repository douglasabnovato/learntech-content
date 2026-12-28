# O circuito leva tempo: exercícios resolvidos

Nestas contas, cada porta demora um passo.

## Volts

### 1. Dois volts e seis
**Enunciado.** Uma saída TTL entrega 2,6 volts como 1. Uma entrada TTL aceita? E uma CMOS de 5 volts?

**Resolução.** A TTL aceita: passou de 2,0. A CMOS não garante: 2,6 está entre 1,5 e 3,5, onde ninguém promete nada.

## Caminhos

### 2. O caminho errado
**Enunciado.** O caminho mais comprido de um circuito tem 6 portas. Um segundo caminho tinha 4, e alguém o reduziu a 2. Quanto se ganhou?

**Resolução.** Nada. O de 6 continua mandando.

### 3. Subir em vez de descer
**Enunciado.** A sobe de 0 para 1, com B e C em 1. `AB + A'C` pisca?

**Resolução.** Não neste modelo: `AB` liga no passo 1, e `A'C` só desliga no 2.

### 4. O grupo que segura
**Enunciado.** Qual é o grupo que conserta `A'CD` ao lado de `A'BC'`, no capítulo 1, quando C muda com B e D em 1?

**Resolução.** É `BD`, que fica ligado nos casos 5 e 7.

## O preço da pressa

### 5. Dezesseis em fila
**Enunciado.** Quantos passos leva o somador em fila de 16 bits, pela tabela do capítulo?

**Resolução.** O tempo dobra com os bits: de 16 passos para **32**.

### 6. As portas da fila
**Enunciado.** E quantas portas tem esse somador em fila de 16 bits?

**Resolução.** São 5 portas por bit: 16 × 5 = **80**.

### 7. Quatro vezes mais bits
**Enunciado.** De 8 para 32 bits, as portas do somador adiantado crescem quantas vezes?

**Resolução.** 688 ÷ 76: **9 vezes**, para 4 vezes mais bits.

### 8. A soma lenta
**Enunciado.** Por que a soma 15 + 1 é tão lenta, se 8 + 4 não é?

**Resolução.** Em 15 + 1, o "vai um" atravessa as quatro casas. Em 8 + 4, ele nem nasce.
