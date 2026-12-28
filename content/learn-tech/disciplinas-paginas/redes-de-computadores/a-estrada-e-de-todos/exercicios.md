# A estrada é de todos: exercícios resolvidos

Escreva a janela de cada ida e volta. A conta é curta, e o erro aparece logo.

## Seguir a janela

### 1. De 1 a 16
**Enunciado.** A janela começa em 1, e o limiar é 16. Em quantas idas e voltas chega a 16?

**Resolução.** Em quatro idas e voltas: 2, 4, 8, 16.

### 2. Perda leve
**Enunciado.** Com a janela em 20, chegam confirmações repetidas. Quanto ela vale depois de mais três idas e voltas?

**Resolução.** Cai para 10. Depois 11, 12, **13**.

### 3. Perda grave
**Enunciado.** Com a janela em 20, o relógio toca. Qual é o novo limiar, e em que passo a janela o alcança?

**Resolução.** Limiar 10. A janela faz 1, 2, 4, 8, 10: na quarta ida e volta depois da queda.

## Dividir o cano

### 4. Cortar um valor fixo
**Enunciado.** Se as duas conexões cortassem um valor fixo, em vez da metade, ficariam iguais?

**Resolução.** Não. A diferença entre elas nunca mudaria.

### 5. Wi-Fi ruim
**Enunciado.** No Wi-Fi ruim, pacotes se perdem por interferência. O que o TCP faz, e está certo?

**Resolução.** Diminui, achando que é congestionamento. Não ajuda. Por isso o próprio Wi-Fi repete antes de o TCP perceber.

### 6. Nove contra uma
**Enunciado.** Um programa abre 9 conexões, e outro, 1, no mesmo cano. Quanto cada um leva?

**Resolução.** Perto de 90% e 10%: a divisão é por conexão.

## A fila e o limite

### 7. A fila comprida
**Enunciado.** A fila do roteador guarda 1.000.000 de bytes, e a saída é de 8 megabits por segundo. Quanto espera quem entra no fim?

**Resolução.** 8.000.000 bits ÷ 8.000.000 = **1 segundo**. Nenhuma chamada resiste.

### 8. Volte em 30 segundos
**Enunciado.** A API respondeu 429 com "volte em 30 segundos". Seu programa tenta a cada 1. O que acontece?

**Resolução.** Gasta o limite com recusas e pode ser bloqueado. Obedeça ao tempo pedido.
