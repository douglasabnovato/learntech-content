# Deixe recado: usos práticos

A fonte foi lida em 27/12/2026.

## 1. Trinta segundos para terminar
Na fila da Amazon, a SQS, quem pega um recado o esconde dos outros por **30 segundos**, se nada for mudado. Terminou? Apague. Não apagou a tempo? Ele reaparece, e outro o pega. O prazo pode ir a 12 horas, e dá para renová-lo no meio do trabalho.

O recado que sempre falha tem saída própria. Você escolhe quantas vezes ele pode ser recebido; depois disso, ele vai para uma **fila à parte**, onde uma pessoa olha. A página avisa: com o número em 1, uma falha à toa já tira o recado do caminho.

**Fonte:** [AWS, o prazo na fila](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) e [a fila dos que falharam](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html), em inglês

## 2. O certificado que travava a tela
**Exemplo nosso.** Ao terminar o curso, a pessoa esperava doze segundos pelo PDF. Ninguém precisa dele naquele instante. O pedido foi para uma fila, a tela diz "enviamos por e-mail em instantes", e a pessoa segue a vida.

## 3. A fila que ninguém media
**Exemplo nosso.** Os avisos saíam com seis horas de atraso, e nenhum erro aparecia. A fila crescia desde segunda. Agora há um alarme para a **idade** do recado mais velho: passou de dez minutos, alguém é avisado.
