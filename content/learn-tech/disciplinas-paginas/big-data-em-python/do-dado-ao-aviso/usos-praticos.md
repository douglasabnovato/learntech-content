# Do dado ao aviso: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Perdeu para a semana passada
O Google Flu Trends estimava a gripe pelas buscas. Um estudo de 2022 comparou as previsões dele com um palpite sem graça: repetir o último número conhecido. O palpite errou em média 0,20 ponto, e o sistema, 0,38.

**O que fazer:** antes de mostrar um modelo, mostre o palpite mais simples: igual a ontem, igual à média, ninguém tem. Se o modelo não ganhar dele, não use o modelo.

**Fonte:** [Wikipédia em inglês, *Google Flu Trends*](https://en.wikipedia.org/wiki/Google_Flu_Trends)
## 2. Acertar 76% do puro acaso
O manual do scikit-learn fez um teste com respostas sorteadas, em que o certo seria acertar perto de metade. Mesmo assim, o modelo acertou 76%. O erro foi escolher as colunas olhando todos os dados, inclusive os do teste, antes de separar. Separando primeiro, o acerto caiu para 50%.

É a mesma regra da companhia: a casa que ajudou a escolher não serve de prova.

**O que fazer:** separe os dados do teste antes de qualquer escolha, até a das colunas. Se um resultado parecer bom demais, sorteie as respostas e rode de novo: se ele continuar bom, há vazamento de informação.

**Fonte:** [scikit-learn, enganos comuns](https://scikit-learn.org/stable/common_pitfalls.html)
## 3. O e-mail que sumiu
**Exemplo nosso:** o filtro de uma empresa dá a cada mensagem uma nota de suspeita e barra a partir de um corte. Num dia, prendeu o pedido de um cliente grande. Um spam que passa incomoda alguns segundos; um pedido preso custa uma venda.

**O que fazer:** escreva os dois erros e ponha um valor em cada um. Se o caro for barrar o que é bom, suba o corte e deixe passar mais spam. E olhe a pasta dos barrados todo dia.
