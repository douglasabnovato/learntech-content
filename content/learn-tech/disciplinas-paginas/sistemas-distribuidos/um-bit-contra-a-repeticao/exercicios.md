# Um bit contra a repetição: exercícios resolvidos

Pergunte sempre: quem recebe consegue perceber que a mensagem é repetida?

## Os dois lados

### 1. Chegou o outro bit
**Enunciado.** Quem recebe espera o bit 1, e chega uma mensagem com bit 0. O que ele faz?

**Resolução.** Não entrega. Confirma o 0 outra vez, porque a confirmação anterior pode ter se perdido.

### 2. Ficar calado
**Enunciado.** E se quem recebe ficasse calado diante da mensagem repetida?

**Resolução.** Quem envia repetiria para sempre, esperando a confirmação que se perdeu.

### 3. Confirmação atrasada
**Enunciado.** Quem envia espera a confirmação do bit 1, e chega a do 0. O que faz?

**Resolução.** Ignora. É de uma mensagem que já ficou para trás.

## O tamanho do número

### 4. Contar sem fim
**Enunciado.** Por que não numerar 0, 1, 2, 3… sem fim?

**Resolução.** Funciona, e os números crescem sempre. O bit mostra o **mínimo** necessário quando a ordem se mantém.

### 5. 84 situações
**Enunciado.** O programa visitou 84 situações com 3 mensagens. Isso prova o caso de 1 milhão?

**Resolução.** Não sozinho. Dá muita confiança, porque o comportamento se repete a cada par. Uma prova geral usa um argumento, e não uma lista.

## Uma vez só

### 6. Exatamente uma vez
**Enunciado.** É possível garantir que algo aconteça "exatamente uma vez" numa rede?

**Resolução.** A **entrega** pode se repetir. O **efeito** pode ser único, se quem recebe reconhecer a repetida.

### 7. O bit na memória
**Enunciado.** Ele guardou o bit só na memória e reiniciou. Qual é o risco?

**Resolução.** Esquece o que esperava e pode aceitar uma repetida. O bit precisa ser guardado junto com o efeito.

### 8. Atraso de um minuto
**Enunciado.** A rede troca a ordem, mas nunca atrasa mais que 1 minuto. O bit pode servir?

**Resolução.** Pode, se quem envia esperar 2 minutos desde o **último envio** da mensagem atual, antes de mandar a **próxima**. Uma cópia velha leva até 1 minuto para chegar, e a confirmação dela, mais 1. Esperar só na hora de reusar o bit seria tarde: com a 1 já entregue, uma cópia velha da 0 passaria pela 2. É seguro e lento.
