# O plano que encosta: usos práticos

A fonte foi lida em 29/12/2026.

## 1. De onde vem o erro de uma área
O manual de estatística do NIST, o instituto de medidas dos Estados Unidos, chama isto de propagação do erro. A incerteza de um resultado sai das incertezas das medidas, e cada uma é multiplicada pela **derivada parcial** dela.

O exemplo de lá é a área de um retângulo. Se as duas medidas são independentes, some os **quadrados** das contribuições e tire a raiz. Num retângulo nosso, de 3 por 4 metros, com incerteza de 0,01 em cada lado, as contribuições são 0,03 e 0,04. O resultado é 0,05 metro quadrado.

A diferencial deste capítulo somaria as duas: 0,07. É o pior caso, com os dois erros para o mesmo lado.

**Fonte:** NIST, [propagação do erro](https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm), em inglês.

## 2. O milímetro que importa no copo
**Exemplo nosso.** Um copo reto tem 3 centímetros de raio e 12 de altura. A fábrica erra até 1 milímetro em cada medida. Qual delas vigiar?

Um milímetro no raio muda o volume em 22,6 mililitros. Um milímetro na altura, em 2,8. O raio pesa oito vezes mais. O melhor instrumento vai para o raio, e a altura pode ser medida com a régua.

## 3. O preço sobe, a venda cai, e o faturamento?
**Exemplo nosso.** Uma loja vende 300 peças por mês a 20 reais. O preço sobe 0,50 por mês, e as vendas caem 6 peças por mês. O faturamento sobe ou desce?

São dois caminhos, somados. O preço traz 0,50 vezes 300, ou 150 reais. A venda leva 6 vezes 20, ou 120. Por enquanto, sobe 30 reais por mês. A conta exata do primeiro mês dá 27, e a taxa continua caindo.
