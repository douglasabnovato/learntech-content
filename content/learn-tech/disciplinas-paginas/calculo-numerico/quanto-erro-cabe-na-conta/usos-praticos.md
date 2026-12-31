# Quanto erro cabe na conta: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A variância que saiu negativa
Variância é uma média de quadrados: nunca é negativa. A de 4, 7, 13 e 16, dividindo por 3, que é um a menos que o número de medidas, é 30. Some um bilhão a cada número: eles só andaram juntos, e a variância continua 30. A página refaz a conta com a fórmula curta, a que subtrai dois totais enormes, e o computador responde −170,67. Com cem milhões, 29,33.

É o caminhão deste capítulo: dois números gigantes, quase iguais, e uma subtração. A mesma página mostra um método, de Welford, que vai corrigindo a média a cada valor e sofre bem menos com isso.

**Fonte:** Wikipedia, [Algorithms for calculating variance](https://en.wikipedia.org/wiki/Algorithms_for_calculating_variance), em inglês. Refizemos as contas.

## 2. O lucro que ninguém sabe se houve
**Exemplo nosso.** Uma loja estima 1.000.000 de receita e 980.000 de custo, cada um com até 1% de erro. O lucro é 20.000. Mas os erros absolutos se somam: 10.000 mais 9.800.

O lucro é 20.000, com 19.800 para mais ou para menos. Pode ser quase zero, e pode ser o dobro. Melhorar as duas estimativas adianta mais que discutir o lucro com duas casas.

## 3. O relógio de corrida que treme
**Exemplo nosso.** Um relógio com GPS erra cada posição em até 5 metros. A distância entre duas posições pode errar 10. Em 1 segundo, quem corre andou 3 metros: 3, com 10 de erro. A velocidade na tela pula.

Em 1 minuto, foram 180 metros, com os mesmos 10 de erro: 5,6%. Não é preciso um sensor melhor. Basta calcular a velocidade num trecho maior.

