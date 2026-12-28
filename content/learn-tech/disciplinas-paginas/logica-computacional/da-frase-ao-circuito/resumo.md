# Da frase ao circuito

"O alarme toca se a porta abre e o sistema está ligado, ou se alguém aperta o botão." Dá para transformar essa frase em uma expressão, a expressão em uma tabela com **todos** os casos, e a tabela em um circuito. Ou em um `if`.

**Antes de começar:** juntar perguntas num `if` está em [Decidir e repetir](/disciplinas/algoritmos/decidir-e-repetir). A soma em binário está no [capítulo 2](/disciplinas/logica-computacional/somar-ate-dar-a-volta).

## A ideia central: escreva todos os casos
Cada pergunta tem duas respostas, 1 para sim e 0 para não. Com duas perguntas, há 4 casos. Com três, 8. São poucos: dá para escrever **todos** e não deixar dúvida. Essa lista é a **tabela-verdade**. A frase que pode ser verdadeira ou falsa, como "a porta abriu", chama-se **proposição**. "Feche a porta" não é uma: ordem não é verdadeira nem falsa.

| A | B | `A e B` | `A ou B` | `não A` |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

- **E** só dá 1 quando tudo é 1.
- **OU** dá 1 quando pelo menos um é 1. Inclui os dois, diferente de "chá ou café?".
- **NÃO** troca.

Num circuito, cada uma é uma **porta lógica**. Há ainda duas que já saem trocadas: **NÃO E** e **NÃO OU**.

| A | B | `não (A e B)` | `não (A ou B)` |
|---|---|---|---|
| 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |

## Exemplo completo: o alarme
**1. Dê uma letra a cada pergunta.** P: a porta abriu? L: o sistema está ligado? B: apertaram o botão?

**2. Escreva a expressão.** `(P e L) ou B`

**3. Liste os casos na ordem de contar em binário:** 000, 001, 010… Assim nenhum falta.

| P | L | B | `(P e L) ou B` |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

**4. Leia as linhas com quem pediu.** A segunda diz: "porta fechada, sistema **desligado**, botão apertado: toca". Era isso? Talvez sim, porque o botão é de emergência. A frase não deixava claro, e a tabela obriga a perguntar.

**5. Os parênteses importam.** Sem eles, o **E** é feito antes do **OU**, como a multiplicação antes da soma. `P e (L ou B)` é outra coisa: com a porta fechada, o botão não faria nada.

**6. Em código:** `if ((porta && ligado) || botao)`. Os parênteses aqui não mudam o resultado, mas poupam dúvida.

## Da tabela para a expressão
Às vezes a tabela vem primeiro. Exemplo: uma lâmpada com dois interruptores, um em cada ponta da escada. Mexer em **qualquer um** muda a luz.

| A | B | `(não A e B) ou (A e não B)` |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

A receita: para cada linha que dá **1**, escreva um E com as letras, usando "não" onde há 0. Junte tudo com OU. Duas linhas dão 1, e saem os dois pedaços da expressão.

Essa é tão usada que tem nome, **OU exclusivo**: um ou outro, mas não os dois.

## Trocar o "não" de lugar
"Não é verdade que choveu **e** fez frio." Isso quer dizer: não choveu **ou** não fez frio. Ao entrar no parêntese, o "não" troca o E por OU, e o OU por E. São as **leis de De Morgan**.

| A | B | `não (A e B)` | `não A ou não B` | `não A e não B` |
|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 |

As duas primeiras colunas de resultado são iguais. A última é o erro mais comum.

No código: `!(idade >= 18 && temDocumento)` é o mesmo que `idade < 18 || !temDocumento`.

**Uma porta só basta.** Como De Morgan troca E por OU, dá para fazer todos os circuitos só com `não (A e B)`, a **NÃO E**, ou só com `não (A ou B)`, a **NÃO OU**. Por exemplo, `não (A e A)` é `não A`. As fábricas gostam disso: uma peça só, repetida. O E sai de duas NÃO E: a primeira faz `não (A e B)`, e a segunda nega esse resultado. O OU sai de três: `não (não A e não B)`.

## "Se… então"
"Se chover, o jogo é cancelado." Quando essa promessa foi **quebrada**? Só num caso: choveu, e houve jogo. Se não choveu, a frase não prometeu nada, com jogo ou sem.

Com A para "choveu" e B para "cancelou", "se A então B" é o mesmo que `não A ou B`:

| A | B | `não A ou B` | `não B ou A` | `B ou não A` |
|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

- **A volta não vale.** "Se cancelou, então choveu" é a coluna do meio, e ela é diferente. O jogo pode ter sido cancelado por outro motivo.
- **Virar e negar vale.** "Se **não** cancelou, então **não** choveu" é a última coluna, igual à primeira. É assim que se procura um defeito: "se o cabo estivesse solto, a luz estaria apagada; a luz está acesa; logo, o cabo não está solto".
- **Os dois lados.** "A **se e somente se** B" quer dizer que os dois têm sempre a mesma resposta: `(A e B) ou (não A e não B)`.

## Expressões equivalentes
Duas expressões são **equivalentes** quando dão a mesma resposta em **todas** as linhas. Aí dá para trocar uma pela outra, e ficar com a mais curta.

| Esta | é o mesmo que |
|---|---|
| `não não A` | `A` |
| `não (A e B)` | `não A ou não B` |
| `não (A ou B)` | `não A e não B` |
| `A e (B ou C)` | `(A e B) ou (A e C)` |
| `A ou (B e C)` | `(A ou B) e (A ou C)` |
| `A ou (A e B)` | `A` |

Uma expressão que dá 1 em todas as linhas, como `A ou não A`, é uma **tautologia**. A que dá 0 em todas, como `A e não A`, é uma **contradição**. Num `if`, as duas costumam ser engano: a pergunta não pergunta nada.

## Portas que somam
Volte à soma em binário: 1 + 1 fica 0 e vai 1. Olhe as duas colunas separadas:

- **fica** 1 quando um **ou** outro é 1, mas não os dois: OU exclusivo;
- **vai** 1 quando os dois são 1: E.

Duas perguntas, duas saídas, e o circuito soma dois bits. Para encadear, cada etapa recebe também o "vai um" da anterior: são três entradas. Com oito etapas em fila, ele soma números de oito bits. É assim que a lógica vira conta.

## Passo a passo
1. Uma letra para cada pergunta de sim ou não.
2. Escreva a expressão, com parênteses.
3. Faça a tabela na ordem de contar: 2, 4, 8 ou 16 linhas.
4. Preencha primeiro os pedaços de dentro dos parênteses.
5. Leia cada linha em voz alta com quem pediu.
6. Para simplificar, compare as tabelas: colunas iguais, expressões iguais.

## Para fazer hoje
Pegue uma regra do seu trabalho com "e" e "ou". Faça a tabela e leia as linhas com alguém. Conte quantas geraram discussão.
