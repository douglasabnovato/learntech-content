# A língua da máquina: exercícios resolvidos

As instruções são do MIPS. Um registrador, como `$t0`, é uma gaveta de 32 bits dentro do processador.

## Ler e escrever instruções

### 1. Um número, uma instrução
**Enunciado.** Que instrução é o número `2108ffff`? Comece pelos seis primeiros bits.

**Resolução.** `001000` é 8, `addi`. Depois 8 (t0), 8 (t0) e `ffff`, que com sinal é −1. É `addi $t0, $t0, -1`.

### 2. Vezes oito
**Enunciado.** Como multiplicar o valor de `$t0` por 8 sem usar a instrução `mult`?

**Resolução.** `sll $t0, $t0, 3`. Andar três casas para a esquerda em binário é multiplicar por 2 três vezes.

### 3. O maior dos dois
**Enunciado.** Escreva o trecho que põe em `$t2` o maior dos valores de `$t0` e `$t1`.

**Resolução.** Copie t0 com `add $t2, $t0, $zero`. Faça `slt $t3, $t0, $t1`. Se t3 for 0, pule a próxima: `beq $t3, $zero, fim`. A próxima copia t1.

## Endereços e limites

### 4. Onde está?
**Enunciado.** Onde está `v[3]`, se `v` começa no endereço 100 e cada número tem 4 bytes?

**Resolução.** 100 + 3 × 4 = 112. Em `lw`, com 100 em s0: `lw $t0, 12($s0)`.

### 5. Não coube
**Enunciado.** `addi $t0, $zero, 40000`. Por que o montador recusa?

**Resolução.** O campo tem 16 bits com sinal: vai de −32.768 a 32.767. Números maiores são montados em duas partes.

### 6. De 100 até 1
**Enunciado.** Quantas instruções a soma do exemplo executa, se começar em 100 em vez de 5?

**Resolução.** São 2 no começo, 3 por volta e 1 no fim: 2 + 3 × 100 + 1 = 303.

## Funções e vetores

### 7. Sem anotar a volta
**Enunciado.** Tire da função das laranjas as linhas que guardam e devolvem `$ra`. O que acontece?

**Resolução.** A volta fica presa: aponta sempre para depois da última chamada. O programa anda em círculos, a pilha passa do fim, e o simulador para com erro de endereço.

### 8. Vetor ou ponteiro?
**Enunciado.** Vetor ou ponteiro? Percorrer com `v[i]` pede calcular 4 × i e somar em cada volta. E com um ponteiro?

**Resolução.** Basta somar 4 ao endereço. Os compiladores de hoje costumam fazer essa troca sozinhos. Escreva o que for mais claro.
