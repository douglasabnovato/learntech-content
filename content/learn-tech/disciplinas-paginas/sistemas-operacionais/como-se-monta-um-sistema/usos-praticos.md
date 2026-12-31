# Como se monta um sistema: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Um núcleo com prova
O seL4 é um núcleo mínimo. Em **2009**, a equipe anunciou uma prova, conferida por computador, de que o programa faz o que a descrição dele manda. São cerca de **10 mil linhas** de código e umas **500 mil** de prova.

Dá para entender por que o núcleo é pequeno: ninguém provaria milhões de linhas assim. A página do projeto lista quem usa, e entre os casos há um **helicóptero sem piloto**, protegido contra invasões.

**Fontes:** [seL4, Wikipédia](https://en.wikipedia.org/wiki/SeL4) e [quem usa o seL4](https://sel4.systems/use.html), em inglês

## 2. A estufa da escola
**Exemplo nosso.** Uma turma pôs um computador comum para ligar a água da estufa. Uma atualização o reiniciou num feriado, e as plantas secaram. Trocaram por uma placa pequena, sem sistema, que só faz isso. O computador ficou com o gráfico.

## 3. Quem espera o quê
**Exemplo nosso.** Uma gráfica media "trabalhos por dia" e estava orgulhosa. Quem esperava no balcão, não: um cartão de cinco minutos ficava atrás de um livro de três horas. Criaram uma máquina só para serviços curtos. O total do dia caiu um pouco, e as queixas acabaram.
