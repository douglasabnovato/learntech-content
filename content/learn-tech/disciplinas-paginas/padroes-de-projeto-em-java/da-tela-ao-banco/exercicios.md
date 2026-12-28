# Da tela ao banco: exercícios resolvidos

No capítulo, o pedido passa por `anotar`, `exigirEntrada`, `despachar`, serviço e repositório. A pipa está reservada para o Rui, e o urso, para a Bia.

## O caminho do pedido

### 1. Recusado e anotado
**Enunciado.** Um pedido sem entrada foi recusado com 401 e, mesmo assim, apareceu no registro. Por quê?

**Resolução.** O elo `anotar` está por fora de `exigirEntrada`. Todo pedido passa por ele na ida e na volta.

**Resposta:** **porque o registro fica por fora, e anota na volta**. Trocando a ordem, os 401 sumiriam do registro.

### 2. O urso de novo
**Enunciado.** A família pediu `POST /reservas` com o urso, que já está reservado. O que volta para ela?

**Resolução.** O endereço existe, e a pessoa entrou. O serviço acha a reserva e recusa.

**Resposta:** **`409`, com o texto “urso já está reservado”**. O repositório não muda.

### 3. Sem dizer qual
**Enunciado.** E se o pedido de reserva não disser qual é o brinquedo? O que volta no exemplo, e o que seria melhor?

**Resolução.** O exemplo usa 409 para as duas recusas. Mas aqui não há conflito: falta um dado no pedido.

**Resposta:** **volta `409`; o melhor seria `400`**. O texto diz “diga qual brinquedo”.

## Cada coisa na sua camada

### 4. Dois por criança
**Enunciado.** A regra “no máximo dois brinquedos por criança” deve ir em que camada do sistema?

**Resolução.** O aplicativo de celular pode usar outro controlador. A regra tem de valer para os dois.

**Resposta:** **no serviço, onde ficam todas as regras**. No controlador, o celular ficaria sem ela.

### 5. Escondendo as vencidas
**Enunciado.** A tela faz `servico.listar().filter(...)` para esconder as reservas vencidas. O que está fora do lugar?

**Resolução.** Alguém decidiu ali o que é “vencida”. Isso é uma regra, e não um jeito de mostrar.

**Resposta:** **a regra do que é uma reserva vencida**. O serviço deve entregar a lista já certa.

### 6. Trocaram o banco
**Enunciado.** A brinquedoteca trocou de banco de dados. Que camadas mudam, se a separação funcionou?

**Resolução.** Só uma camada sabe como guardar e achar. As outras pedem a ela.

**Resposta:** **só o repositório precisa mudar de verdade**. Se o serviço mudar também, havia banco dentro da regra.

## Muita gente ao mesmo tempo

### 7. Dois pela mesma pipa
**Enunciado.** Dois pedidos para o mesmo brinquedo livre chegam juntos, em dois servidores. O `if` do serviço basta para evitar as duas reservas?

**Resolução.** Os dois podem olhar antes de um deles gravar. Os dois veem o brinquedo livre.

**Resposta:** **não: falta uma regra no próprio banco**. Uma reserva única por brinquedo, garantida por ele.

### 8. O nome no campo
**Enunciado.** Um colega guardou o nome da criança num campo do *servlet*. O que pode acontecer com duas famílias ao mesmo tempo?

**Resolução.** O servidor costuma usar um *servlet* só para todos os pedidos. O segundo pedido troca o nome do primeiro.

**Resposta:** **uma família pode ver a reserva da outra**. O que é do pedido fica em variável dentro do método.

### 9. O carrinho que some
**Enunciado.** O EJB `@Stateless` pode guardar o carrinho de uma família entre dois pedidos?

**Resolução.** Sem estado quer dizer que ele não promete lembrar de quem chamou. O próximo pedido pode cair em outra cópia.

**Resposta:** **não conte com isso: use outro lugar**. Servem a sessão, um `@Stateful` ou o banco.
