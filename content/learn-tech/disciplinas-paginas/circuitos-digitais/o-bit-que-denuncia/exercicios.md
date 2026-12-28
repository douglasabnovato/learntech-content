# O bit que denuncia: exercícios resolvidos

Nos códigos de Hamming, as posições vão de 1 a 7, da esquerda para a direita, e conferem as de número 1, 2 e 4.

## Só notar

### 1. O bit que falta
**Enunciado.** Qual é o bit de paridade par para o número `1101001`?

**Resolução.** Há quatro uns, que já é par: o bit é **0**.

### 2. Quatro uns
**Enunciado.** Chegou `10111`, e o combinado é paridade par. Dá para aceitar?

**Resolução.** Quatro uns: aceita. Pode haver dois erros, e não se saberia.

## Consertar

### 3. Codifique o 1
**Enunciado.** Codifique os quatro bits de dados `0001` em Hamming (7,4).

**Resolução.** O 1 está na posição 7, que entra nos três grupos: c1 = c2 = c4 = 1. Vai **`1101001`**.

### 4. Dois grupos falharam
**Enunciado.** Na conferência, falharam os grupos c2 e c4. Onde foi o erro?

**Resolução.** Some os dois: 2 + 4 = posição **6**.

### 5. Um grupo falhou
**Enunciado.** Na conferência, falhou só o grupo c1. O dado está errado?

**Resolução.** Não: o erro foi na posição 1, no próprio bit que confere.

### 6. Quanto é dado
**Enunciado.** No código (7,4), quanto do que se manda é dado?

**Resolução.** 4 de 7: **57%**. Em blocos maiores melhora: 57 dados em 63 bits dão 90%.

## Gray

### 7. O Gray do seis
**Enunciado.** Qual é o código de Gray do número 6, com três bits?

**Resolução.** Faça `110` ^ `011`, e o resultado é **`101`**.

### 8. O caminho de volta
**Enunciado.** E qual é o número cujo código de Gray é `111`?

**Resolução.** É o **5**, porque `101` ^ `010` dá `111`.
