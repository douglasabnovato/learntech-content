# A mesma resposta, com menos contas: exercícios resolvidos

Os quilos que entraram em sete dias foram 12, 30, 0, 45, 8, 22 e 17. O primeiro é o dia 0. O acumulado é 0, 12, 42, 42, 87, 95, 117 e 134.

## Com o acumulado

### 1. Do dia 0 ao dia 3
**Enunciado.** Pelo acumulado, quantos quilos entraram do dia 0 ao dia 3, contando os dois?

**Resolução.** É o acumulado da casa seguinte ao último dia menos o da casa do primeiro: `acumulado[4] - acumulado[0]` = 87 − 0. Confira pela soma direta: 12 + 30 + 0 + 45.

**Resposta:** entraram **87 quilos** nesses quatro dias.

### 2. Um dia só
**Enunciado.** A mesma conta serve para um dia só. Use o acumulado para achar os quilos do dia 4.

**Resolução.** O começo e o fim são o mesmo dia: `acumulado[5] - acumulado[4]` = 95 − 87.

**Resposta:** **8 quilos**, o mesmo número que está na lista.

### 3. A partir de quantas perguntas
**Enunciado.** Uma lista tem 365 dias, e cada pergunta cobre o ano inteiro. A partir de quantas perguntas o acumulado faz menos contas do que somar de novo?

**Resolução.** Somar de novo custa 365 por pergunta. O acumulado custa 365 uma vez, mais 1 por pergunta. Com uma pergunta, são 365 contra 366. Com duas, 730 contra 367.

**Resposta:** o acumulado ganha **a partir da segunda** pergunta.

### 4. Perguntas de três dias
**Enunciado.** E se cada pergunta cobrir só 3 dias, na mesma lista de 365? Em quantas perguntas os dois jeitos se encontram?

**Resolução.** O jeito direto gasta 3 por pergunta; o acumulado, 365 mais 1 por pergunta. Empatam quando 3p = 365 + p, ou seja, 2p = 365.

**Resposta:** empatam perto de **183 perguntas**. Com poucas perguntas pequenas, guardar não compensa.

### 5. Uma correção no dia 2
**Enunciado.** Alguém corrigiu a doação do dia 2, depois de o acumulado estar pronto. O que acontece com ele?

**Resolução.** Cada casa do acumulado soma todos os dias anteriores. A correção entra, então, em todas as casas depois do dia 2.

**Resposta:** tudo dali em diante fica errado e **precisa ser refeito**. Quem guarda respostas precisa saber quando elas vencem.

## Contar e escolher

### 6. O maior de n números
**Enunciado.** Quantas comparações são precisas para achar o maior entre n números fora de ordem?

**Resolução.** Cada comparação tira um candidato da disputa. Para sobrar um só, é preciso tirar todos os outros.

**Resposta:** são **n − 1 comparações**, qualquer que seja a ordem.

### 7. O maior e o menor juntos
**Enunciado.** Para achar o maior e o menor de 100 números, duas passadas gastam 2 × 99 = 198 comparações. Dá para fazer com menos?

**Resolução.** Compare os números em pares: são 50 comparações. O maior de cada par só disputa o maior, com mais 49. O menor só disputa o menor, com outras 49.

**Resposta:** sim, com 50 + 49 + 49 = **148 comparações**, cerca de 1,5 por número.

### 8. Sem estragar a lista
**Enunciado.** Esta função devolve o maior, mas muda a ordem da lista de quem chamou: `(lista) => lista.sort((a, b) => b - a)[0]`. Como consertar?

**Resolução.** O `sort` mexe na própria lista. Para achar o maior, não é preciso ordenar: basta uma passada.

**Resposta:** use `(lista) => Math.max(...lista)`. Em **listas enormes**, de 1 milhão de itens, por exemplo, ele para com erro: ali, só o laço serve.

### 9. Cinco por cento mais rápido
**Enunciado.** Um programa ficou 5% mais rápido, e agora ninguém da equipe entende o código. Valeu a pena?

**Resolução.** Quem usa não percebe 5%, e o próximo conserto vai custar mais. A conta só muda quando 5% de um gasto gigante paga a dificuldade.

**Resposta:** **quase nunca** vale. Quando valer, deixe o motivo escrito no código.
