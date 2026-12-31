# A reta que faz conta de cabeça: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Uma regra de 1494
"Divida 72 pela taxa, e terá os anos até dobrar." A regra já está num livro de Luca Pacioli, impresso em Veneza em 1494, sem explicação. A explicação é a deste capítulo: ln(2) é 0,693, e ln(1 + x) é perto de x.

Então, por que 72? Porque se divide bem por 2, 3, 4, 6, 8, 9 e 12, e porque acerta nas taxas de 6% a 10%. A 8% ao ano, 72 ÷ 8 = 9 anos, e a conta exata dá 9,01. Para taxas pequenas, perto de 2%, o 70 é melhor: 70 ÷ 2 = 35 anos, e a conta exata dá 35,00.

**Fonte:** Wikipédia, em inglês: [regra do 72](https://en.wikipedia.org/wiki/Rule_of_72). As duas contas exatas são nossas.

## 2. O reajuste que entrou duas vezes
**Exemplo nosso.** Um contrato sobe 3% por ano, durante 4 anos. De cabeça: perto de 12%. O sistema mostrou 26,7%.

A conta exata é 1,03⁴, que dá 1,126: 12,6% a mais. O sistema tinha aplicado cada reajuste duas vezes, e 1,03⁸ dá 1,267: 26,7% a mais. A estimativa não achou o valor certo. Ela achou o erro, e era para isso que servia.

## 3. A bola que atravessa a parede
**Exemplo nosso.** Num jogo, a bola anda a 20 metros por segundo, e a tela muda 60 vezes por segundo. A cada quadro, ela dá um pulo reto de 33 centímetros. A parede tem 10. Num quadro, a bola está antes; no seguinte, depois. O jogo nunca viu a batida.

O passo é grande demais para a reta. Para não pular 10 centímetros, seriam 200 contas por segundo, ou uma conta que olhe o caminho inteiro entre dois quadros.
