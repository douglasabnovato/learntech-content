# Testar para achar o erro: exercícios resolvidos

A oficina guarda a bicicleta de graça por 7 dias. Do 8º em diante, cobra R$ 1 por dia, até R$ 20.

## Escolher os casos

### 1. Quatro por dia
**Enunciado.** O dia aceita até 4 consertos. Que quantidades você testaria?

**Resolução.** O erro mora na beirada: o último que cabe e o primeiro que não cabe.

**Resposta:** **nenhum, 3, 4 e a tentativa do 5º**. Com 3 e 4 ainda se aceita; o 5º tem de ser recusado.

### 2. Dias que não existem
**Enunciado.** Já foram testados 0, 7, 8 e 10 dias de guarda. Que casos ainda faltam?

**Resolução.** Pense no que ninguém deveria digitar, mas alguém digita.

**Resposta:** **−1, vazio e “dez”**, por exemplo. Decida antes o que a função faz com eles; depois, teste a decisão.

### 3. Vinte e sete e vinte e oito
**Enunciado.** Para testar o teto de R$ 20, por que usar 27 e 28 dias, e não 50?

**Resolução.** 27 − 7 = 20 e 28 − 7 = 21.

**Resposta:** **27 é o primeiro dia em que se chega ao teto, e 28, o primeiro em que ele segura**. O 50 não mostra onde está a beirada.

## O que o teste prova

### 4. Cem por cento
**Enunciado.** Os testes passam por 100% das linhas do programa. Acabou?

**Resolução.** Passar pela linha não é conferir o resultado. Uma conta com `> 8` no lugar de `>= 8` é toda percorrida com 0 e 10 dias.

**Resposta:** **não: os dois casos passam, e o erro do 8º dia continua lá**. Cobertura diz onde ninguém olhou, e não que está certo.

### 5. O teste está errado
**Enunciado.** O teste falhou, mas a função está certa. Isso é possível?

**Resolução.** O teste também é código, escrito por alguém que pode ter entendido mal.

**Resposta:** **é: o teste pode esperar a resposta errada**. Volte ao requisito, que é quem decide.

### 6. Meu próprio código
**Enunciado.** Quem escreveu a função pode testar a própria função?

**Resolução.** Quem escreveu sabe como ela funciona, e repete as próprias suposições.

**Resposta:** **pode, e deve, nas partes pequenas**. Para saber se o pedido foi atendido, peça a outra pessoa.

## Depois da entrega

### 7. Só às vezes
**Enunciado.** A conta da guarda sai errada de vez em quando, e ninguém sabe quando. Como transformar isso num teste?

**Resolução.** "De vez em quando" costuma ter um motivo. Anote os dados de cada falha, como o dia da entrada e o da saída, até ver o que se repete.

**Resposta:** **repita no teste os dados de uma falha anotada**. Se ele falhar sempre, o erro deixou de ser "às vezes".

### 8. Alfa e beta
**Enunciado.** Um teste acontece com a equipe por perto. No outro, a pessoa usa no lugar dela, sem ninguém ao lado. Qual é o alfa e qual é o beta?

**Resolução.** A diferença é quem controla o ambiente.

**Resposta:** **o primeiro é o alfa, e o segundo, o beta**. No beta aparecem o aparelho e a pressa de verdade.

### 9. A função parada
**Enunciado.** Uma função antiga não é usada por ninguém há anos. Vale a pena apagar, ou é melhor não mexer?

**Resolução.** Código parado que ninguém testa pode voltar a rodar por engano. Mas “ninguém usa” precisa de prova.

**Resposta:** **confirme que ninguém a chama e, aí, apague**. Busque no código e veja até o que roda uma vez por ano. O histórico guarda a função.
