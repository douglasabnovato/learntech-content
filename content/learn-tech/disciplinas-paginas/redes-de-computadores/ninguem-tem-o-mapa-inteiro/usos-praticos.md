# Ninguém tem o mapa inteiro: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A manhã em que o caminho errado ganhou
Em 24 de junho de 2019, um provedor pequeno dos Estados Unidos anunciou faixas **mais específicas** que as verdadeiras. Uma faixa `/20` da Cloudflare virou duas `/21`. O anúncio passou por um cliente e chegou a uma operadora enorme, que o repassou ao mundo.

A regra deste capítulo fez o resto: a mais específica ganha. A Cloudflare conta que, no pior momento, perdeu cerca de **15%** do tráfego. Um limite de anúncios por vizinho, ou a conferência de quem é o dono da faixa, teria barrado.

**Fonte:** [Cloudflare, o desvio de rotas de 2019](https://blog.cloudflare.com/how-verizon-and-a-bgp-optimizer-knocked-large-parts-of-the-internet-offline-today/), em inglês

## 2. Duas redes com o mesmo endereço
**Exemplo nosso.** A empresa liga o escritório à nuvem, e nada conversa. Os dois lados usam `192.168.0.0/24`. Para o computador, o servidor da nuvem parece estar na mesa ao lado, e o pacote nem sai. Foi preciso mudar a faixa de um deles.

## 3. A VPN que derruba a internet
**Exemplo nosso.** Ao ligar a VPN, os sites param. A tabela mostra o motivo: ela pôs uma nova linha para "todo o resto", e a empresa não deixa passar. A equipe trocou por uma linha só para a faixa da empresa.
