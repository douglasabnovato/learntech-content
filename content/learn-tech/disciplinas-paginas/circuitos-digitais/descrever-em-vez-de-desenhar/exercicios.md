# Descrever em vez de desenhar: exercícios resolvidos

LUT é a tabela de consulta: as letras são o endereço, e a resposta está guardada.

## Tabelas

### 1. Dois ou mais, em oito bits
**Enunciado.** O "dois ou mais" de A, B e C, em uma tabela de 8 bits, com o caso 7 à esquerda?

**Resolução.** Casos 3, 5, 6 e 7: `11101000`, ou **`E8`**.

### 2. Nove grupos, sete lugares
**Enunciado.** Uma saída precisa de 9 grupos. A PAL aceita 7 por saída. E agora?

**Resolução.** Simplifique mais, ou faça o **contrário** da função, que pode ter menos grupos, e negue no fim. Ou use duas saídas: a segunda recebe a primeira como entrada.

### 3. O placar na memória
**Enunciado.** O placar de sete riscos tem 4 fios de entrada. Quantos bits ele ocupa numa memória?

**Resolução.** São 16 lugares com 7 bits cada: 16 × 7 = **112**.

### 4. Cinco letras
**Enunciado.** Um "ou" de 5 letras cabe em uma LUT de 4?

**Resolução.** Não. Usa **2**: a primeira junta quatro, e a segunda junta o resultado com a quinta.

## Ler a descrição

### 5. A troca
**Enunciado.** Se a = 1 e b = 0, quanto valem os dois depois de `a <= b; b <= a;` numa subida?

**Resolução.** a = 0 e b = 1. Com `=`, os dois ficariam em 0.

### 6. A trava sem querer
**Enunciado.** O que falta em `always @(*) if (x) y = 1;`, num bloco sem relógio?

**Resolução.** Dizer quanto vale y com x em 0. Assim, nasce uma trava, e y nunca volta a 0.

## O que não cabe

### 7. Trinta e duas voltas
**Enunciado.** Um laço de 32 voltas soma 32 números numa volta de relógio. Qual é o problema?

**Resolução.** São somadores em fila: caminho enorme e relógio lento. Some em várias voltas, ou em árvore.

### 8. A quinta letra
**Enunciado.** O obstáculo do capítulo 7 entra na conta. Cabe em uma LUT de 4 por bit?

**Resolução.** Não: são 5 letras. Duas LUTs de 4 e um mux fazem qualquer função de cinco.
