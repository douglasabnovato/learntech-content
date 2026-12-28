# O programa rodou. Está certo?: usos práticos

A fonte foi lida em 26/12/2026.

## 1. A planilha que esqueceu países
Em 2010, dois economistas publicaram um estudo sobre dívida e crescimento. Para os países com dívida acima de 90% do que produzem em um ano, a média de crescimento publicada era de −0,1%.

Em 2013, outros três pesquisadores refizeram a conta e chegaram a 2,2%. A fórmula da planilha deixava países de fora da média, e os autores reconheceram esse erro. Não era a única diferença: a crítica também apontou dados que não entraram e o jeito de fazer a média.

É parente do erro dos juízes, que não somava a primeira nota. A planilha não avisa. O teste que acha é pequeno: conte quantas linhas entraram na conta e compare com quantas existem.

**Fonte:** [Wikipédia em inglês, Growth in a Time of Debt](https://en.wikipedia.org/wiki/Growth_in_a_Time_of_Debt)

## 2. A pergunta da revisão de código
**Exemplo nosso.** Uma pessoa da equipe manda uma função que calcula o desconto e escreve: "testei, funciona". Quem revisa pergunta: "com que caso você testou?".

A resposta era uma compra de R$ 100 com 10%. Faltava a compra sem desconto, a de um centavo e a de 100%. Os três casos cabem em três linhas, e ficam guardados junto com a função.

## 3. O chamado que diz "não funciona"
**Exemplo nosso.** Um cliente escreve: "o relatório não funciona". Quem atende não abre o código ainda. Procura o **menor** caso que falha: qual cliente, qual mês, qual botão?

O relatório de janeiro sai, e o de fevereiro, não. Com um cliente só, falha também. Agora o chamado cabe numa frase, e quem for consertar já começa perto do erro.
