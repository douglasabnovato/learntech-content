# Quem é o próximo, e quem nunca é: exercícios resolvidos

Prioridade vai de 0 a 7, e 7 é a maior. Cada fatia tem 2 instantes.

## Seguir a regra

### 1. Dois que chegam juntos
**Enunciado.** X tem prioridade 2 e precisa de 2. Y tem prioridade 5 e precisa de 2. Chegam juntos. Qual é a ordem?

**Resolução.** YYXX. A ordem de chegada só desempata iguais.

### 2. Sem o D
**Enunciado.** Tire o D do exemplo. Quando o C começa, sem envelhecer?

**Resolução.** Em 12, depois dos 6 de A e dos 6 de B.

### 3. Mudar de fila
**Enunciado.** A prioridade muda enquanto o processo está na fila. O que o sistema precisa fazer?

**Resolução.** Tirá-lo da fila antiga e pô-lo no fim da nova. Se só mudar o número, ele fica na fila errada.

## Sorteio e o dobro

### 4. Nunca sorteado
**Enunciado.** Em cem sorteios, qual a chance de alguém com 20 de 100 bilhetes não ser sorteado?

**Resolução.** São 0,8¹⁰⁰: cerca de 2 chances em 10 bilhões.

### 5. O dobro
**Enunciado.** Como dar o dobro de processador a um processo, no sorteio?

**Resolução.** Dando a ele o dobro de bilhetes dos outros. Com prioridade fixa, não há como dizer "o dobro": é tudo ou nada.

## Escolher a regra

### 6. Dois que não acabam
**Enunciado.** Dois processos de prioridade 7 nunca terminam. O que acontece com o resto, sem envelhecer?

**Resolução.** Nada mais roda. Por isso os sistemas limitam quem pode pedir a prioridade máxima.

### 7. Quem espera o disco
**Enunciado.** Quem roda pouco e espera muito por disco deve ter prioridade alta?

**Resolução.** Em geral, sim. Ele usa o processador por um instante e volta a esperar, e assim o disco não fica parado. Os que só calculam quase não sentem.

### 8. A média e o pior
**Enunciado.** A média de espera caiu de 10 para 8, e o pior caso subiu de 15 para 60. Melhorou?

**Resolução.** Depende da promessa. Se alguém na tela é o pior caso, piorou. Mostre os dois números.
