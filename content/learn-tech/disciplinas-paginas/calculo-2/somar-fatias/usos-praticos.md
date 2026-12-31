# Somar fatias: usos práticos

A fonte foi lida em 29/12/2026.

## 1. As leituras vêm em fatias
O NumPy, biblioteca de contas do Python, tem a função `trapezoid`. Ela recebe leituras e devolve a integral aproximada, com fatias em forma de trapézio: em vez de escolher a altura da esquerda ou da direita, usa a média das duas. Com as leituras 1, 2 e 3, devolve 4.

O cuidado está na largura. Se você não disser nada, ela supõe que as leituras estão separadas por **1**. Se o sensor mede a cada 10 segundos e ninguém avisou a função, o total sai dez vezes menor, sem erro na tela.

**Fonte:** manual do NumPy, [numpy.trapezoid](https://numpy.org/doc/stable/reference/generated/numpy.trapezoid.html), em inglês. O caso do sensor é nosso.

## 2. O pico assusta, e a base custa
**Exemplo nosso.** Um site usa 5 máquinas o dia todo. Das 20h às 22h, liga mais 40. O gráfico tem uma torre, e a reunião só falou dela.

A conta vem pela área. A base são 5 máquinas por 24 horas: 120 máquinas-hora. A torre são 40 por 2 horas: 80. A parte baixa e comprida custa mais. Desligar uma máquina da base economiza 24 por dia.

## 3. O sensor que ficou mudo
**Exemplo nosso.** Um medidor de vazão marcava 12 litros por minuto, ficou 20 minutos sem responder e voltou marcando 18. Quanto passou nesse tempo?

Contar zero é o pior palpite. Repetir a última leitura dá 240 litros. Usar a média das duas, 15, dá 300. Nenhum é medida: é uma fatia inventada. O relatório tem de dizer qual regra foi usada e quantos minutos faltaram.
