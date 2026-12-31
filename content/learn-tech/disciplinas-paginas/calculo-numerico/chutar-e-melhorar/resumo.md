# Chutar e melhorar

Um sistema com um milhão de letras, e em cada linha só cinco números não são zero. A eliminação encheria a memória de números novos. Há outro caminho: chute tudo, e deixe cada linha corrigir a sua letra. Repita. Quando dá certo, quase não gasta memória.

**Antes de começar:** o [capítulo 6](/disciplinas/calculo-numerico/eliminar-sem-se-queimar) e o ponto fixo, do [capítulo 5](/disciplinas/calculo-numerico/saltar-ate-a-raiz).

## A ideia central: cada linha cuida de uma letra
Isole a letra da diagonal em cada linha. É x = g(x), com muitas letras.

- **Gauss-Jacobi:** calcule todas com os valores do passo **anterior**.
- **Gauss-Seidel:** use cada valor novo **assim que sai**.

## Exemplo completo: três letras
O sistema é `[10 2 1; 1 8 2; 2 1 9]` com b = (17, 23, 31):

- x = (17 − 2y − z)/10
- y = (23 − x − 2z)/8
- z = (31 − 2x − y)/9

Partindo de zeros:

| Passo | Jacobi x | Jacobi y | Jacobi z | Seidel x | Seidel y | Seidel z |
|---|---|---|---|---|---|---|
| 1 | 1,7000 | 2,8750 | 3,4444 | 1,7000 | 2,6625 | 2,7708 |
| 2 | 0,7806 | 1,8014 | 2,7472 | 0,8904 | 2,0710 | 3,0165 |
| 3 | 1,0650 | 2,0906 | 3,0708 | 0,9842 | 1,9979 | 3,0038 |
| 4 | 0,9748 | 1,9742 | 2,9755 | 1,0001 | 1,9991 | 3,0001 |
| 5 | 1,0076 | 2,0093 | 3,0085 | 1,0002 | 2,0000 | 3,0000 |

A solução é (1, 2, 3). Aqui, Seidel chega antes. Costuma ser assim, mas não é lei. E Jacobi tem uma vantagem: as contas do mesmo passo são independentes, e podem ser feitas ao mesmo tempo.

## Vai convergir? Pergunte antes
**Critério das linhas.** Em cada linha, some os números de fora da diagonal, sem sinal, e divida pelo da diagonal. Se o **maior** resultado é menor que 1, os dois métodos convergem, de qualquer chute.

No exemplo: 0,300; 0,375 e 0,333. O maior é **0,375**. Converge.

**Critério de Sassenfeld**, para Seidel. É parecido, mas cada resultado entra na linha seguinte, no lugar do 1:

- β₁ = (2 + 1)/10 = **0,3000**
- β₂ = (1 × 0,3 + 2)/8 = **0,2875**
- β₃ = (2 × 0,3 + 1 × 0,2875)/9 = **0,0986**

O maior é 0,3. Menor que 1: Seidel converge. E, quanto menor, mais rápido se garante.

Os dois critérios ficam aqui sem prova.

**São garantias, e não exigências.** Falhou? O método ainda pode convergir. Em `[4 1; 3 2]`, a segunda linha dá 1,5, e o critério das linhas falha. Sassenfeld dá 0,25 e **0,375**: passa. Ele só garante **Seidel**, e nada diz de Jacobi.

## A ordem das linhas decide
x + 3y = 4 e 4x + y = 5. Solução (1, 1). Seidel, de zeros:

> (4, −11), (37, −143), (433, −1.727)…

Explode. **Troque as duas linhas de lugar:**

> (1,25; 0,9167), (1,0208; 0,9931), (1,0017; 0,9994)…

Procure deixar o maior número de cada linha na diagonal.

## Quando parar
- a maior mudança, dividida pelo maior valor, é menor que ε;
- **e** o resíduo b − Ax é pequeno;
- **e** há um limite de passos.

A [demonstração](/laboratorio/chutar-e-melhorar) dá três passos de Jacobi e três de Seidel no mesmo sistema, troca duas linhas de lugar e calcula os critérios antes de começar.

## Passo a passo: iterar
1. Há zero na diagonal? Troque linhas.
2. Ponha os grandes na diagonal.
3. Critério das linhas. Falhou? Sassenfeld.
4. Isole cada letra.
5. Chute zeros, ou a resposta de um problema parecido.
6. Itere e olhe a mudança.
7. Cresceu muitas vezes seguidas? Pare: deve estar divergindo.

```js
const A = [[10, 2, 1], [1, 8, 2], [2, 1, 9]], b = [17, 23, 31];
const x = [0, 0, 0];
for (let passo = 1; passo <= 5; passo++)
  for (let i = 0; i < 3; i++) {
    let resto = b[i];
    for (let j = 0; j < 3; j++) if (j !== i) resto -= A[i][j] * x[j];
    x[i] = resto / A[i][i]; // já vale para a linha seguinte: é Seidel
  }
const saida = x.map((v) => v.toFixed(4)).join(" ");
console.log(saida); // 1.0002 2.0000 3.0000
```

## Para fazer hoje
Desenhe 4 quadrados em fila. As pontas valem 0 e 30. Troque cada um do meio pela média dos vizinhos, várias vezes.
