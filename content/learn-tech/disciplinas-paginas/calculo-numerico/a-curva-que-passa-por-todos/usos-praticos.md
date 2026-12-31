# A curva que passa por todos: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O buraco na série de temperaturas
O pandas, biblioteca de tabelas do Python, preenche valores que faltam. O método padrão é a reta, e o manual avisa: ele ignora o índice, e trata os valores como igualmente espaçados.

Um exemplo nosso: 20 graus às 8h, nada às 9h, 28 às 12h. Pela posição, o que falta fica no meio: 24. Pelo relógio, passou só um quarto do tempo: **22**. O manual também separa preencher **entre** valores de preencher **fora** deles. Um é interpolar. O outro é extrapolar.

**Fonte:** manual do pandas, [DataFrame.interpolate](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.interpolate.html), em inglês.

## 2. A porta que atravessou a parede
**Exemplo nosso.** Numa animação, a porta fica em 0 nos instantes 0 e 1, e em 10 nos instantes 2 e 3. Alguém passou um só polinômio pelos quatro pontos.

No instante 0,5, a porta está em −2,5, dentro da parede. No 2,5, em 12,5, longe do batente. Passa por todos os pontos, e está errada entre eles. Emende pedaços simples: parada, uma subida, parada.

## 3. A parábola que previu demais
**Exemplo nosso.** Uma loja vendeu 10, 12 e 17 unidades em janeiro, fevereiro e março. Uma parábola passa pelos três pontos, sem erro nenhum. Ela diz 25 para abril e **197** para dezembro.

Abril já é aposta, e dezembro é fantasia. Três pontos sempre cabem numa parábola: caber não prova nada. Dentro do trecho, ela ajuda. Fora, quem manda é o termo de maior grau.

