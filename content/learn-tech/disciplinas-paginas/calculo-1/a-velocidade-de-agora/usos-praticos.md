# A velocidade de agora: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Duas contas para a mesma pressa
O Prometheus, um programa que vigia servidores, guarda medidas ao longo do tempo. Para um contador, a função `irate` calcula a velocidade com os **dois últimos** pontos: é a inclinação entre vizinhos, do começo deste capítulo. Ela é boa para ver um pico, e treme muito.

Para medidas que sobem e descem, como a temperatura, há `deriv`. Ela passa a melhor reta pelos pontos do período e devolve a inclinação dessa reta. Treme menos, e conta a novidade mais tarde. As duas respostas são por segundo.

**Fonte:** manual do Prometheus, [funções de consulta](https://prometheus.io/docs/prometheus/latest/querying/functions/), em inglês. A comparação entre as duas é nossa.

## 2. O disco mais cheio podia esperar
**Exemplo nosso.** Dois discos de 500 GB. O primeiro está 80% cheio, e o alerta tocou. O segundo está com 60%, e ninguém olhou.

O primeiro enche 2 GB por dia: os 100 GB que sobram duram 50 dias. O segundo enche 20 GB por dia: os 200 GB que sobram duram 10. O valor diz onde se está. A derivada diz quando acaba.

## 3. O gráfico que subia e a notícia ruim
**Exemplo nosso.** O total de usuários de um aplicativo, por semana: 1.000, 1.400, 1.700, 1.900 e 2.000. O gráfico só sobe, e a reunião comemorou.

Os usuários **novos** por semana: 400, 300, 200 e 100. No mesmo ritmo, na semana seguinte não entra ninguém. O total sobe, a velocidade cai, e as duas coisas são verdade.
