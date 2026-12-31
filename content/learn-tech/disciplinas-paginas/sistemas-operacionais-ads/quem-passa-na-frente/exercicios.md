# Quem passa na frente: exercícios resolvidos

O cenário é o computador da associação, que faz cópia de segurança, transmite reuniões e atende pedidos.

## Fazer a conta

### 1. Na ordem de chegada
**Enunciado.** Três tarefas de 6, 1 e 2 minutos chegam juntas, nessa ordem. Qual é o tempo médio até o fim, atendendo na ordem de chegada?

**Resolução.** Terminam nos minutos 6, 7 e 9. A soma é 22.

**Resposta:** **cerca de 7,33 minutos: 22 ÷ 3**.

### 2. A mais curta primeiro
**Enunciado.** As mesmas três tarefas, de 6, 1 e 2 minutos, agora com a mais curta primeiro. Qual é o tempo médio até o fim?

**Resolução.** A ordem vira 1, 2 e 6. Terminam nos minutos 1, 3 e 9. A soma é 13.

**Resposta:** **cerca de 4,33 minutos: 13 ÷ 3**. Só a ordem mudou.

### 3. Cabem no prazo?
**Enunciado.** Uma tarefa gasta 30 ms a cada 40 ms. Outra gasta 20 ms a cada 50 ms. Um processador dá conta das duas?

**Resolução.** As partes são 30 ÷ 40 = 0,75 e 20 ÷ 50 = 0,40.

**Resposta:** **não: a soma é 1,15, e passou de 1**.

## Escolher quem roda

### 4. Chegou um de cinco
**Enunciado.** A regra é atender quem falta menos. Faltam 4 minutos ao que está rodando, e chega um pedido de 5. Troca?

**Resolução.** Compare o que falta a cada um: 4 contra 5.

**Resposta:** **não: o de 4 continua, porque é o que falta menos**.

### 5. Adivinhar a duração
**Enunciado.** Por que um computador de mesa não usa a regra pura do mais curto primeiro?

**Resolução.** A regra pede para saber, antes de começar, quanto cada programa vai durar.

**Resposta:** **porque o sistema não sabe a duração; no máximo, estima pelo passado**.

### 6. Quem espera a rede
**Enunciado.** Um programa está parado, esperando uma resposta da rede. Aumentar a prioridade dele faz a resposta chegar antes?

**Resolução.** A prioridade só decide entre quem está pronto para rodar. Ele não está.

**Resposta:** **não: ele está bloqueado, e não na fila do processador**.

## Quando a prioridade engana

### 7. A vilã da história
**Enunciado.** A tarefa baixa segura uma tranca, a alta espera por ela, e a média roda sem parar. Por que a culpada pelo atraso é a média, e não a baixa?

**Resolução.** A baixa tem direito à tranca e logo a soltaria. Alguém não a deixa andar.

**Resposta:** **porque é a média que impede a baixa de terminar e soltar a tranca**.

### 8. Tudo é prioridade máxima
**Enunciado.** Cada setor pediu prioridade máxima para o seu programa, e todos conseguiram. O que mudou na prática?

**Resolução.** Prioridade é passar na frente de alguém. Se todos têm a mesma, ninguém passa.

**Resposta:** **nada: ninguém tem prioridade, e voltou a ser uma fila comum**.

### 9. O laço que não larga
**Enunciado.** Num sistema que não interrompe programas, um deles entrou num laço infinito. O que acontece com os outros?

**Resolução.** Sem interrupção, o processador só muda de mãos quando o programa o devolve.

**Resposta:** **não rodam mais, até alguém reiniciar a máquina**.
