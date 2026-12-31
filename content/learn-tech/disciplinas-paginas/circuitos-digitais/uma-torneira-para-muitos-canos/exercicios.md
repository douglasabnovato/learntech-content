# Uma torneira para muitos canos: exercícios resolvidos

Mux é o multiplexador: os fios de seleção dizem qual dado passa.

## Contar fios

### 1. Cinco fios entram
**Enunciado.** Um decodificador com 5 bits de entrada tem quantos fios de saída?

**Resolução.** Um para cada número: 2⁵ = **32** fios.

### 2. Dezesseis para um
**Enunciado.** Um mux de 16 entradas de dados tem quantos fios de seleção?

**Resolução.** São **4**, porque 2⁴ dá 16.

## Fazer contas com escolha

### 3. Diferente, com quatro
**Enunciado.** Faça "A diferente de B" com um mux de 4. Que dados vão nos fios?

**Resolução.** A coluna da tabela: `0 1 1 0`.

### 4. Diferente, com dois
**Enunciado.** Faça o mesmo com um mux de 2, com A na seleção.

**Resolução.** Com A em 0, o dado é `B`; com A em 1, `B'`.

### 5. Uma peça de quatro, com peças de dois
**Enunciado.** Como fazer um mux de 4 entradas usando só muxes de 2?

**Resolução.** Com **3**: dois escolhem dentro de cada par, com o bit baixo, e o terceiro escolhe o par, com o alto.

## Prioridade e limites

### 6. Zero e três pedem
**Enunciado.** Os aparelhos 0 e 3 pedem atenção ao mesmo tempo. O que sai do codificador com prioridade?

**Resolução.** Sai o número **3**, o mais urgente, com o fio "válido" em 1.

### 7. Exatamente dois
**Enunciado.** Na regra "exatamente dois", com A = 1 e B = 1, que dado vai no fio?

**Resolução.** `C'`: já há dois, então C precisa estar desligado.

### 8. Todas as que existem
**Enunciado.** Quantas funções diferentes de duas letras um mux de 4 faz?

**Resolução.** Cada dado é 0 ou 1: 2⁴ = **16**. São todas as que existem.
