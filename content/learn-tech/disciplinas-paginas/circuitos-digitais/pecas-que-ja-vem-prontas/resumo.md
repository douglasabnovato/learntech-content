# Peças que já vêm prontas

Ninguém monta um placar porta por porta. Há peças que comparam, somam em decimal, acendem os riscos e dividem um fio entre dez aparelhos sem briga. Este capítulo abre cinco delas. Quem sabe o que há dentro sabe também quando elas falham.

**Antes de começar:** o multiplexador e o decodificador, do [capítulo 3](/disciplinas/circuitos-digitais/uma-torneira-para-muitos-canos), e o quadro com "tanto faz", em [Portas que somam](/disciplinas/arquitetura-de-computadores/portas-que-somam).

## A ideia central: uma peça é uma promessa
Uma peça pronta diz o que entra, o que sai e o que **não pode** entrar. O "não pode" é a parte que se esquece. O placar promete de 0 a 9. O que ele mostra com 12 é problema seu.

## Qual é o maior?
Compare como se compara preço: da casa mais alta para a mais baixa. **A primeira diferente decide.** Com 4 bits, `0110` contra `0101`: as duas primeiras casas empatam; na terceira, 1 contra 0. O primeiro é maior, e a última casa nem importa.

Em portas, "A maior que B" é: a casa 3 ganha; ou a 3 empata e a 2 ganha; ou a 3 e a 2 empatam e a 1 ganha; e assim por diante. "Empata" é a porta **iguais**, o contrário da "diferentes", de [Sim, não, e, ou](/disciplinas/arquitetura-de-computadores/sim-nao-e-ou). "Iguais", para o número todo, é o E das quatro. São três saídas, maior, igual e menor, e só uma acende. Duas peças de 4 bits fazem uma de 8: a de cima decide, e só no empate pergunta à de baixo.

## Exemplo completo: somar em decimal
No **BCD**, cada algarismo decimal usa quatro bits: 47 é `0100 0111`. Não é o binário de 47, que é `101111` (a conversão está em [O mesmo número, com outra roupa](/disciplinas/logica-computacional/o-mesmo-numero-com-outra-roupa)). Gasta mais bits, e em troca cada casa vai direto ao placar. Letras e outros combinados estão em [Letras também são números](/disciplinas/arquitetura-de-computadores/letras-tambem-sao-numeros).

Some 8 e 5, em binário: `1000 + 0101 = 1101`, que é 13. Mas 13 não é um algarismo. Os códigos de 10 a 15 são **seis**, e estão sobrando. Pule os seis:

> passou de 9? some 6, e vai um para a próxima casa.

`1101 + 0110 = 1 0011`: vai um, e fica 3. **13.** Quando não passa, como em 4 + 5, não some nada.

Com duas casas, 47 + 38: `7 + 8` dá 15, passou: fica 5 e vai um. `4 + 3 + 1` dá 8. Resultado: 85.

## De binário para decimal, sem dividir
O sensor entrega 13 em binário, e o placar quer 1 e 3. Uma peça só com deslocamentos resolve. A cada passo:

1. a casa que vale 5 ou mais recebe **3**;
2. tudo desloca uma posição, e entra o próximo bit do número.

| Passo | Antes | Entra | Dezena e unidade |
|---|---|---|---|
| 1 | nada | 1 | `0000 0001` |
| 2 | nada | 1 | `0000 0011` |
| 3 | nada | 0 | `0000 0110` |
| 4 | soma 3 | 1 | `0001 0011` |

Por que 3? Deslocar **dobra**. Somar 3 antes é somar 6 depois: o mesmo pulo dos seis códigos. O nome é [*double dabble*](https://en.wikipedia.org/wiki/Double_dabble).

## Os sete riscos
O placar tem sete riscos, de **a** a **g**: a em cima, b e c à direita, d embaixo, e e f à esquerda, g no meio. O decodificador recebe os quatro bits, D C B A, e acende. Com os casos de 10 a 15 livres, o programa do [capítulo 1](/disciplinas/circuitos-digitais/quando-o-desenho-engana) dá:

| Risco | Acende quando |
|---|---|
| a | `C'A' + CA + B + D` |
| b | `B'A' + BA + C'` |
| c | `B' + A + C` |
| d | `CB'A + C'A' + C'B + BA' + D` |
| e | `C'A' + BA'` |
| f | `B'A' + CB' + CA' + D` |
| g | `C'B + BA' + CB' + D` |

Os sete têm pedaços em comum. Uma peça de verdade calcula cada pedaço **uma vez** e o reparte.

E com 12 na entrada? Com estas expressões, acendem a, b, c, d, f e g: aparece um **9**. É pior que um borrão: um número errado que parece certo. O 11 e o 15 também mostram 9, o 13 mostra 5, e o 14 mostra 6. Se um deles pode aparecer, apague tudo de propósito.

**Dois tipos de placar.** Num, os riscos acendem com 1 (cátodo comum); no outro, com 0 (ânodo comum). A tabela é a mesma, com as saídas negadas. Troque um pelo outro, e o 8 aparece apagado.

A [demonstração](/laboratorio/pecas-que-ja-vem-prontas) compara dois números, soma em decimal, converte o 13 e mostra o que o placar faz com um 12.

## Um fio para muitos
Dez aparelhos no mesmo fio: isso é um **barramento**. Uma porta comum está sempre dizendo algo, 0 ou 1. Duas no mesmo fio, uma com 0 e outra com 1, dão curto.

A saída de **três estados** tem um terceiro: [solta](https://en.wikipedia.org/wiki/Three-state_logic), como se o fio não estivesse ligado. Escreve-se Z.

| Aparelho X | Aparelho Y | Fio |
|---|---|---|
| ligado, 1 | solto | 1 |
| solto | ligado, 0 | 0 |
| solto | solto | **Z** |
| ligado, 1 | ligado, 0 | **curto** |

Quem garante que só um está ligado? O **decodificador**: ele acende um fio por vez. E, entre um e outro, deixa-se um instante com todos soltos. Z não é 0: um fio solto pega qualquer ruído, e quem o lê vê qualquer coisa.

O mux faz o mesmo papel sem risco de curto, e gasta mais fios. Dentro do chip, usa-se o mux. Entre chips, o fio dividido.

## Passo a passo: usar uma peça
1. Leia o que **não pode** entrar.
2. O que acontece se entrar? Decida, e escreva.
3. Quais entradas valem em 0? Um traço em cima do nome avisa.
4. Entrada sem uso não fica solta: ligue em 0 ou em 1.
5. Para juntar duas peças, procure as entradas de "vem de baixo".
6. Teste as bordas: 9 e 10, 99 e 100, iguais.

## Para fazer hoje
Escreva num papel os sete riscos do 6 e do 9. Há placares que não acendem o risco de cima do 6. Procure um.
