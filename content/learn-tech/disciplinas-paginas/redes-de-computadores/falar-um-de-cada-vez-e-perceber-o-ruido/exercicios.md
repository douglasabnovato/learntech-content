# Falar um de cada vez, e perceber o ruído: exercícios resolvidos

Nos de bits, escreva um embaixo do outro. Quase todo erro é de alinhamento.

## Vez e paridade

### 1. Dois aparelhos
**Enunciado.** Dois aparelhos, cada um fala num turno com chance de metade. Quantos turnos servem?

**Resolução.** Um fala e o outro não: 25%, ou o contrário, mais 25%. São **50%**.

### 2. O bit de paridade
**Enunciado.** Foi `1011010`, com paridade par. Que bit o acompanha? E se chegar `1101010`, percebe-se?

**Resolução.** Há quatro 1: o bit é **0**. Não se percebe: dois bits mudaram, e continuam quatro.

## O resto e a soma

### 3. Um resto maior
**Enunciado.** Calcule o resto de `1001110101` com o divisor `10011`. O que se envia?

**Resolução.** Ponha 4 zeros e divida: **1010**. Envia-se `10011101011010`.

### 4. Pedaços trocados
**Enunciado.** Dois pedaços de 16 bits trocam de lugar. A soma percebe? E o resto?

**Resolução.** A soma, não: a ordem não muda o total. O resto percebe se a troca mudar o bloco, salvo casos raros.

## Comutador, PPP e Wi-Fi

### 5. Endereço desconhecido
**Enunciado.** O comutador recebe algo para um endereço que nunca viu. O que ele faz?

**Resolução.** Manda para todas as portas, menos a de chegada.

### 6. Desfazer as marcas
**Enunciado.** Num quadro PPP chega `7e 7d 5d 5e 7e`. Que dados são?

**Resolução.** `7d 5e`. O `7d 5d` vira `7d`, e o `5e` que vem depois é só um `5e`.

### 7. Confirmar no ar
**Enunciado.** Por que o Wi-Fi confirma cada quadro, e o cabo não?

**Resolução.** No ar os erros são comuns, e não se percebe a batida. No cabo são raros, e o TCP cuida deles.

### 8. 300 megabits
**Enunciado.** Um anúncio promete "300 megabits de Wi-Fi", e a cópia anda a menos da metade. Mentira?

**Resolução.** É a velocidade do sinal. Descontam-se as esperas, as confirmações e os outros aparelhos no mesmo ar.
