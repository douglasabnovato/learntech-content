# Um relatório que ninguém usa

Toda segunda sai um relatório de 40 páginas. Ninguém lê, e ninguém tem coragem de acabar com ele. Enquanto isso, na sexta, acabou o pão. O dado estava no sistema desde terça. O que faltou não foi dado: foi alguém perguntar **que decisão** ele muda.

**Antes de começar:** descobrir o problema por trás do pedido, em [A pergunta que faltou](/disciplinas/analise-de-sistemas-if/a-pergunta-que-faltou).

## A ideia central: dado, informação, decisão

| \ | Exemplo |
|---|---|
| **dado** | dia 3, pão, 60 unidades |
| **informação** | vendem-se 60 pães por dia |
| **decisão** | comprar hoje ou esperar? |

Se a informação não muda nenhuma decisão, ela é enfeite. Se a decisão existe, e a informação chega tarde, também.

**Sistema de informação** não é só programa. São pessoas, um jeito de trabalhar, dados e máquinas. Trocar só o programa costuma informatizar a confusão.

## Exemplo completo: quando pedir pão?
O caso desta disciplina é uma rede de três lanchonetes. Ela vende 60 pães por dia, e o fornecedor leva 2 dias.

1. Até o pedido chegar, saem 60 × 2 = **120** pães.
2. Há dias mais cheios. Guarda-se uma reserva de **40**.
3. O **ponto de pedido** é 120 + 40 = **160**.

A regra: com 160 ou menos, compre. O relatório de 40 páginas virou **uma linha**, que aparece só quando é preciso agir.

A [demonstração](/laboratorio/um-relatorio-que-ninguem-usa) baixa o estoque dia a dia, confere quatro linhas digitadas e mostra o que acontece quando o prazo de entrega muda e ninguém avisa o sistema.

## Antes de decidir, critique o dado
Um "6" virou "600" na digitação, e a conta sai perfeita e errada. A conferência acontece na entrada:

| Linha | Dia | Item | Quantidade | O que há de errado |
|---|---|---|---|---|
| 1 | 3 | pao | 60 | nada |
| 2 | 3 | paozinho | 12 | item desconhecido |
| 3 | 45 | pao | 10 | dia impossível |
| 4 | 4 | pao | -5 | quantidade inválida |

Avise **na hora, a quem digitou**. No fim do mês, ninguém lembra.

E há o erro que passa em todas as regras: 60 no lugar de 80. Só se descobre contando o estoque de verdade, de vez em quando.

## Um sistema tem borda
Um **sistema** são partes que trabalham juntas para um fim. O de informação recebe dados (**entrada**), faz algo com eles (**processamento**), guarda e devolve (**saída**). E o resultado volta como correção: vendeu mais, pede mais. É a **retroalimentação**. A pergunta mais útil é onde ele **termina**: o que é problema dele, e o que só conversa com ele. O computador é uma parte. As pessoas e as regras são outras, e um caderno também é um sistema de informação. Como desenhar isso está no [capítulo 7](/disciplinas/introducao-a-analise-de-sistemas/siga-o-papel).

## As siglas

| Sigla | Em uma frase | Pergunta que responde |
|---|---|---|
| **ERP** | um cadastro só para compras, estoque, vendas e contas | a mesma coisa tem o mesmo número em todo lugar? |
| **CRM** | a história de cada cliente | com quem falar hoje, e sobre o quê? |
| **ECM** | documentos com versão e permissão | qual é o contrato que vale? |
| **B2B, B2C** | vender para empresa, vender para pessoa | quem compra decide como? |

A sigla não resolve. O ERP só ajuda se todos **pararem** de manter a planilha paralela.

## Passo a passo: pedir ou desenhar um relatório
1. Quem vai ler? Um nome, e não "a gerência".
2. Que decisão essa pessoa toma, e quando?
3. O que mudaria a decisão? Só isso entra.
4. Dá para virar um aviso, que só aparece fora do normal?
5. De onde vem cada número, e quem o digita?
6. Marque uma data para perguntar: "o que você fez por causa dele?"

## Para fazer hoje
Pegue um relatório que você recebe. Escreva a última decisão que ele mudou.
