# Uma instrução em várias batidas: exercícios resolvidos

As batidas de cada instrução estão na primeira tabela do resumo: 5 para `lw`, 4 para `sw` e contas, 3 para desvios.

## Contar batidas

### 1. Três instruções
**Enunciado.** Quantas batidas levam, juntas, uma `addi`, outra `addi` e uma `add`?

**Resolução.** São 4 batidas em cada uma: 4 + 4 + 4 = **12**.

### 2. Um laço que copia
**Enunciado.** Um laço copia uma lista. Cada volta tem um `lw`, um `sw`, dois `addi` e um `bne`. Qual é a média de batidas por instrução?

**Resolução.** Some a volta inteira e divida por 5: (5 + 4 + 4 + 4 + 3) ÷ 5 = 20 ÷ 5 = **4,0**.

### 3. Contra o ciclo único
**Enunciado.** Com essa média de 4,0 e batidas de 300 picossegundos, quem ganha: as várias etapas ou o ciclo único de 1.000?

**Resolução.** 4,0 × 300 = 1.200 por instrução. O ciclo único ganha.

### 4. A partir de quanto ganha?
**Enunciado.** A partir de que batida as várias etapas ganham, nesse programa?

**Resolução.** 1.000 ÷ 4,0 = 250. Com batida **menor** que 250 picossegundos.

## Dentro da instrução

### 5. Por que não antes?
**Enunciado.** Por que o `add` não grava o resultado já na terceira batida?

**Resolução.** Conta e gravação somariam 300: até caberia aqui. Mas é entre as duas que se descobre o estouro. E a batida ficaria presa a essa soma.

## Exceção ou interrupção?

### 6. O tratador que não conserta
**Enunciado.** O tratador do estouro volta ao EPC sem mudar nada. O que acontece?

**Resolução.** O `add` estoura de novo, para sempre. Ou ele conserta o motivo, ou volta para EPC + 4.

### 7. O registrador mudou?
**Enunciado.** Um `lw` com endereço inválido chegou a mudar o registrador?

**Resolução.** Não. O erro aparece na etapa da memória, e a de gravar vem depois.

### 8. O aviso no meio
**Enunciado.** Um aparelho avisa no meio de uma multiplicação de 32 contas. É exceção?

**Resolução.** É interrupção: não tem a ver com a instrução. O processador pode terminá-la e atender em seguida.
