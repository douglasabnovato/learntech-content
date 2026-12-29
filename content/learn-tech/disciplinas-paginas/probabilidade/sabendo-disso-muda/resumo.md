# Sabendo disso, muda?

Três portas, um carro. Você escolhe uma. Quem apresenta, que sabe onde está o carro, abre **outra**, vazia, e oferece: quer trocar? Quase todos dizem que tanto faz. Trocar **dobra** a chance.

**Antes de começar:** casos possíveis, do [capítulo 1](/disciplinas/probabilidade/vinte-e-tres-pessoas-numa-sala).

## A ideia central: a informação encolhe a sala
**Chance condicional** é a chance dentro de um mundo menor: só com os casos que ainda são possíveis depois do que se soube.

> chance de A, sabendo B = casos com os dois ÷ casos com B

Se saber B não muda a chance de A, os dois são **independentes**. A moeda não sabe o que deu antes: depois de cinco caras, a sexta é 50%.

## Exemplo completo: as três portas
Escreva os casos. O carro está atrás de uma das três, com chance igual. Você escolheu a porta 1.

| Carro em | Quem apresenta abre | Ficar | Trocar |
|---|---|---|---|
| 1 | 2 ou 3 | **ganha** | perde |
| 2 | só pode a 3 | perde | **ganha** |
| 3 | só pode a 2 | perde | **ganha** |

Ficar ganha em 1 de 3. Trocar, em **2 de 3**. Em 100 mil partidas simuladas, trocar deu 66,6%, e ficar, 33,4%.

O segredo está em **como** a porta foi aberta. A pessoa sabe onde está o carro, **sempre** abre uma porta vazia e **sempre** oferece a troca. Sem essas três regras, os 2/3 não valem. Se ela abrisse ao acaso, e por sorte estivesse vazia, seria mesmo meio a meio. A mesma porta aberta, outra informação. Este [problema](https://en.wikipedia.org/wiki/Monty_Hall_problem) ficou famoso em 1990.

A [demonstração](/laboratorio/sabendo-disso-muda) mostra os três casos das portas, aumenta o número delas até cem e põe até cem peças em série.

## "Pelo menos uma" não é "a mais velha"
Uma família tem dois filhos, com os quatro casos iguais: MM, MH, HM e HH. M é menina, H é menino, e a primeira letra é a pessoa mais velha.

- Sabe-se que **a mais velha é menina**: sobram MM e MH. Duas meninas: **1 em 2**.
- Sabe-se que **há pelo menos uma menina**: sobram MM, MH e HM. Duas meninas: **1 em 3**.

Parecem a mesma frase. A segunda diz menos, então elimina menos casos.

E importa **como** se soube. O 1 em 3 vale para quem perguntou "há alguma menina?" e ouviu "sim". Se você viu uma das duas crianças, ao acaso, e era menina, a chance volta a **1 em 2**: famílias MM mostram menina com mais frequência.

## Em série
Para acontecer tudo, multiplique. Três peças, cada uma funciona 99% do tempo, e todas são necessárias: 0,99³ = **97%**. Com cem peças: **36,6%**. Cada uma é ótima, e o conjunto falha em quase duas de cada três vezes.

Só vale multiplicar assim se forem **independentes**. Dois servidores na mesma tomada caem juntos.

## Passo a passo: com condição
1. Escreva os casos **antes** da informação.
2. Risque os que ela torna impossíveis.
3. Como ela chegou até você? Alguém escolheu o que contar?
4. Conte dentro do que sobrou.
5. Vai multiplicar? Pergunte o que faria os dois falharem juntos.

## Para fazer hoje
Jogue as três portas com alguém, 20 vezes, sempre trocando. Anote.
