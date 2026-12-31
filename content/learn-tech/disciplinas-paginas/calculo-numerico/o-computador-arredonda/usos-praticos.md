# O computador arredonda: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O índice que derretia sem ninguém vender
Em janeiro de 1982, a bolsa de Vancouver, no Canadá, criou um índice que começou em 1.000. Ele era refeito cerca de 3.000 vezes por dia. Cada vez, o número era **cortado** na terceira casa. Nas contas da página, isso tirava perto de 25 pontos por mês.

Em novembro de 1983, o índice fechou uma sexta-feira em 524,811. Corrigiram a conta no fim de semana, e ele passou a 1.098,892.

A nossa conferência: um corte tira, em média, meio milésimo. Em 3.000 cortes, é 1,5 ponto por dia, e em 20 dias úteis, 30. É a mesma ordem de grandeza. O arredondamento erra para os dois lados, e muito se cancela. O corte erra sempre para o mesmo.

**Fonte:** Wikipedia, [Vancouver Stock Exchange](https://en.wikipedia.org/wiki/Vancouver_Stock_Exchange), em inglês.

## 2. O centavo que sobra
**Exemplo nosso.** Três pessoas dividem 100 reais. O sistema cobra 33,33 de cada uma e recebe 99,99. No fim do mês, o caixa não fecha.

Trabalhe em centavos inteiros: 10.000 centavos por 3 dão 3.333, com resto 1. O resto não é erro, é um dado. Escreva a regra: a primeira pessoa paga 33,34. O total volta a 100, e ninguém procura defeito onde não há.

## 3. O laço que passou do ponto
**Exemplo nosso.** Uma animação soma 0,1 a cada quadro e para quando o valor for **igual** a 1. Ela nunca para. Na décima soma, o valor é 0,9999999999999999, e na seguinte já passou de 1.

Há dois consertos. Pare quando o valor for maior ou igual a 1 menos uma folga. Ou, melhor, conte os quadros com um inteiro, de 0 a 10, e divida por 10 só na hora de desenhar. O inteiro não erra.

