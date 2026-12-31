# Quem vai primeiro na máquina: exercícios resolvidos

Prazos e durações são em horas, contadas desde agora.

## Uma máquina

### 1. A menor soma
**Enunciado.** Tarefas de 2, 4 e 1 horas têm prazos 3, 5 e 6. Que ordem dá a menor soma das horas de término?

**Resolução.** 1, 2, 4. Terminam em 1, 3 e 7: soma **11**.

### 2. O menor pior atraso
**Enunciado.** Tarefas de 2, 4 e 1 horas têm prazos 3, 5 e 6. Que ordem dá o menor pior atraso?

**Resolução.** Por prazo: 2, 4, 1. Terminam em 2, 6 e 7, com atrasos 0, 1 e 1. O pior é **1**. Na ordem do exercício 1, era 2.

## Várias máquinas e etapas

### 3. Três máquinas
**Enunciado.** Três máquinas iguais, e trabalhos de 5, 5, 4, 4, 3, 3 e 3 horas. Quanto dá "os maiores primeiro"? E o melhor?

**Resolução.** Dão **11**. O melhor é **9**: 5 + 4, 5 + 4 e 3 + 3 + 3. Nem com garantia o guloso acerta sempre. Este é o pior caso dele com três máquinas: 11 ÷ 9, ou 22% a mais.

### 4. O piso
**Enunciado.** Trabalhos de 9, 1 e 1 horas, em três máquinas iguais. Qual é o piso?

**Resolução.** **9**, e não 11 ÷ 3. Um trabalho não se divide, e o maior manda.

### 5. Imprimir e cortar
**Enunciado.** Três trabalhos passam por imprimir e cortar: A leva 4 e 1, B leva 2 e 5, C leva 3 e 3. Qual é a melhor ordem?

**Resolução.** Na frente, B e C. Atrás, A. **B, C, A** acaba em 11; A, B, C, em 14.

## Por quê?

### 6. Dois seguidos
**Enunciado.** Por que trocar dois trabalhos seguidos só afeta esses dois, numa máquina só?

**Resolução.** Os de antes já acabaram, e os de depois começam na mesma hora: a **duração** somada dos dois é igual em qualquer ordem.

### 7. "O menor atraso"
**Enunciado.** O chefe quer "o menor atraso". O que perguntar a ele antes de ordenar a fila?

**Resolução.** O pior, o total ou a quantidade? No exemplo, prazo primeiro tem o menor pior atraso, e atrasa quatro dos cinco.

### 8. Uma hora de limpeza
**Enunciado.** Há uma hora de limpeza entre trabalhos de cores diferentes. O que muda no problema?

**Resolução.** O tempo total passa a depender da ordem. Fica parecido com a rota: a limpeza é a distância entre dois pontos.
