# Distância não tem sinal: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O computador que não acha 0,3
Em Python, `0.1 + 0.2 == 0.3` dá falso: os decimais são guardados com um erro minúsculo. Por isso, não se pergunta se dois números quebrados são iguais. Pergunta-se se estão **perto**.

A biblioteca do Python tem a função `math.isclose`, que faz a conta deste capítulo: a distância entre os dois é menor ou igual a uma folga? Por padrão, a folga é um bilionésimo do maior dos dois, sem olhar o sinal. O manual avisa de uma armadilha: contra o zero, essa folga também encolhe, e nenhum outro número passa. Nesse caso, é preciso dar uma folga fixa.

**Fonte:** manual do Python, [math.isclose](https://docs.python.org/3/library/math.html#math.isclose), em inglês.

## 2. O alarme do freezer que nunca tocava
**Exemplo nosso.** O freezer deve ficar entre −25 e −15 graus. O programa avisava quando a temperatura fosse "menor que −25 **e** maior que −15". Número nenhum é as duas coisas, e o alarme nunca tocou.

"Fora da faixa" são dois pedaços, e pede **ou**. Escrito com distância, não há como errar: o meio é −20, e o alarme toca se |t + 20| > 5.

## 3. Até 100 inclui o 100?
**Exemplo nosso.** Uma loja anunciou "frete grátis acima de 100 reais". Um pedido deu exatamente 100,00. O site cobrou o frete, e o cartaz da loja dizia "a partir de 100".

A diferença entre `>` e `≥` é um ponto na reta. Na loja, é um cliente irritado por dia. Antes de programar, teste a ponta: 99,99, 100,00 e 100,01.
