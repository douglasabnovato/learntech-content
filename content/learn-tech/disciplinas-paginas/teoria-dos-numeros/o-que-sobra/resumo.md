# O que sobra

Que dia da semana será daqui a mil dias? O que decide não é o mil. É o que sobra dele ao tirar as semanas. Quase tudo neste curso nasce de olhar para a sobra, e não para o resultado.

**Antes de começar:** multiplicação, divisão e o [capítulo 1](/disciplinas/teoria-dos-numeros/dominos).

## A ideia central: dividir sem quebrar
**a divide b**, e se escreve a | b, se existe um inteiro k com b = a·k. Então 3 | 12, porque 12 = 3 × 4. E 5 não divide 12.

O que sai da definição:

- 1 divide todos, e todo a divide 0;
- se a | b e b | c, então a | c;
- **se a | b e a | c, então a | (b·x + c·y)**, para quaisquer inteiros x e y. É a mais usada;
- se a | b, e b não é zero, então a, sem o sinal, não passa de b, sem o sinal;
- se a | b e b | a, são iguais, a menos do sinal.

Só se fala de inteiros. "a | b" é uma frase, verdadeira ou falsa. Não é a conta b ÷ a.

## O algoritmo da divisão
Para todo a inteiro e todo b positivo, existem **um só** q e **um só** r com:

> a = b·q + r, e 0 ≤ r < b

**Por que existe?** Olhe os números a − b·q que não são negativos. Há algum: basta um q bem negativo. Pela boa ordenação, há um menor: é r. Se r fosse b ou mais, tirar outro b daria um menor ainda.

**Por que é um só?** Suponha duas respostas, com restos r e s. A diferença r − s é múltipla de b. Mas os dois estão entre 0 e b − 1, e a diferença, sem o sinal, é menor que b. O único múltiplo assim é 0. Então r = s, e o q também é o mesmo.

## Exemplo completo: mil dias e um negativo
`1000` = `7 * 142 + 6`. Se hoje é sábado, daqui a mil dias é o sexto dia depois de sábado: **sexta**.

E −17 dividido por 5? O resto não pode ser negativo:

> `-17` = `5 * (-4) + 3`

Quociente −4, resto **3**. Não é "−3, e sobram −2".

**Cuidado com o computador.** Em JavaScript, C e Java, `-17 % 5` dá **−2**. Em Python, dá **3**. Para ter sempre o resto da matemática: `((a % b) + b) % b`.

A [demonstração](/laboratorio/o-que-sobra) conta mil dias, acha o resto de um número negativo e testa os quadrados por 3.

## Separar em casos
Todo inteiro é de uma das formas 3q, 3q + 1 ou 3q + 2. Para provar algo sobre todos, prove nas três.

**Um quadrado, dividido por 3, deixa que resto?** (3q)² deixa 0. (3q + 1)² = 9q² + 6q + 1 deixa 1. (3q + 2)² = 9q² + 12q + 4 deixa 1. **Nunca 2.** Então 3.000.002 não é quadrado perfeito, e nem foi preciso tirar a raiz.

## Passo a passo: usar o resto
1. O que se repete, e de quanto em quanto?
2. Divida e fique com o resto.
3. É negativo? Some b até entrar entre 0 e b − 1.
4. Quer provar para todos? Separe pelos restos.
5. Quer mostrar que a | b? Escreva b = a × algo.

## Para fazer hoje
Em que dia da semana você nasceu? Conte os dias até hoje, ou só as sobras de cada ano.
