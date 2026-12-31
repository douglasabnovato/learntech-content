# Um processador em cem linhas: exercícios resolvidos

Os nomes dos fios são os da tabela do resumo. O traço quer dizer tanto faz.

## Ler os fios

### 1. Que instrução é esta?
**Enunciado.** RegWrite e ALUSrc estão em 1. Os outros cinco fios estão em 0. É `add`, `addi`, `lw` ou `sw`?

**Resolução.** `addi`. Grava em registrador, então não é `sw`. Usa o número da instrução, então não é `add`. Não lê a memória, então não é `lw`.

### 2. O que o teste não provou
**Enunciado.** Um teste roda só `add` e `lw`, e passa. Que fios da tabela nunca foram a 1?

**Resolução.** MemWrite e Branch. Faltam um `sw` e um `beq` no teste.

### 3. Tanto faz
**Enunciado.** Por que a instrução `sw` tem um traço na linha do fio RegDst?

**Resolução.** Ele não grava registrador. O fio pode estar em qualquer posição.

## Endereços

### 4. Para onde vai?
**Enunciado.** O PC está em 16, e um `bne` com −3 desvia. Para onde?

**Resolução.** 16 + 4 + (−3 × 4) = 8. É o começo do laço da soma.

### 5. O zero que não muda
**Enunciado.** Como garantir que o registrador `$zero` nunca muda de valor?

**Resolução.** Na hora de gravar, ignore o registrador 0. No circuito, ele nem é uma gaveta: é um fio ligado em zero.

### 6. O endereço torto
**Enunciado.** Um programa pede o endereço 2 num `lw`, e o simulador recusa. Por quê?

**Resolução.** Cada número ocupa 4 bytes, e o endereço tem de ser múltiplo de 4. Um endereço torto quase sempre é erro de conta.

## O tempo e a instrução nova

### 7. O menor ciclo
**Enunciado.** Etapas de 250, 150, 200, 300 e 100 picossegundos. Qual é o menor ciclo possível neste desenho?

**Resolução.** A soma, 1.000 picossegundos: 1 GHz. Tudo espera pelo `lw`.

### 8. Mais uma instrução
**Enunciado.** O que é preciso para acrescentar `ori`, um "ou" com número na instrução?

**Resolução.** O tipo na tabela, uma linha no montador, os fios iguais aos do `addi` e a conta "ou". Atenção: no `ori`, o número é completado com zeros, e não com o sinal.
