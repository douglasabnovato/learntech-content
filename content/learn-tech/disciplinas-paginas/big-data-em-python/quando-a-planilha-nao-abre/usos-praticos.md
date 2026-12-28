# Quando a planilha não abre: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Jogar fora antes de guardar
O maior acelerador de partículas do mundo tem uns 150 milhões de sensores, que medem 40 milhões de vezes por segundo. Ninguém guarda isso tudo. Mais de 99,99995% é descartado na hora, e ainda assim sobravam 25 petabytes por ano, na conta de 2012.

É a terceira pergunta do Davi, em outra escala: precisa de tudo?

**O que fazer:** antes de pedir mais disco, escreva que parte do dado muda alguma decisão. Meça quanto sobra se só ela ficar.

**Fonte:** [Wikipédia em inglês, *Big data*](https://en.wikipedia.org/wiki/Big_data)
## 2. O nome repetido um milhão de vezes
O manual do pandas mostra uma tabela em que a coluna de nomes tem poucos valores, repetidos muitas vezes. Guardando cada nome uma vez só e usando números no lugar, e encurtando também os outros números, a tabela inteira caiu para 42% do tamanho na memória, pela conta que a página mostra.

**O que fazer:** procure no seu arquivo as colunas de texto com poucos valores diferentes, como cidade, estado ou situação. Troque o tipo delas antes de trocar de computador.

**Fonte:** [pandas, trabalhar com muitos dados](https://pandas.pydata.org/docs/user_guide/scale.html)
## 3. A escola e as presenças
**Exemplo nosso:** uma escola com 900 alunos e cinco aulas por dia quer "Big Data de presença". São 4.500 linhas por dia e 900 mil num ano de 200 dias. Cabe até numa folha de planilha, e sobra lugar.

**O que fazer:** faça a conta de linhas por ano na frente de quem pediu. Se couber numa máquina, ofereça um banco de dados comum e gaste o tempo na pergunta: que aluno está sumindo?
