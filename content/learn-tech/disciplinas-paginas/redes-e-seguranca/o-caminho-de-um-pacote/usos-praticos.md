# O caminho de um pacote: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A rede pequena demais na nuvem
Uma equipe cria uma rede na Amazon para 14 servidores. Pela conta do capítulo, um `/28` serve: são 16 combinações, menos duas. No 12º servidor, a criação falha.

A documentação explica: em cada rede, a Amazon guarda cinco endereços, os quatro primeiros e o último. Um deles é do roteador, e outro, do DNS. Sobram 11. A conta da máscara continua certa. O que muda é o que a empresa reserva. Antes de escolher o tamanho, leia essa página e deixe folga para crescer.

**Fonte:** [Amazon, tamanho das redes, em inglês](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)

## 2. O computador que escolheu o próprio endereço
Um computador do escritório está conectado ao Wi-Fi e não abre nada. O endereço dele é `169.254.31.7`.

A Microsoft descreve o que houve: o Windows pediu um endereço, ninguém respondeu, e ele escolheu um sozinho nessa faixa. Com ele, o computador só fala com vizinhos na mesma situação, e não com a internet. Então não perca tempo com o site nem com o navegador. Procure quem distribui os endereços: em geral, o roteador.

**Fonte:** [Microsoft, endereço automático sem DHCP, em inglês](https://learn.microsoft.com/en-us/windows-server/troubleshoot/how-to-use-automatic-tcpip-addressing-without-a-dh)

## 3. Um número por pacote
**Exemplo nosso.** Um sensor manda a temperatura a cada segundo, um número por pacote. São 2 bytes de dado e 58 de etiqueta. Com 300 sensores, a rede antiga do galpão ficou cheia de etiquetas.

A equipe juntou 60 medidas num pacote só. Antes, cada sensor gastava 3.600 bytes por minuto. Depois, 178. O preço é a demora: agora o número chega com até um minuto de atraso. Para a temperatura do galpão, serve. Para o alarme de incêndio, não, e ele continuou mandando na hora.
