# Falar com o mundo de fora: exercícios resolvidos

Um GHz é um bilhão de ciclos por segundo, e 1 ms é um milésimo de segundo.

## O disco

### 1. Meia volta
**Enunciado.** Um disco dá 15.000 voltas por minuto. Quanto tempo leva meia volta?

**Resolução.** Uma volta leva 60 ÷ 15.000 = 0,004 segundo, ou 4 ms. Meia volta leva 2 ms.

### 2. Leituras espalhadas
**Enunciado.** Quantas leituras espalhadas por segundo faz o disco do exemplo, de 12,2 ms cada?

**Resolução.** São 1.000 ms ÷ 12,2 ms, perto de 82 leituras por segundo.

## Avisos

### 3. Perguntar ao teclado
**Enunciado.** O teclado deve ser perguntado mil vezes por segundo?

**Resolução.** Seriam 800 mil ciclos: 0,04%. É barato, mas inútil quando ninguém digita, e impede o aparelho de dormir. Interrupção é melhor.

### 4. Cem mil avisos
**Enunciado.** A rede entrega 100 mil pacotes por segundo, com um aviso para cada. Qual é o risco?

**Resolução.** O processador passa o tempo atendendo avisos. A saída é avisar por lote: vários pacotes, um aviso.

## RAID e filas

### 5. O disco perdido
**Enunciado.** Recupere o dado do disco perdido. Os outros dois têm `0011` e `0101`, e a reserva é `1111`.

**Resolução.** `0011` ou-exclusivo `0101` = `0110`. Com a reserva `1111`: `1001`.

### 6. A chance de perder tudo
**Enunciado.** Quatro discos, e cada um tem 5% de chance de quebrar no ano. No RAID 0, qual é a chance de perder tudo?

**Resolução.** A de nenhum quebrar é 0,95⁴ ≈ 0,815. A de perder é **18,5%**, supondo que as quebras sejam independentes.

### 7. Dez horas de risco
**Enunciado.** O disco reserva demora 10 horas para ser reconstruído no RAID 5. Por que é um momento perigoso?

**Resolução.** Uma segunda quebra perde tudo, e os outros discos estão trabalhando mais que o normal. Tenha cópia fora dali.

### 8. Duzentos pedidos
**Enunciado.** São 200 pedidos de 50 ms, um depois do outro. Quanto demora? E de dez em dez?

**Resolução.** Em fila, 10 segundos. De dez em dez, 20 rodadas de 50 ms: 1 segundo. Não solte os 200 de uma vez: o outro lado também tem fila.
