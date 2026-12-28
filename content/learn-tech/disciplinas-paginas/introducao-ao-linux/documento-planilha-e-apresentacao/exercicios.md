# Documento, planilha e apresentação: exercícios resolvidos

Nos de fórmula, escreva o endereço de cada célula antes de fazer a conta.

## O sumário e a média

### 1. O sumário vazio
**Enunciado.** O documento tem títulos, mas o sumário saiu vazio. Por quê?

**Resolução.** Os títulos estão só em **negrito**, sem o estilo.

### 2. O custo médio
**Enunciado.** Na planilha da festa, que fórmula dá o custo médio por item?

**Resolução.** `=MÉDIA(D2:D5)` dá **83,25**. É um número pobre: o som sozinho puxa tudo.

## Arrastar fórmulas

### 3. Arrastar para baixo
**Enunciado.** A fórmula de D2 arrastada para D5 vira qual?

**Resolução.** Os dois endereços descem três linhas. Vira `=B5*C5`, que dá **150**.

### 4. O cifrão no preço
**Enunciado.** E se D2 tivesse `=B2*$C$2`? Como ela fica, arrastada para a linha 3?

**Resolução.** Vira `=B3*$C$2`, que dá **9,6**: suco pelo preço do pão. Cifrão no lugar errado.

### 5. A tabuada
**Enunciado.** Uma tabuada: na coluna A, a partir de A2, os números de 1 a 9; na linha 1, a partir de B1, também. Uma fórmula só, em B2, para arrastar para todos os lados.

**Resolução.** `=$A2*B$1`. A coluna A fica presa, e a linha 1 também. Em D5, ela vira `=$A5*D$1`: 4 vezes 3, **12**.

## Conferir e entregar

### 6. Faltou 0,1%
**Enunciado.** As porcentagens de cada item, com uma casa, somam 99,9%. É um erro?

**Resolução.** Não: é **arredondamento**. A soma dos valores, sem arredondar, é 100%.

### 7. O logotipo de 40 slides
**Enunciado.** O logotipo da empresa mudou, e a apresentação tem 40 slides. O que fazer?

**Resolução.** Troque no **slide mestre**: os 40 mudam de uma vez.

### 8. A tabela torta
**Enunciado.** Você mandou um .docx, e ele voltou com a tabela torta. O que houve?

**Resolução.** A conversão mexeu. Combine um formato, ou mande PDF para leitura.
