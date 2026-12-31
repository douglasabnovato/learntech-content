# Deixe recado: exercícios resolvidos

Para as filas, compare quanto chega com quanto sai. Para as ordens, pergunte quem precisa concordar.

## A fila

### 1. Quantos atendentes
**Enunciado.** Chegam 12 recados por minuto. Cada atendente faz 5. Quantos atendentes?

**Resolução.** `12/5` dá 2,4: são **3**. Com 2, a fila cresce 2 por minuto.

### 2. Três horas depois
**Enunciado.** Com 2 atendentes, quantos recados esperam depois de 3 horas?

**Resolução.** São `(12 - 2*5)*60*3`, e isso dá **360** recados.

### 3. Prazo curto demais
**Enunciado.** O trabalho leva 40 s, e o prazo da fila é 30 s. O que se vê?

**Resolução.** Todo recado volta e é feito **duas vezes** ou mais, sem erro nenhum aparecer.

## Ordem e boato

### 4. 1, 2, 5 e 4
**Enunciado.** Chegaram os números 1, 2, 5 e 4, nesta ordem. O que já foi entregue?

**Resolução.** Só **1 e 2**. O 4 e o 5 esperam o 3.

### 5. Quatro rodadas
**Enunciado.** No boato, quantos podem saber depois de 4 rodadas, no máximo?

**Resolução.** Dobrando sempre: `2*2*2*2` dá **16**.

## Fluxo e mural

### 6. A menor reserva
**Enunciado.** Os atrasos foram 80, 95, 130 e 90 ms. Qual é a menor reserva sem falha?

**Resolução.** **130** ms. Ou 95, aceitando perder um pedaço em quatro.

### 7. A mesma ordem?
**Enunciado.** "Multa de 10" e "avise a Ana sobre o evento" precisam da mesma ordem em todas as cópias?

**Resolução.** **Não**: uma não mexe na outra. Ordenar só o que se cruza sai mais barato.

### 8. Ler e depois tirar
**Enunciado.** Dois atendentes usam "ler" e depois "tirar". Qual é o erro?

**Resolução.** Entre os dois passos, o outro pode tirar a ficha. Use **só tirar**.
