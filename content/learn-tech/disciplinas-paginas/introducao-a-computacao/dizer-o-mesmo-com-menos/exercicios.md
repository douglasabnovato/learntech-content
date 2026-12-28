# Dizer o mesmo com menos: exercícios resolvidos

Lápis e papel bastam. Nos de código, leia da esquerda para a direita, sem pular.

## Contar repetidos

### 1. Nove letras iguais
**Enunciado.** Aplique a ideia de contar repetidos em `AAAAAAAAAB`. Quanto se ganha?

**Resolução.** `9A1B`: 4 letras no lugar de 10.

### 2. Banana
**Enunciado.** E em `BANANA`, a mesma ideia ajuda ou atrapalha? Quanto?

**Resolução.** `1B1A1N1A1N1A`: 12 letras no lugar de 6. Dobrou.

## Códigos curtos

### 3. Ler sem separador
**Enunciado.** Leia `100110110` com A = `0`, B = `10`, N = `11`.

**Resolução.** 10, 0, 11, 0, 11, 0: **BANANA**.

### 4. Um código que não serve
**Enunciado.** Alguém propõe A = `0`, B = `01` e C = `1`. Esse código serve?

**Resolução.** Não. `01` pode ser B ou A seguido de C. Um código é começo de outro.

### 5. Oito letras diferentes
**Enunciado.** Oito letras diferentes, cada uma uma vez. Huffman ajuda?

**Resolução.** Contra 8 bits, sim: usa 3 por letra. Contra um código fixo de 3, empata.

## Na prática

### 6. Zip dentro de zip
**Enunciado.** Você vai compactar um arquivo que já é um zip. O que esperar?

**Resolução.** Quase nada, ou um pouco maior. A previsibilidade já foi gasta.

### 7. Quanto encolheu
**Enunciado.** A economia foi de 88 para 23 bits. Quantos por cento?

**Resolução.** 65 ÷ 88 = **74%**, sem contar a tabela.

### 8. Sujeira em volta das letras
**Enunciado.** Uma tela de sistema, salva em JPEG, ficou com sujeira em volta das letras. Por quê?

**Resolução.** O JPEG foi feito para fotos, com mudanças suaves. Para tela, use PNG, sem perda.
