# Desfazer as regras: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O programa que integra por partes
O SymPy é uma biblioteca de Python que faz contas com letras. O manual dela mostra a integral de `x² · exp(x) · cos(x)` pedida numa linha só, e comenta que integrais assim também saem à mão, repetindo a integração por partes.

A resposta vem comprida, e talvez numa forma diferente da sua. Não compare as duas letra por letra. Derive a resposta, ou ponha um número nas duas formas e olhe se a diferença é sempre a mesma.

**Fonte:** manual do SymPy, [integrais](https://docs.sympy.org/latest/modules/integrals/integrals.html), em inglês. O jeito de conferir é nosso.

## 2. A conta de luz de 180
**Exemplo nosso.** Um forno de 2 quilowatts fica ligado por 1,5 hora. Gasta 3 quilowatts-hora. Alguém passou o programa para minutos, trocou as pontas para 0 e 90 e esqueceu o resto. O relatório disse 180.

É uma substituição pela metade. Ao trocar horas por minutos, as pontas mudam, e a **largura da fatia** também: cada minuto é 1/60 de hora. Dividindo por 60, volta o 3.

## 3. A espera média que saiu baixa
**Exemplo nosso.** Num balcão, a espera segue uma exponencial de média 5 minutos. O programa que confere a média somou x vezes a densidade, e parou em 10 minutos. Deu 2,97.

Por partes, o que se acumula até 10 é 5 menos 15 vezes exp(−2). Falta justamente a parte de quem espera mais de 10 minutos. São só 13,5% das pessoas, mas elas trazem os números grandes. Cortar a ponta da conta corta a reclamação.
