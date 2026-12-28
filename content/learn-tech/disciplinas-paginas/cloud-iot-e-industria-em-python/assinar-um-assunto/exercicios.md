# Assinar um assunto: exercícios resolvidos

Filtros, garantias de entrega, retidas e testamento. Tente responder antes de abrir a resposta.

## Quem recebe

### 1. Um nível a mais
**Enunciado.** O filtro queijaria/+/temperatura recebe o que chega em queijaria/camara1/sala2/temperatura?

**Resolução.** O + vale por um nível só. Entre queijaria e temperatura há dois: camara1 e sala2.

**Resposta:** **não recebe a mensagem**. Para esse assunto, o filtro precisaria de dois +.

### 2. Tudo o que vem depois
**Enunciado.** E o filtro queijaria/# recebe a mesma mensagem? O que mais ele recebe?

**Resolução.** O # vale por todos os níveis que vierem depois, quantos forem. Ele inclui o próprio assunto queijaria.

**Resposta:** **recebe, e recebe tudo da queijaria**, até o que for publicado direto em queijaria.

### 3. Dez falam, cinco escutam
**Enunciado.** Dez aparelhos publicam, e cinco programas assinam tudo. Quantas conexões há? E se cada um falasse direto com cada outro lado?

**Resolução.** Com o intermediário, cada um abre uma conexão: 10 + 5. Direto, cada aparelho fala com cada programa: 10 × 5.

**Resposta:** **quinze conexões, contra cinquenta**. Todas as quinze passam pelo intermediário.

## Qual garantia

### 4. O fogo começou
**Enunciado.** Que nível de garantia usar para a mensagem "o fogo começou"?

**Resolução.** Pergunte: e se perder? É inaceitável. E se repetir? Não faz mal, o fogo é o mesmo.

**Resposta:** **nível 1, pelo menos uma vez**. O nível 0 pode perder, e o 2 custa mais sem ajudar.

### 5. Some 1 ao total
**Enunciado.** A mensagem é "some 1 ao total de caixas", e ela pode chegar repetida. Como fazer com que a repetição não estrague a conta?

**Resolução.** Há dois caminhos. Um é mandar o total, que pode chegar três vezes sem mudar nada. O outro é dar um número a cada evento.

**Resposta:** **mandar o total, ou numerar cada evento** e ignorar os números já vistos.

### 6. O intermediário parou
**Enunciado.** O intermediário parou de funcionar numa tarde de calor. O que acontece com os aparelhos?

**Resolução.** Todas as conversas passam por ele. Nenhuma placa fala com nenhuma tela até ele voltar. A regra de proteção não passa por ali.

**Resposta:** **ninguém fala com ninguém**. Por isso o que protege fica na coisa, como em [A coisa que fala](/disciplinas/cloud-iot-e-industria-em-python/a-coisa-que-fala).

## Retida e testamento

### 7. A tela vazia
**Enunciado.** Uma tela nova fica vazia por dez minutos, até chegar a próxima leitura. O que falta?

**Resolução.** A última medida existiu e passou. O intermediário só a entrega a quem chega depois se ela tiver sido retida.

**Resposta:** **reter a última leitura**. Quem assinar depois a recebe na hora.

### 8. A ordem guardada
**Enunciado.** Alguém publicou "ligar motor" e pediu para reter. Que perigo há nisso?

**Resolução.** A mensagem retida é entregue de novo a cada vez que o motor assina o assunto. Se ele reconectar à noite, recebe a ordem que foi dada de dia.

**Resposta:** **o motor pode ligar sozinho a cada reconexão**. Retenha estado, e nunca ordem.

### 9. Desligada com despedida
**Enunciado.** A placa deixou um testamento e foi desligada do jeito certo, com despedida. O testamento é publicado?

**Resolução.** O testamento é para a queda sem aviso. Com despedida, o intermediário o descarta, e a tela pode continuar dizendo ligada.

**Resposta:** **não é publicado**. Antes de se despedir, a placa deve publicar "desligada", retida.
