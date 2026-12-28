# A tabela que não cabe: exercícios resolvidos

Nas contas em destaque, `*` é vezes, `/` é dividido por, `**` é elevado a, e o ponto faz o papel da vírgula.

## Endereços e tabelas

### 1. O endereço trinta mil
**Enunciado.** Páginas de 4 KB. O endereço 30.000 está em que página, e em que posição?

**Resolução.** Página 7, porque `7*4096` dá 28.672. O resto: `30000 - 7*4096` dá **1.328**.

### 2. Páginas de 64 KB
**Enunciado.** Endereços de 32 bits e páginas de 64 KB. Quantas linhas tem a tabela inteira?

**Resolução.** Uma linha para cada página possível: `2**32 / 2**16` dá **65.536**.

### 3. Três tabelas
**Enunciado.** O programa usa as páginas 5, 6 e 2.000. Quantas tabelas, em dois níveis de 1.024?

**Resolução.** **3**: a principal, o pedaço de 0 a 1.023 e o de 1.024 a 2.047.

## A conta da TLB

### 4. A média de dois níveis
**Enunciado.** Dois níveis, 100 ns por leitura, 95% de acerto. Qual é a média de tempo?

**Resolução.** Quem erra lê três vezes: `0.95*100 + 0.05*300` dá **110** ns.

### 5. O que 64 alcançam
**Enunciado.** Quanta memória 64 traduções alcançam, com páginas de 4 KB? E com páginas de 2 MB?

**Resolução.** `64*4` dá **256** KB. `64*2` dá **128** MB.

### 6. As 1.954 perdas
**Enunciado.** No exemplo do capítulo, por que andar por linha dá 1.954 perdas?

**Resolução.** São 8.000.000 de bytes: `8000000/4096` dá 1.953,125. Toca-se em 1.954 páginas, uma vez cada.

## Quadros para todos

### 7. O programa de fotos
**Enunciado.** Um programa de fotos troca o conjunto de trabalho a cada foto. O que se vê no gráfico de faltas?

**Resolução.** Picos a cada foto, e calma entre eles. Não é falta de memória.

### 8. O guloso
**Enunciado.** Com escolha global, alguém abre um programa que lê 10 GB. O que acontece com os outros?

**Resolução.** Perdem os quadros para ele, e ficam lentos ao voltar. Uma cota, ou tratar à parte quem lê uma vez só, protege os demais.
