# Distância não tem sinal

A peça tem de medir 50 cm, com tolerância de 0,2. Uma saiu com 49,7, e outra, com 50,3. Uma ficou curta e a outra, comprida. Para a fábrica, as duas têm o mesmo defeito: estão a 0,3 do lugar certo.

**Antes de começar:** o que é função, em [Uma entrada, uma saída](/disciplinas/matematica-e-logica/uma-entrada-uma-saida).

## A ideia central: módulo é distância
Escreve-se |x|, e se lê "módulo de x". É a distância até o zero, sempre positiva ou zero. O que mais serve é a versão com dois números:

> |x − a| é a distância entre x e a

Quase tudo em Cálculo se escreve com essa frase. "Chegar perto" é fazer a distância ficar pequena.

## Exemplo completo: a tolerância
"A menos de 0,2 de 50, ou exatamente 0,2" vira uma conta só:

> `|x − 50| ≤ 0,2` é o mesmo que `49,8 ≤ x ≤ 50,2`

**Distância pequena é um trecho.** Fica entre os dois lados.

**Distância grande são dois pedaços.** "A peça ruim" é `|x − 50| > 0,2`, o mesmo que `x < 49,8 ou x > 50,2`. Escrever tudo numa linha só, `50,2 < x < 49,8`, não descreve número nenhum.

## Desigualdade: uma armadilha só
Somar dos dois lados, pode. Multiplicar por positivo, pode. Multiplicar ou dividir por **negativo** vira o sinal: 2 < 3, mas −2 > −3.

`−2x < 6` é o mesmo que `x > −3`. Teste um número: x = 0 dá 0 < 6, verdade. E 0 > −3. Combinou.

**Com produto, olhe os sinais.** Quando `(x − 1) · (x − 4) < 0`? O produto é negativo se os sinais forem diferentes. As trocas só acontecem em 1 e em 4:

| Trecho | x − 1 | x − 4 | produto |
|---|---|---|---|
| antes de 1 | − | − | + |
| **entre 1 e 4** | + | − | **−** |
| depois de 4 | + | + | + |

`(x − 1) · (x − 4) < 0` é o mesmo que `1 < x < 4`.

## Onde a função existe
O **domínio** são as entradas permitidas. Com números reais, procure três proibições: dividir por zero, raiz quadrada de negativo e logaritmo de zero ou de negativo. Nas contas desta disciplina, `raiz(x)` é a raiz quadrada de x.

A [demonstração](/laboratorio/distancia-nao-tem-sinal) mede peças, monta o quadro de sinais, testa números numa desigualdade virada e separa os dois pedaços de uma distância grande.

## Passo a passo: uma desigualdade
1. Leve tudo para um lado, e deixe 0 do outro.
2. Fatore, se der.
3. Marque na reta onde cada pedaço troca de sinal ou não existe.
4. Teste **um** número em cada trecho.
5. Decida se as pontas entram.
6. Confira com um número de dentro e um de fora.

## Para fazer hoje
Escolha um limite que você conhece, como velocidade ou temperatura. Escreva com módulo.
