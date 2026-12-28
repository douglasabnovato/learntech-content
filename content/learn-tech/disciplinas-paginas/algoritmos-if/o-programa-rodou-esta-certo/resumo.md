# O programa rodou. Está certo?

Um programa da época calculava as raízes de uma equação. Com x² − 1 = 0, respondia 1 e −1. Certo. Com x² − 5x + 6 = 0, respondia 4 e 0. O certo é 2 e 3. O programa tinha **dois** erros, e no primeiro teste um escondeu o outro.

Este capítulo usa programas de verdade, escritos por quem estava aprendendo, para ensinar o que quase nunca se ensina no começo: **desconfiar da resposta**.

**Antes de começar:** condição e repetição estão em [Decidir e repetir](/disciplinas/algoritmos/decidir-e-repetir). Aqui, erro é o programa que roda até o fim, sem nenhuma mensagem, e dá a resposta errada.

## A ideia central: escolha o teste antes de rodar
Um teste tem três partes, escritas **antes**: o que entra, o que tem de sair e por que este caso.

| Entra | Tem de sair | Por que este caso |
|---|---|---|
| 1, 0, −1 | 1 e −1 | fácil de conferir na mão |
| 1, −5, 6 | 2 e 3 | `b` diferente de zero |
| 1, 2, 5 | sem raízes | o caminho do "não existe" |
| 1, −4, 4 | só 2 | as duas são iguais |
| 2, −3, 1 | 0,5 e 1 | resposta com casa decimal |

No programa da época, só o primeiro e o terceiro passam. Quem testou o fácil e o "não existe" acha que terminou, e as três contas erradas ficam lá.

## Exemplo completo: as raízes
**1. O programa.**

```js
var delta = parseInt(b ^ 2 + (-4)*a*c);
var rqd = Math.sqrt(delta);
var x1 = parseInt(((-b) + rqd)/(2*a));
```

**2. Olhe um valor do meio.** O programa mostrava o delta. Com 1, −5 e 6, ele disse **17**. Na mão: (−5)² − 4 × 1 × 6 = 25 − 24 = **1**. O erro está na primeira linha. As outras nem precisam ser lidas ainda.

**3. O primeiro erro.** Em JavaScript, `^` **não é potência**. Ele compara os números bit a bit. Potência é `**`, ou `b * b`.

**4. O segundo.** `parseInt` corta as casas decimais das raízes. 0,5 viraria 0.

**5. Por que o primeiro teste passou?** Com 1, 0 e −1, o delta certo é 4, e o programa achou 6. A raiz de 6 é 2,449. Dividida por 2, dá 1,22. E o `parseInt` cortou para 1. **Um erro consertou o outro.**

**6. O conserto:**

```js
const delta = b ** 2 - 4 * a * c;
```

E as raízes ficam sem `parseInt`. Arredonde só na hora de mostrar.

## Uma coleção de erros reais
Todos rodavam sem nenhuma mensagem.

### O sinal de fim que virou nota
"Digite 999 para sair." Com as notas 70, 40 e 999, o programa disse: 3 notas, e a maior é **999**. Ele usava o valor antes de perguntar se era o fim.

**A cura é a ordem:** leia, pergunte se acabou, e só depois use.

```js
for (const nota of entradas) {
  if (nota === fim) break; // confere antes de usar
  quantas++;
```

### O primeiro que ninguém somou
Notas dos juízes: 9, 8 e 9. Total: **17**. A primeira foi lida fora da repetição, para começar o "maior até agora", e a soma só acontecia dentro.

**O teste que acha:** todos os valores iguais a 1. Três juízes têm de dar 3.

### A menor distância que é a maior
O programa dizia "A" se `A < B` e `B < C`, dizia "B" se `B < C` e `C < A`, e no resto dizia "C". Com 2, 1 e 3, ele respondeu C, o **mais longe**. A pergunta certa para A é "A é menor que B **e** menor que C?". Ele perguntava outra coisa: "estão em ordem?".

Rodei todas as combinações de 1 a 5: 125 casos, e ele erra **50**.

**A cura cresce sem `if`:** guarde o menor até agora e passe por todos.

```js
for (const [destino, km] of Object.entries(distancias)) if (km < menor) [nome, menor] = [destino, km];
```

### O bloco copiado
Três blocos iguais: triângulo, quadrado e pentágono. No terceiro, ficou `numLados == 3`. O triângulo aparece como triângulo **e** pentágono, e o pentágono não aparece.

**O teste que acha:** passe por **todos** os caminhos, e não só pelo primeiro.

### A coincidência
A área do quadrado saía de `lado * 4`, que é o perímetro. Com lado 4, dá 16. A área de verdade também é 16.

**O teste que acha:** evite 0, 1, 2 e valores repetidos. Com lado 3, sai 12 onde devia sair 9.

### A operação trocada
Uma gráfica tem dois planos. O A cobra R$ 0,20 por cópia mais R$ 12,00 fixos. O B cobra R$ 0,60 por cópia mais R$ 4,00. No plano A, o programa **multiplicava** pelos 12,00, em vez de somar. Com 10 cópias, dava 24,00 no lugar de 14,00. Aí o plano B, de 10,00, parecia certo. A partir de 3 cópias, ele ganhava **sempre**.

**O teste que acha:** muitas cópias. Com 100, o plano A tem de ganhar: 32,00 contra 64,00.

## Passo a passo: caçar um erro
1. Ache o **menor** caso que falha.
2. Faça a conta na mão, anotando cada valor do meio.
3. Mostre os valores do meio no programa e compare. O erro está entre o último certo e o primeiro errado.
4. Diga em voz alta o que a linha faz, e não o que ela devia fazer.
5. Mude **uma** coisa. Rode **todos** os testes de novo.
6. Guarde o caso que falhou: ele agora faz parte dos testes.

## Para fazer hoje
Pegue um programa seu que "funciona". Escreva cinco testes antes de rodar, e um deles com valores repetidos.
