# Os tijolos

360 é 2 × 2 × 2 × 3 × 3 × 5. Peça a mil pessoas que o quebrem até não dar mais. Por caminhos diferentes, todas chegam aos mesmos pedaços. Parece óbvio, e é um teorema.

**Antes de começar:** mdc, do [capítulo 4](/disciplinas/teoria-dos-numeros/a-maior-medida-comum), e a segunda forma da indução, do [capítulo 1](/disciplinas/teoria-dos-numeros/dominos).

## A ideia central: quem não se quebra
Um natural maior que 1 é **primo** se só é divisível por 1 e por ele mesmo. Se não, é **composto**. O 1 não é nem um nem outro: se fosse primo, 6 teria infinitas quebras, 2 × 3 × 1 × 1…

**Teorema fundamental da aritmética.** Todo natural maior que 1 é um produto de primos, **de um jeito só**, a menos da ordem.

- **Existe:** se n é primo, pronto. Se não, n = a·b, com 1 < a < n e 1 < b < n, e a segunda forma da indução garante os dois.
- **É um só:** se um primo p divide a·b, ele divide a ou b. É Bézout: se p não divide a, o mdc é 1. Por indução, se p divide um produto de vários, divide um deles. E, se divide um **primo**, é ele. Então, com duas quebras do mesmo número, cada primo de uma aparece na outra. Corte o par e repita, com um número menor, até sobrar 1 dos dois lados.

## Exemplo completo: o que se lê de uma quebra
`360` = `2^3 * 3^2 * 5`.

- **Divisores:** escolha de 0 a 3 dois, de 0 a 2 três e de 0 a 1 cinco: 4 × 3 × 2 = **24**.
- **mdc** com outro número: os **menores** expoentes. **mmc**: os maiores.
- **É quadrado perfeito?** Só se todos os expoentes são pares. Falta multiplicar por 2 × 5: `360 * 10` = `60^2`.

## Achar primos
**Testar um número:** basta tentar primos até a **raiz**. Se n = a·b, um dos dois não passa dela. Para 211, tente 2, 3, 5, 7, 11 e 13: nenhum serve. É primo.

**Achar todos até um limite: o crivo de Eratóstenes.** Escreva de 2 ao limite. O primeiro não riscado é primo: risque os múltiplos dele. Repita até a raiz. Até 50, risque com 2, 3, 5 e 7. Sobram **15**:

> 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47

Até 100, são **25**. Vão rareando, e nunca acabam.

**Por que nunca acabam?** Tome uma lista qualquer de primos, multiplique todos e some 1. O resultado deixa resto 1 por todos eles. Logo, algum primo que o divide está **fora** da lista.

Cuidado: o resultado não precisa ser primo. `2 * 3 * 5 * 7 * 11 * 13 + 1` = `59 * 509`.

A [demonstração](/laboratorio/os-tijolos) passa o crivo até 30, quebra o 360 e fabrica um número que escapa da lista.

## Mersenne e Fermat
- **Mersenne:** 2ᵖ − 1. Só pode ser primo se p é primo. Com 2, 3, 5 e 7, dá 3, 7, 31 e 127, todos primos. Mas `2^11 - 1` = `23 * 89`. Os maiores primos conhecidos costumam ser desta forma, porque há um teste rápido para ela.
- **Fermat:** 2 elevado a 2ⁿ, mais 1. Dá 3, 5, 17, 257 e 65.537, todos primos. Fermat apostou que todos seriam. O seguinte derrubou a aposta: `2^32 + 1` = `641 * 6700417`. Foi Euler quem achou.

## Passo a passo: quebrar um número
1. Divida por 2 enquanto der. Depois por 3, 5, 7…
2. Pare quando o primo passar da raiz do que **sobrou**.
3. O que sobrou, se é maior que 1, é primo.
4. Junte os iguais em potências.
5. Multiplique de volta.

## Para fazer hoje
Faça o crivo até 50 no papel. Depois de riscar os múltiplos de 7, por que se pode parar?
