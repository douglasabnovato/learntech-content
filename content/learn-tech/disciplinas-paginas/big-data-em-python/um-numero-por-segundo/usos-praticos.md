# Um número por segundo: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Caminhões, fábricas e leitos
A página do Kafka lista usos de dados que não param de chegar: acompanhar carros e cargas, ler sensores de fábricas e de parques eólicos, vigiar pacientes no hospital para perceber cedo uma mudança.

Nos três, a resposta perde o valor se demorar. É isso que justifica o fluxo, e não a quantidade.

**O que fazer:** escreva quanto custa receber a resposta uma hora depois. Se não custar nada, faça um lote por hora e durma tranquilo.

**Fonte:** [Kafka, introdução](https://kafka.apache.org/intro)
## 2. Até quando lembrar das repetidas
Para tirar repetidas de um fluxo, o programa precisa lembrar do que já viu. O guia do Spark explica que, sem marca d'água, ele guarda **tudo**, porque uma repetida pode chegar a qualquer momento. Com ela, o que é antigo demais é esquecido, e a memória não cresce sem fim.

**O que fazer:** pergunte a quem envia por quanto tempo uma mensagem pode ser repetida. Use esse prazo como espera. Se ele for longo, lembre que as janelas também demoram mais a fechar, e compare com a pressa da decisão. Acompanhe a memória do programa por uma semana.

**Fonte:** [Spark, guia de fluxo](https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html)
## 3. A geladeira da vacina
**Exemplo nosso:** um posto recebe a temperatura da geladeira a cada cinco minutos. Numa sexta, o sensor ficou sem bateria. A tela continuou mostrando 5 graus, o último valor recebido, até segunda-feira.

**O que fazer:** mostre sempre a hora do último dado ao lado do valor. Passados três envios sem notícia, troque o número por "sem notícia desde" e avise alguém.
