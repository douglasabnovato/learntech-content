# O circuito leva tempo: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O que passa de 3,3 volts
Os pinos do Raspberry Pi trabalham com **3,3 volts**. O manual avisa, em destaque, que eles **não toleram 5 volts**.

É a tabela de níveis do capítulo, na vida real. Um sensor de 5 volts diz "1" de um jeito que o pino não aceita, e aqui o problema vai além do engano: a peça pode estragar. Entre os dois vai um conversor de nível. Leia o manual das duas pontas antes de encostar os fios.

**Fonte:** [Raspberry Pi, documentação do computador](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html), em inglês. O caso do sensor é nosso.

## 2. O preço que piscava
**Exemplo nosso.** Uma tela trocava o preço antigo pelo novo, e por um instante mostrava R$ 0,00. Ela apagava um valor antes de ter o outro. Passaram a esperar o novo chegar para só então trocar. É o conserto do capítulo: ligar o novo antes de desligar o velho.

## 3. Meio dia ganho em nada
**Exemplo nosso.** Um relatório levava 40 segundos, e 36 eram de uma consulta. A equipe passou meio dia melhorando a montagem da página, de 4 para 2 segundos. Ninguém notou. Depois mediram, acharam a consulta e baixaram para 5.
