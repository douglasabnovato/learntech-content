# Cada conversa, um protocolo: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Quando não dá para passar pelo meio
O DDS publica e assina sem intermediário. Entre os usos dele estão controle de tráfego aéreo, veículos autônomos e aparelhos médicos: lugares em que a troca é em tempo real.

**O que fazer:** pergunte o que acontece se a mensagem atrasar um segundo. Se a resposta for "nada", você não precisa disso, e um intermediário é mais simples de cuidar.

**Fonte:** [Wikipédia em inglês, *Data Distribution Service*](https://en.wikipedia.org/wiki/Data_Distribution_Service)
## 2. As máquinas de marcas diferentes
Dentro da fábrica, máquinas de fabricantes diferentes conversam por padrões próprios da indústria, como o OPC UA.

**O que fazer:** antes de comprar uma máquina, pergunte por qual padrão ela entrega os dados. Um conversor para cada marca custa caro, e alguém tem de cuidar dele. Para levar os dados para fora, o MQTT pode entrar depois.

**Fonte:** [Wikipédia em inglês, *OPC Unified Architecture*](https://en.wikipedia.org/wiki/OPC_Unified_Architecture)
## 3. O brinco da vaca
**Exemplo nosso:** o brinco fala com uma antena no curral por rádio de curto alcance. A antena manda para a sede por LoRa. A sede publica por MQTT. São três trechos e três escolhas.

**O que fazer:** desenhe o caminho do recado e corte-o em trechos. Escolha o meio de cada um pela distância e pela pilha daquele trecho.
