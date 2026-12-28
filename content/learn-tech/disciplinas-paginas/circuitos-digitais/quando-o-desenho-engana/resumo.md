# Quando o desenho engana

No quadro, um grupo de quatro salta aos olhos. Você o circula, satisfeito: quanto maior, melhor. No fim, descobre que ele não serve para nada. Tudo o que ele cobre já estava coberto.

**Antes de começar:** o mapa de Karnaugh e o "tanto faz", em [Portas que somam](/disciplinas/arquitetura-de-computadores/portas-que-somam).

## De onde vem a primeira expressão
No mundo, a tensão de um fio tem infinitos valores: é **analógica**. Aqui só dois contam, baixo e alto, 0 e 1: é **digital**. Perde-se detalhe e ganha-se certeza: um fio um pouco torto ainda é 1.

De uma tabela saem duas expressões, sem pensar:

- **mintermos:** para cada linha que vale **1**, um E com todas as letras. Some tudo;
- **maxtermos:** para cada linha que vale **0**, um OU com todas as letras, trocadas. Multiplique tudo.

Na "A diferente de B", valem 1 os casos 1 e 2, e 0, os casos 0 e 3:

- `A'B + AB'`
- `(A + B)(A' + B')`

O passo da tabela ao mintermo, com calma, está em [Lógica Computacional, capítulo 3](/disciplinas/logica-computacional/da-frase-ao-circuito). Aqui interessa o que vem junto.

**Só com os números dos casos.** A soma de mintermos se escreve Σm(1, 2), e o produto de maxtermos, ΠM(0, 3). Quem tem uma tem a outra: os números que faltam. O maxtermo de um caso é o **contrário** do mintermo dele: o de número 1 é `A + B'`, e `(A'B)'` dá o mesmo, por De Morgan. E o contrário da função também sai de graça: é Σm(0, 3).

São as **formas canônicas**: uma tabela, uma de cada, sempre iguais para todo mundo. Dão o circuito certo, e quase nunca o menor. Se há poucos zeros, comece pela segunda. Agora, encurtar.

## A ideia central: primeiro todos, depois os necessários
O mapa depende do olho. Com cinco letras ele já cansa, e com oito não dá. O método de **Quine-McCluskey** faz o mesmo com uma lista, e um programa pode segui-lo. São duas fases:

1. **Junte** os casos que diferem em uma letra só, até não dar mais. O que sobra sem poder crescer é um **grupo máximo**.
2. **Escolha** o menor conjunto de grupos máximos que cubra todos os casos.

A armadilha mora na fase 2: grupo máximo não quer dizer grupo necessário.

## Exemplo completo: o grupo grande que sobra
Uma saída com quatro letras, A B C D, vale 1 nos casos 3, 4, 5, 7, 9, 13, 14 e 15. O sinal `'` quer dizer "não".

**Fase 1.** Os casos 3 (`0011`) e 7 (`0111`) diferem só em B: juntos, viram `A'CD`. Os casos 5, 7, 13 e 15 formam um quarteto: `BD`.

| Grupo máximo | Casos que cobre |
|---|---|
| `A'CD` | 3, 7 |
| `A'BC'` | 4, 5 |
| `AC'D` | 9, 13 |
| `ABC` | 14, 15 |
| `BD` | 5, 7, 13, 15 |

**Fase 2.** Procure o caso com **um** grupo só. O 3 só está em `A'CD`: esse grupo é **essencial**. O 4 obriga `A'BC'`. O 9, `AC'D`. O 14, `ABC`. Os quatro essenciais já cobrem os oito casos.

**Resultado:** `A'CD + A'BC' + AC'D + ABC`. O maior grupo ficou de fora.

Não jogue `BD` no lixo: ele volta no [capítulo 4](/disciplinas/circuitos-digitais/o-circuito-leva-tempo), com outra função.

A [demonstração](/laboratorio/quando-o-desenho-engana) escolhe os grupos um a um, mostra um empate e troca as portas por NÃO E.

## Quando há empate
Com três letras e os casos 0, 1, 2, 5, 6 e 7, nenhum grupo é essencial. Há duas respostas do mesmo tamanho:

- `A'B' + BC' + AC`
- `A'C' + B'C + AB`

As duas estão certas. Se a sua não é igual à do colega, compare as **tabelas**, e não os textos.

## Só com NÃO E
Uma porta só faz todas as outras: a prova está em [Sim, não, e, ou](/disciplinas/arquitetura-de-computadores/sim-nao-e-ou). Para uma soma de grupos, a troca é direta. **Ponha NÃO E no lugar de cada E e no lugar do OU.** Nada mais muda:

`AB + CD = ((AB)' (CD)')'`

É a regra de De Morgan: negar os dois lados do OU e trocá-lo por E. As duas negações se cancelam. Dá o mesmo número de portas, e todas iguais. Um grupo de uma letra só entra **negado**.

**A NÃO OU também faz todas.** Escreva NOU(a, b) para "nem um, nem outro":

| Porta | Só com NÃO OU |
|---|---|
| NÃO a | NOU(a, a) |
| a OU b | NOU(a, b), e depois NÃO |
| a E b | NOU(NÃO a, NÃO b) |

Para um circuito inteiro, parta dos maxtermos e troque **todas** as portas por NÃO OU. É o espelho da regra de cima.

## Tem limite
Os grupos máximos podem ser muitos: até a ordem de [3ⁿ/n](https://en.wikipedia.org/wiki/Quine%E2%80%93McCluskey_algorithm), e a escolha do menor conjunto é um problema difícil. Por isso os programas de projeto, com muitas letras, usam atalhos que dão uma resposta boa, sem garantia de ser a menor. Troca-se a garantia pelo tempo.

## Passo a passo: a lista à mão
1. Escreva os casos em binário, separados pela quantidade de uns.
2. Compare só grupos vizinhos: um 1 a mais. Marque os que se juntaram.
3. Repita com os pares: só juntam se a letra apagada for a mesma.
4. Os não marcados são os grupos máximos.
5. Faça a tabela de grupos por casos. Pegue os essenciais.
6. Cubra o que faltou com o mínimo.
7. Confira a tabela inteira contra a original.

## Para fazer hoje
Pegue um `if` com quatro condições. Alguma delas nunca muda o resultado?
