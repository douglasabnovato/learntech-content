# O estado combinado: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Cada um escreve no seu lado
O manual da Amazon chama a cópia do estado de sombra do aparelho. Ele pede que o aparelho escreva só no estado relatado, e os aplicativos, só no desejado. Se os dois escrevem no mesmo lugar, ninguém sabe quem tem razão.

**O que fazer:** no seu banco de dados, crie duas colunas, pedido e estado. Escreva ao lado de cada uma quem pode mudá-la.

**Fonte:** [AWS, sombra do aparelho](https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html)
## 2. A plataforma que mudou de mãos
O Xively aparece em muito curso de IoT. Ele passou de dono em dono, e hoje o endereço dele leva a outra página.

**O que fazer:** aprenda as seis peças, que valem para qualquer plataforma, e não só os botões de uma. Antes de assinar, exporte seus dados uma vez, de verdade, e abra o arquivo. Se não der, você já sabe o preço de sair.

**Fonte:** [Wikipédia em inglês, *Xively*](https://en.wikipedia.org/wiki/Xively)
## 3. O ar-condicionado do escritório
**Exemplo nosso:** o aplicativo mostra 23 assim que alguém toca. O aparelho estava em manutenção e recusou. Três pessoas abriram chamado, porque a tela dizia uma coisa e a sala, outra.

**O que fazer:** mostre três palavras na tela: aguardando, feito e recusado. Cada uma evita um telefonema.
