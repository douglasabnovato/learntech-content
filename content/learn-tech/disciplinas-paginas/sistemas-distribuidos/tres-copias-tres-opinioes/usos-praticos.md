# Três cópias, três opiniões: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O banco que deixa você escolher a cada leitura
No DynamoDB, da Amazon, toda leitura é "eventual" se você não disser nada: ela pode não mostrar uma gravação que acabou de terminar. Repita pouco depois, e a nova aparece.

Quem precisa da última liga uma opção, `ConsistentRead`, e paga o **dobro**. A escolha é por pedido, e não do sistema inteiro. E há um limite: em alguns índices, a leitura forte nem existe. Vale ler essa página antes de desenhar as tabelas.

**Fonte:** [AWS, leituras no DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html), em inglês

## 2. "Salvei e não apareceu"
**Exemplo nosso.** O site gravava no banco principal e lia de uma cópia. Quem mudava o próprio nome via o antigo e salvava de novo, três vezes. O conserto: por dez segundos depois de gravar, aquela pessoa lê do principal. As outras continuam na cópia.

## 3. Os dois últimos ingressos
**Exemplo nosso.** A página dizia "restam 2" com um minuto de atraso, e tudo bem. O erro era confiar nesse número para vender. Agora a página pode estar velha, e a compra confere no banco principal antes de cobrar.
