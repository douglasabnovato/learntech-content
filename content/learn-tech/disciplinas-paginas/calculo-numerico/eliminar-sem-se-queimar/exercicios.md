# Eliminar sem se queimar: exercícios resolvidos

Uma matriz se escreve `[1 2; 3 4]`: o ponto e vírgula separa as linhas.

## L e U

### 1. Partir em duas
**Enunciado.** Ache as matrizes L e U de `[2 1; 6 5]`, sem trocar linhas.

**Resolução.** O multiplicador é 6 ÷ 2 = 3: `[2 1; 6 5]` = `[1 0; 3 1]` × `[2 1; 0 2]`.

### 2. Usar as duas
**Enunciado.** Use L e U do exercício 1 para resolver o sistema com b = (3, 11).

**Resolução.** Descendo: y é 3 e 11 − 9 = 2. Subindo: a segunda letra é 1, e a primeira, **1**. A solução é (1, 1).

### 3. O determinante de graça
**Enunciado.** Como achar o determinante da matriz do exercício 1 a partir de L e U?

**Resolução.** O produto da diagonal de U: **4**. Cada troca de linha muda o sinal.

## Pivô

### 4. O maior, sem o sinal
**Enunciado.** Na eliminação, a coluna do pivô tem 3, −7 e 2. Que pivô escolher?

**Resolução.** O maior sem olhar o sinal: é o **−7**.

### 5. Sem troca, não dá
**Enunciado.** A matriz `[0 1; 1 0]` tem L e U sem trocar linhas?

**Resolução.** Não: o primeiro pivô é 0. E ela tem inversa.

## Cholesky e o custo

### 6. Uma simétrica
**Enunciado.** Ache a matriz G de Cholesky para `[9 3; 3 5]`, que é simétrica.

**Resolução.** A raiz de 9 é 3, 3 ÷ 3 é 1, e a raiz de 5 − 1 é 2: `[9 3; 3 5]` = `[3 0; 1 2]` × `[3 1; 0 2]`.

### 7. A raiz que não existe
**Enunciado.** Tente Cholesky em `[1 2; 2 1]`. O que acontece no caminho?

**Resolução.** Aparece 1 − 4 = −3 dentro da raiz: ela **não é** positiva definida.

### 8. O dobro de letras
**Enunciado.** Se o número de letras dobra, por quanto se multiplica o trabalho da eliminação?

**Resolução.** O custo cresce com o cubo, e 2³ é 8: fica **8** vezes maior.
