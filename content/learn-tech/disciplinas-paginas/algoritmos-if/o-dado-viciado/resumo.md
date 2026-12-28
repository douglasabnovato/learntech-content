# O dado viciado

Um exercício pedia um dado de seis lados. O programa da época dava sempre um número de 1 a 6. Jogando dez ou vinte vezes, parecia perfeito. Só que 1, 2, 3 e 4 saíam **o dobro de vezes** de 5 e 6.

Este capítulo mostra por que, como provar e como sortear sem favorecer ninguém.

**Antes de começar:** funções estão em [Funções](/disciplinas/algoritmos/funcoes), e contar por valor está em [Vetores](/disciplinas/algoritmos/vetores).

## A ideia central: divida em fatias iguais
`Math.random()` devolve um número de 0 até quase 1. **Nunca chega a 1.** Pense numa régua. Para um dado, corte a régua em seis pedaços iguais e veja em qual o número caiu.

| Número sorteado | × 6 | sem as casas | + 1 |
|---|---|---|---|
| 0,00 | 0,00 | 0 | 1 |
| 0,16 | 0,96 | 0 | 1 |
| 0,17 | 1,02 | 1 | 2 |
| 0,50 | 3,00 | 3 | 4 |
| 0,99 | 5,94 | 5 | 6 |

```js
const dado = (lados = 6, sorteio = Math.random) => Math.floor(sorteio() * lados) + 1;
```

## Exemplo completo: o que estava errado
**1. O programa da época** multiplicava por 10, tirava as casas, pegava o resto por 6 e somava 1.

```js
const viciado = (sorteio = Math.random) => (Math.floor(sorteio() * 10) % 6) + 1;
```

**2. Não jogue: enumere.** Depois de tirar as casas, só há dez valores, todos com a mesma chance. Siga cada um:

| Valor | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| resto por 6 | 0 | 1 | 2 | 3 | 4 | 5 | **0** | **1** | **2** | **3** |
| face | 1 | 2 | 3 | 4 | 5 | 6 | **1** | **2** | **3** | **4** |

As faces de 1 a 4 têm **duas** entradas. 5 e 6 têm uma. A chance é de 20% contra 10%, e num dado honesto seria 16,7% para todas.

**3. A causa.** Dez não se divide em seis partes iguais. Sobram quatro, e as sobras vão para o começo.

**4. O outro programa** fazia um dado de 32 lados com 100 valores. 100 = 3 × 32 + 4: de novo, as quatro primeiras faces ganham uma entrada a mais, 4% contra 3%. É o mesmo erro, bem mais difícil de ver jogando.

**5. O conserto** é multiplicar direto pelo número de lados. Não sobra nada.

## Entre um mínimo e um máximo
Outro exercício: "um número entre min e max". O programa fazia `% max + min`. Com mínimo 5 e máximo 10, o que pode sair?

O resto por 10 vai de 0 a 9. Somando 5, vai de 5 a **14**. O máximo não era respeitado.

Conte quantos números há: de 5 a 10 são **6**, e não 5. É `max - min + 1`.

```js
const entre = (min, max, sorteio = Math.random) => min + Math.floor(sorteio() * (max - min + 1));
```

Confira as pontas: o menor sorteio possível, 0, tem de dar o mínimo. O maior, 0,999…, tem de dar o máximo.

## Como testar o que é sorteado
Um programa que dá resposta diferente a cada vez assusta quem testa. Há dois jeitos, e eles se completam.

**Trocar o sorteio.** A função recebe quem sorteia. No teste, entregue um valor escolhido:

```js
dado(6, () => 0);      // 1
dado(6, () => 0.9999); // 6
```

Assim o teste é exato e sempre igual.

**Contar muitas vezes.** Jogue 60.000 vezes e conte. Cada face deve ficar perto de 10.000. "Perto" tem medida: para um dado honesto, a conta quase sempre fica a menos de 400 de distância. O viciado dá perto de 12.000 e de 6.000, e se denuncia.

Com 20 jogadas, os dois parecem iguais. **Poucas jogadas não provam nada.**

## Sortear a ordem
Para sortear quem apresenta primeiro, muita gente dá a cada pessoa um número de 1 a 30 e ordena. Há empates, e alguém precisa decidir.

O jeito certo é embaralhar: do fim para o começo, cada posição troca com uma sorteada entre a primeira e **ela mesma**.

```js
for (let i = copia.length - 1; i > 0; i--) {
  const j = entre(0, i, sorteio);
  [copia[i], copia[j]] = [copia[j], copia[i]];
}
```

Com três pessoas, há 6 ordens. A primeira troca tem 3 escolhas, e a segunda, 2: 3 × 2 = 6. Cada ordem sai de um caminho só, e todas têm a mesma chance.

Se cada posição trocasse com **qualquer** uma, seriam 3 × 3 × 3 = 27 caminhos para 6 ordens. 27 não se divide por 6: alguém é favorecido. É o dado viciado outra vez.

## Quando `Math.random` não serve
Ele é bom para jogos, exemplos e testes. **Não serve para senha, código de confirmação nem sorteio com prêmio:** a documentação avisa que os números não são seguros. Para isso, o navegador e o Node têm `crypto.getRandomValues`.

## Para fazer hoje
Jogue um dado de verdade 60 vezes e anote. Compare com 60 jogadas da função. As duas contagens vão parecer tortas, e isso é normal.
