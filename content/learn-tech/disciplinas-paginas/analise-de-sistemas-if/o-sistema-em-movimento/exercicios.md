# O sistema em movimento: exercícios resolvidos

Deixe a tabela de estados do capítulo à vista: quase todas as respostas estão nela.

## O que pode e o que não pode

### 1. Concluir o que só foi orçado
**Enunciado.** Alguém chama `concluir()` numa encomenda que está só orçada. O que acontece?

**Resolução.** Erro: "Encomenda orçada não pode ficar pronta." Sem sinal, ninguém começa a placa.

### 2. A sequência do cancelamento
**Enunciado.** Escreva as mensagens de "cancelar" numa encomenda confirmada, na ordem.

**Resolução.** Quem atende chama `cancelar` na Encomenda; ela muda para cancelada e chama `liberar(dia)` na Agenda. Se estava só orçada, a segunda mensagem não existe.

### 3. Cancelar duas vezes
**Enunciado.** Quantas vagas voltam para a fila se alguém cancelar a mesma encomenda duas vezes?

**Resolução.** Uma. Na segunda vez, "cancelada" não está entre os estados de saída, e o erro vem antes de liberar. Sem a tabela, a oficina ganharia uma vaga que não existe.

## Novos estados

### 4. "Atrasada" é um estado?
**Enunciado.** A oficina quer ver as encomendas atrasadas. "Atrasada" precisa ser um estado?

**Resolução.** Não precisa ser. É confirmada, com a data já passada: dá para calcular. Guardada, alguém teria de atualizá-la toda meia-noite.

### 5. Pausar a placa
**Enunciado.** A oficina quer pausar uma placa por falta de material. O que muda na tabela?

**Resolução.** Entra o estado "pausada", com ida e volta para confirmada. E surgem perguntas: a data de entrega muda? Pausada pode ser cancelada?

## Tempo e testes

### 6. Corte, arte e pintura
**Enunciado.** Cortar leva 30 minutos, a arte leva 50 e a pintura, 40. Corte e arte podem andar juntos. Em quanto tempo a placa fica pronta?

**Resolução.** Em 90 minutos. Corte e arte andam juntos e terminam em 50; a pintura soma 40. Em fila, seriam 120.

### 7. Uma pessoa só
**Enunciado.** E se há uma pessoa só na oficina, para as mesmas três tarefas?

**Resolução.** 120 minutos. O desenho mostra o que **pode** ser junto. Para ser, precisa de gente.

### 8. Um teste por casa
**Enunciado.** Quantos testes a tabela de estados pede, com um para cada casa?

**Resolução.** São cinco linhas e quatro colunas: 20 casas. Cinco são "sim" e 15 são "não". Os 15 são os que mais se esquece de testar, e são eles que seguram o erro caro.
