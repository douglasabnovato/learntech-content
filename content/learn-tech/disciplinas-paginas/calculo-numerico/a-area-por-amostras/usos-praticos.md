# A área por amostras: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O que a função pronta promete
O SciPy tem Simpson pronto, para quando só há medidas. O manual diz quando ele é exato: com um número ímpar de leituras, igualmente espaçadas, acerta qualquer polinômio até grau 3. Se o espaço entre elas é desigual, só até grau 2.

É o que este capítulo conta, com uma novidade: o ganho de graça, do 2 para o 3, vem da simetria das leituras. Se o seu sensor às vezes atrasa, passe também os instantes, e não só os valores.

**Fonte:** manual do SciPy, [integrate.simpson](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.simpson.html), em inglês. O caso do sensor é nosso.

## 2. Quanto a geladeira gastou
**Exemplo nosso.** Um medidor anotou a potência a cada 10 minutos: 100, 160, 120, 100 e 100 watts. Quanta energia foi, nesses 40 minutos?

Cada intervalo é 1/6 de hora. O trapézio soma 50 + 160 + 120 + 100 + 50, que dá 480, e divide por 6: **80 watts-hora**. O pico de 160 pode ter durado um minuto ou dezenove. Só medir mais vezes responde.

## 3. O rio em quatro pedaços
**Exemplo nosso.** Um rio tem 8 metros de largura. A profundidade, a cada 2 metros: 0; 1,2; 1,8; 1 e 0. A água anda a 0,5 metro por segundo.

Pelo trapézio, a seção tem 8 metros quadrados, e passam 4 metros cúbicos por segundo. Por Simpson, a seção daria 8,27. O fundo não é reta nem parábola. A distância entre as duas respostas dá uma ideia do erro.
