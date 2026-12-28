# Quanto vale um nove

"99% no ar" soa quase perfeito. São mais de **sete horas** fora por mês. Se forem às três da manhã, ninguém nota. Se forem no almoço de sábado, a lanchonete perde o mês. Este capítulo traduz porcentagem em minutos, e minutos em acordo.

**Antes de começar:** incidente, do [capítulo 3](/disciplinas/introducao-a-analise-de-sistemas/a-impressora-parou-de-novo).

## A ideia central: prometa menos que o perfeito, por escrito

| No ar | Parada em 30 dias |
|---|---|
| 99% | 432 minutos (7,2 horas) |
| 99,9% | 43,2 minutos |
| 99,99% | 4,32 minutos |

Cada nove a mais corta a parada por dez, e costuma custar **muito** mais. Com 4 minutos por mês, nenhum humano acorda, entende e conserta a tempo: tudo precisa ser automático.

Três palavras para não confundir:

| \ | O que é | Exemplo |
|---|---|---|
| **medida** (SLI) | o número observado | 99,93% dos pedidos deram certo |
| **objetivo** (SLO) | a meta da equipe | 99,9% |
| **acordo** (SLA) | a promessa ao cliente, com [consequência](https://sre.google/sre-book/service-level-objectives/) | abaixo de 99,5%, desconto |

O objetivo é mais apertado que o acordo. Assim, você percebe antes de dever.

## Exemplo completo: a corrente
Os números são inventados, para o exercício. Para vender, o pedido precisa do site (99,9%), do banco (99,9%) **e** do serviço de pagamento (99,5%).

> 0,999 × 0,999 × 0,995 = **99,3%**

São **5 horas** por mês, piores que as de qualquer peça sozinha. Você não pode prometer 99,9% apoiado em algo que promete 99,5%.

E o contrário? Dois servidores de 99%, e basta um:

> 1 − 0,01 × 0,01 = **99,99%**

Muito melhor, **se** falharem por motivos diferentes. Os dois na mesma tomada caem juntos, e a conta não vale.

## Consertar rápido ou falhar menos?
Uma falha a cada 720 horas, com 4 horas para consertar: 720 ÷ 724 = 99,45%.

| Mudança | No ar |
|---|---|
| falhar metade das vezes | 99,72% |
| consertar em 1 hora | **99,86%** |

Neste caso, um bom aviso e um jeito fácil de voltar atrás valeram mais que evitar metade das falhas.

A [demonstração](/laboratorio/quanto-vale-um-nove) mostra os minutos de cada nove, a corrente que enfraquece a cada peça, a máquina reserva e o tempo de conserto.

## Gastar a margem
Se o objetivo é 99,9%, sobram 43 minutos por mês para falhar. É uma [margem para gastar](https://sre.google/sre-book/embracing-risk/). Sobrou? Lance coisas novas. Acabou? Pare de lançar e cuide da firmeza. A briga entre "quero lançar" e "não mexe" vira uma conta.

## Passo a passo: escrever um nível de serviço
1. O que a pessoa sente? "Consegue pedir", e não "o servidor responde".
2. Meça do lado dela.
3. Diga o horário que conta e o que fica de fora, como a manutenção avisada.
4. Olhe três meses de medidas antes de prometer.
5. Escreva o objetivo e, mais frouxo, o acordo.
6. Diga o que acontece quando não se cumpre.

## Para fazer hoje
Liste os serviços de fora de que o seu projeto depende. Multiplique o que eles prometem.
