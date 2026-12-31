# Quanto isso balança

Duas linhas de ônibus levam, em média, 10 minutos para chegar. A primeira leva sempre 10. A segunda leva 0 ou 20. A média é a mesma. Só uma delas faz você perder a entrevista.

**Antes de começar:** a média, do [capítulo 4](/disciplinas/probabilidade/quanto-da-em-media).

## A ideia central: distância da média
A **variância** é a média dos quadrados das distâncias até a média. O **desvio-padrão** é a raiz dela, e volta à unidade de antes: minutos, reais.

Por que o quadrado? Sem ele, os de cima cancelam os de baixo, e tudo dá zero.

## Exemplo completo: as duas linhas

| \ | Linha 1 | Linha 2 |
|---|---|---|
| valores | 10 | 0 ou 20 |
| média | 10 | 10 |
| distâncias ao quadrado | 0 | 100 e 100 |
| variância | **0** | **100** |
| desvio-padrão | 0 min | 10 min |

Para chegar às 9h, na linha 1 você sai com 10 minutos. Na 2, com 20. **Quem paga o balanço é a folga.** Isso vale para ônibus, estoque e prazo.

A [demonstração](/laboratorio/quanto-isso-balanca) aumenta o balanço de uma linha de ônibus, soma até cem tarefas e compara o pior caso com a curva normal.

## Somar balanços
Se são **independentes**, somam-se as variâncias, e **não** os desvios.

Cem tarefas, cada uma com desvio de 1 hora. O desvio do total não é 100 horas: é √100 = **10 horas**. Uns atrasos compensam outros.

E se forem ligadas? Todas dependem da mesma pessoa, que adoeceu. Aí todas atrasam juntas, e o desvio pode chegar às 100. A frase "espalhe para reduzir o risco" só funciona quando as partes não caem juntas.

Por isso o desvio da **média** de n medidas é o de uma dividido por √n. Quatro vezes mais medidas, metade do balanço. É a conta que volta no [capítulo 8](/disciplinas/probabilidade/somando-muitos).

## Medir a ligação
Quando duas medidas andam juntas, dá para medir o quanto. A **covariância** é a média do produto das duas distâncias até a média. Positiva: sobem juntas. Negativa: uma sobe, e a outra desce.

Quatro dias, igualmente prováveis, com números inventados:

| Dia | Calor (x) | Sorvetes (y) | distância de x | distância de y | produto |
|---|---|---|---|---|---|
| 1 | 1 | 2 | −1,5 | −2 | 3 |
| 2 | 2 | 3 | −0,5 | −1 | 0,5 |
| 3 | 3 | 5 | 0,5 | 1 | 0,5 |
| 4 | 4 | 6 | 1,5 | 2 | 3 |

A média dos produtos é 7 ÷ 4 = **1,75**. O número depende das unidades. Dividido pelos dois desvios, vira a **correlação**, que vai de −1 a 1. Aqui: **0,99**, quase uma reta.

Com ela se escreve a soma no caso geral: variância de x + y = as duas variâncias **mais duas vezes** a covariância. Aqui: 1,25 + 2,5 + 3,5 = 7,25, e não 3,75.

Dois cuidados:
- **correlação zero não é independência.** Se x vale −1, 0 ou 1, por igual, e y é x², a correlação é zero, e y depende totalmente de x. Ela só enxerga retas;
- **correlação não é causa.** Sorvete e afogamento sobem juntos no verão.

## Uma garantia para qualquer caso
Para o que nunca é negativo, como espera ou custo, há a desigualdade de **Markov**: a chance de passar de um valor é, no máximo, a média dividida por ele. Espera média de 10 minutos? Esperar 50 ou mais acontece, no máximo, em **20%** das vezes.

Aplicada ao quadrado da distância até a média, ela vira a de **Chebyshev**. Sem saber nada sobre o formato:

| Longe da média | No máximo |
|---|---|
| 2 desvios ou mais | 25% |
| 3 desvios ou mais | 11,1% |
| 5 desvios ou mais | 4% |

É o pior caso possível. Muitos formatos ficam bem abaixo disso. Mas é bom saber: "5 desvios não acontece nunca" não é garantido por conta nenhuma.

## Passo a passo: medir o balanço
1. Ache a média.
2. Distância de cada valor, ao quadrado.
3. Média disso, pesada pela chance. Raiz.
4. Leia na unidade: "10 minutos, mais ou menos 4".
5. Vai somar? Pergunte o que faria tudo atrasar junto.
6. Combine a folga pelo balanço, e não pela média.

## Para fazer hoje
Anote por cinco dias quanto leva o seu caminho. Qual é a média? E a folga que você precisa?
