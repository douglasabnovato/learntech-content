# Cinco perguntas antes de mexer: exercícios resolvidos

O exemplo é o aviso que sai 15 dias antes do prazo. `Aviso` é o combinado: `avisar(sócio, texto)` responde “entregue” ou “na fila”, e nunca quebra. `Lote` responde a `podeSair` e a `retirar`.

## Achar a letra

### 1. Conte os motivos
**Enunciado.** Uma classe `Relatorio` busca os empréstimos, soma por variedade e monta o arquivo PDF. Por quantos motivos diferentes ela mudaria?

**Resolução.** Pense em quem pediria cada mudança: a origem dos dados, a conta e a aparência da página.

**Resposta:** **três motivos: os dados, a conta e a página**. Separada, a conta pode ser testada sem criar PDF.

### 2. Cinco vezes o mesmo
**Enunciado.** Para aceitar um novo tipo de doação, foi preciso mudar cinco `switch`, um em cada arquivo. Que letra do SOLID ajuda aqui?

**Resolução.** Acrescentar um tipo obrigou a abrir código que já funcionava.

**Resposta:** **a letra O: acrescentar sem abrir o que já funciona**. Cada tipo de doação traz o próprio comportamento.

### 3. A interface gorda
**Enunciado.** O combinado `Aviso` ganhou `cancelar`, `agendar` e `custo`. O mural só sabe avisar, e por isso as três dão erro nele. Que letras foram feridas?

**Resolução.** O mural é obrigado a ter o que não usa. E quem confia no combinado encontra três operações que quebram.

**Resposta:** **a letra I e, por causa dos erros, também a L**. Separe um `AvisoAgendado` para quem sabe agendar.

## A filha e a mãe

### 4. A promessa
**Enunciado.** O combinado diz que `avisar` nunca quebra. Uma peça nova quebra quando o sócio não tem telefone. Ela não herda de ninguém. A letra L vale para ela?

**Resolução.** O nome e os valores estão certos. O que falta é a promessa.

**Resposta:** **vale: a letra L protege a promessa, com ou sem herança**. Quem usa a peça não tem como saber da exceção.

### 5. Um dia a mais
**Enunciado.** A mãe `Lote` promete nunca entregar semente vencida. Uma filha aceita retirar também no dia seguinte ao vencimento. Ela pode ficar no lugar da mãe?

**Resolução.** Para quem pede, a filha exige menos, e isso seria permitido. Mas olhe o que a mãe prometia.

**Resposta:** **não: a filha quebrou a promessa da validade**. Exigir menos é bom, desde que nada do prometido caia.

### 6. O pote de mostra
**Enunciado.** A classe do pote de mostra herda de `Lote`. O pote nunca sai. Alguém fez `retirar` dar erro e deixou `podeSair` como estava. Como consertar?

**Resolução.** A Casa pergunta `podeSair` a todos antes de retirar. Com a resposta errada, o feijão sai e o pote quebra.

**Resposta:** **faça `podeSair` responder não, e deixe `retirar` como na mãe**. A Casa já sabe o que fazer com um não.

## Quando mexer

### 7. Quem dá o `new`?
**Enunciado.** `AvisoDoPrazo` recebe a peça pronta e não cria nenhuma. Alguém precisa criar a mensagem ou o mural. Onde?

**Resolução.** Se cada parte criasse a sua, a escolha se espalharia outra vez.

**Resposta:** **num lugar só, na partida do programa**. É a única linha antiga que muda quando se troca de peça.

### 8. O dia em que o servidor parou
**Enunciado.** O aviso sai quando faltam exatamente 15 dias. O servidor ficou desligado nesse dia. O que acontece? Trocar por “15 ou menos” resolve?

**Resolução.** No dia seguinte faltam 14, e a conta diz não. Com “15 ou menos”, o aviso sairia todos os dias até a devolução, mesmo depois do prazo.

**Resposta:** **o aviso nunca sai; o certo é guardar quem já foi avisado**. Assim, “de 0 a 15” manda uma vez só.

### 9. Catorze arquivos
**Enunciado.** Um programa de 80 linhas virou 14 arquivos, “para seguir o SOLID”. A última mudança, que antes abria um arquivo, agora abre seis. Melhorou?

**Resolução.** As cinco perguntas medem quanto uma mudança obriga a abrir. Compare antes e depois.

**Resposta:** **piorou: a mudança abria um arquivo, e agora abre seis**. Junte de novo o que muda junto.
