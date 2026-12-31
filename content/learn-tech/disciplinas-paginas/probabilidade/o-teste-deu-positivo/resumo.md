# O teste deu positivo

Imagine um teste, com números inventados. Ele acerta 90% dos doentes e só dá alarme falso em 5% dos saudáveis. O de alguém deu positivo. A chance de essa pessoa ter a doença é… 15%. O teste não é ruim. A doença é que é rara.

**Antes de começar:** a chance condicional, do [capítulo 2](/disciplinas/probabilidade/sabendo-disso-muda).

## A ideia central: a ordem importa
"Doente, dado que deu positivo" e "positivo, dado que está doente" são perguntas diferentes. A segunda está na bula. A primeira é a que interessa a você. Ligar uma à outra é a **regra de Bayes**, e ela precisa de um terceiro número: **quantos têm a doença antes do teste**.

## Exemplo completo: conte pessoas, e não porcentagens
Números inventados. Dez mil pessoas fazem o teste, e 1% tem a doença.

| \ | Doentes | Saudáveis | Total |
|---|---|---|---|
| pessoas | 100 | 9.900 | 10.000 |
| **deu positivo** | 90 | 495 | **585** |
| deu negativo | 10 | 9.405 | 9.415 |

Dos 585 positivos, 90 estão doentes: 90 ÷ 585 = **15,4%**.

São poucos doentes, e quase todos dão positivo. São muitos saudáveis, e um pedaço pequeno de muito é muito.

E o negativo? 10 em 9.415: **0,1%** de estar doente. Para afastar a suspeita, este teste é ótimo.

Em fórmula, com o que se sabia **antes**:

> antes × acerto ÷ (antes × acerto + (1 − antes) × alarme falso)

A [demonstração](/laboratorio/o-teste-deu-positivo) deixa você mudar quantos têm a doença, o alarme falso e o número de positivos seguidos.

## A conta de novo
O segundo teste não começa em 1%: começa em 15,4%. Se for **independente** do primeiro e também der positivo, vai a **76,6%**. Cada indício atualiza o anterior.

"Independente" pede cuidado. Se algo no seu corpo engana o teste, engana duas vezes. Por isso se confirma com um exame de **outro tipo**.

E se o teste é feito só em quem tem sintomas, dos quais 20% estão doentes? O mesmo positivo vale **81,8%**. O número que muda tudo não está no aparelho: está em quem entrou na fila.

Esquecer esse número tem nome: [falácia da taxa-base](https://en.wikipedia.org/wiki/Base_rate_fallacy). Este capítulo ensina a conta. Para um resultado seu, quem interpreta é o profissional de saúde.

## Passo a passo: Bayes sem fórmula
1. Imagine 10 mil casos.
2. Separe os que têm e os que não têm, **antes** do teste.
3. Aplique o acerto nos que têm.
4. Aplique o alarme falso nos que não têm.
5. Olhe só a linha do que você viu.
6. Divida.
7. Pergunte: esses 10 mil se parecem com o meu caso?

## Para fazer hoje
Pense num alerta que você recebe sempre. De cada 100, quantos eram verdade?
