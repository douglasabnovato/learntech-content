# Quando o sinal volta: exercícios resolvidos

Enviar sem perder e repetir sem duplicar.

## Entender a resposta

### 1. Quatrocentos
**Enunciado.** O servidor respondeu 400: o pedido está errado. O app deve enviar o mesmo pedido de novo?

**Resolução.** O erro está no pedido. Igual, ele continuará errado.

**Resposta:** **não: é preciso corrigir**. Tire da frente e mostre à pessoa o que falta.

### 2. Quinhentos e três
**Enunciado.** O servidor respondeu 503: “indisponível agora”. O app deve repetir?

**Resolução.** Aqui o pedido está bom, e quem falhou foi o servidor. Isso costuma passar.

**Resposta:** **sim, depois de esperar um pouco**. Recusado e indisponível pedem tratamentos diferentes.

### 3. O ícone de Wi-Fi
**Enunciado.** O app vê o ícone de Wi-Fi e conclui que há internet. Dê um caso em que ele se engana.

**Resolução.** Estar ligado à antena não garante caminho até o servidor.

**Resposta:** **a rede do hotel que abre uma página pedindo senha**. A prova é uma resposta do seu servidor.

## Repetir sem medo

### 4. Saiu antes da hora
**Enunciado.** O app tira a anotação da fila assim que a envia, sem esperar a resposta. Qual é o perigo?

**Resolução.** A rede pode cair no meio do caminho.

**Resposta:** **a anotação some sem ter chegado**. Só tire da fila com resposta.

### 5. Código a cada tentativa
**Enunciado.** O código da anotação é sorteado na hora do envio, de novo a cada tentativa. O que acontece quando a resposta se perde?

**Resolução.** O servidor compara códigos. Cada tentativa chega com um diferente.

**Resposta:** **volta a garça tripla: cada repetição parece nova**. O código nasce junto com a anotação.

### 6. Somar um
**Enunciado.** O app manda ao servidor o pedido “some 1 ao total de garças”. Dá para repetir esse pedido sem medo?

**Resolução.** Repetido, ele soma de novo.

**Resposta:** **não: duas vezes somam 2**. Envie o fato, “anotação g1”, e deixe o total ser calculado.

## Esperar e juntar

### 7. Cinco falhas
**Enunciado.** A espera entre tentativas começa em 1 segundo e dobra a cada falha. Quais são as cinco primeiras esperas?

**Resolução.** Cada uma é o dobro da anterior.

**Resposta:** **1, 2, 4, 8 e 16 segundos**. Ponha um limite, para a espera não crescer sem fim.

### 8. As duas escreveram socó
**Enunciado.** Sem rede, a Iara e a Dona Lina trocam “garça” por “socó” na mesma anotação. É conflito?

**Resolução.** As duas mudaram o mesmo campo, mas para o mesmo valor.

**Resposta:** **não é conflito**: não há o que escolher.

### 9. Uma apagou, a outra editou
**Enunciado.** A Iara apagou a anotação, e a Dona Lina corrigiu a quantidade. Juntar campo por campo resolve?

**Resolução.** Quem apaga de verdade não deixa campo para comparar.

**Resposta:** **não resolve sozinho**. Guarde o apagar como um dado, `apagada: true`. Aí as duas mudanças se encontram, e você decide.
