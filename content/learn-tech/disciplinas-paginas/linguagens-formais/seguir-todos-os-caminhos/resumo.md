# Seguir todos os caminhos ao mesmo tempo

Em 2 de julho de 2019, muitos sites ficaram fora do ar por 27 minutos, porque dependiam do mesmo serviço. A causa foi **uma expressão regular**, que gastou todo o processador. A empresa [contou a história](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/). Este capítulo explica como um texto curto faz isso, e por que não precisava fazer.

**Antes de começar:** a tabela de estados do [capítulo 1](/disciplinas/linguagens-formais/a-maquina-que-le-uma-letra-por-vez).

## A ideia central: um passo pode ter dois destinos
Queremos os textos que **terminam em `110`**. Lendo da esquerda para a direita, ninguém sabe se este `1` já é o começo do fim. Então a máquina aposta:

| Estou em | leio 0 | leio 1 |
|---|---|---|
| a | a | a **ou** b |
| b | – | c |
| c | d | – |
| **d** (final) | – | – |

É um autômato **não determinista**. Ele aceita se **algum** caminho terminar bem. O traço quer dizer que aquele caminho morreu.

Há duas formas de rodar isso:

- **Voltar atrás:** siga um caminho; se falhar, volte e tente outro.
- **Todos juntos:** guarde a lista de estados possíveis, e ande com todos de uma vez.

## Exemplo completo: 0110, com todos juntos

| Li | Posso estar em |
|---|---|
| nada | a |
| `0` | a |
| `01` | a, b |
| `011` | a, b, c |
| `0110` | a, **d** |

Entre os possíveis há um final: aceita. Foram quatro passos para quatro letras. A lista nunca tem mais itens do que a máquina tem estados. O código cabe em poucas linhas:

```js
const passos = { a: { 0: ['a'], 1: ['a', 'b'] }, b: { 1: ['c'] }, c: { 0: ['d'] }, d: {} };
function todosJuntos(texto) {
  let agora = ['a'];
  for (const letra of texto) agora = [...new Set(agora.flatMap((e) => passos[e][letra] ?? []))];
  return agora;
}
console.log(todosJuntos('0110')); // [ 'a', 'd' ]
```

## A lista também é um estado
Repare nas listas que apareceram: {a}, {a, b}, {a, b, c}, {a, d}. São só quatro. Dê um nome a cada uma e você tem uma máquina comum, sem apostas:

| Estou em | leio 0 | leio 1 |
|---|---|---|
| {a} | {a} | {a, b} |
| {a, b} | {a} | {a, b, c} |
| {a, b, c} | {a, d} | {a, b, c} |
| **{a, d}** (final) | {a} | {a, b} |

Isso funciona **sempre**. Apostar não dá mais poder à máquina; dá uma descrição mais curta. O preço pode ser alto. "A oitava letra antes do fim é `1`" pede 9 estados com apostas. Sem apostas, **256**.

## Passos sem ler nada
`-5` e `5` são números. O sinal é opcional. Um passo que não lê letra resolve: do início, vá para "depois do sinal" lendo `-`, ou lendo nada. É com esses passos que uma **expressão regular** vira máquina:

| Escreve-se | Vira |
|---|---|
| `ab` | o fim de uma ligado ao começo da outra |
| `a\|b` | um começo que vai, sem ler, para as duas |
| `a*` | um laço do fim para o começo, e um atalho para não usar nenhuma vez |

Os estados que se alcançam **sem ler nada**, com quantos passos desses for preciso, formam o **fecho lambda** de um estado. O próprio estado entra. O nome vem dos livros que escrevem a palavra vazia como λ; aqui ela é ε.

A lista de "onde posso estar" inclui sempre o fecho. No número com sinal, o começo já é uma lista de dois, i e s:

| Estou em | leio `-` | leio dígito |
|---|---|---|
| {i, s} | {s} | {n} |
| {s} | nada | {n} |
| **{n}** (final) | nada | {n} |

De {i, s}, o `-` só serve ao i, e o dígito, só ao s.

## Três jeitos de dizer a mesma coisa
A volta também existe: de qualquer máquina sai uma expressão. **Tire um estado por vez**, e escreva na seta o que passava por ele. Na máquina da "quantidade par de zeros", o caminho par → ímpar → par lê um `0`, quantos `1` quiser, e outro `0`: `01*0`. Somando o laço do `1`:

```text
(1|01*0)*
```

E a mesma máquina pode ser escrita como **regras**, uma por passo, com uma vazia para cada final:

```text
par → 0 impar | 1 par | ε
impar → 0 par | 1 impar
```

É uma **gramática regular**: cada regra é uma letra e, no máximo, um nome no fim, ou é a regra vazia. A **volta** é direta: `A → a B` é a seta de A para B com a letra `a`, e `A → ε` marca A como final. As gramáticas do [capítulo 5](/disciplinas/linguagens-formais/da-regra-a-arvore) são mais livres, e por isso alcançam mais. Máquina com ou sem apostas, expressão e gramática regular descrevem exatamente as mesmas linguagens: as **regulares**.

## Por que 27 minutos
Muitas linguagens rodam expressões **voltando atrás**. Veja `^(a+)+$` com o texto `aaaaa!`. O `!` faz tudo falhar. Antes de desistir, o programa tenta repartir os `a` em grupos de todos os jeitos, também parando antes do fim. O crescimento é **exponencial**, como em [Algoritmos e Complexidade, capítulo 2](/disciplinas/algoritmos-e-complexidade/o-que-acontece-quando-dobra). No nosso modelo, que está em [Desenvolvimento de Software Seguro](/disciplinas/desenvolvimento-de-software-seguro/tudo-que-entra-passa-pela-mesa), são 2ⁿ − 1 tentativas:

| Quantos `a` | Tentativas |
|---|---|
| 5 | 31 |
| 10 | 1.023 |
| 20 | 1.048.575 |

Cada letra a mais **dobra** o trabalho. Com todos os caminhos juntos, 20 letras são 20 passos. Russ Cox mediu a diferença com outra expressão do mesmo tipo, `a?` repetido 29 vezes seguido de `a` repetido 29 vezes: [mais de um minuto contra vinte milionésimos de segundo](https://swtch.com/~rsc/regexp/regexp1.html), com um texto de 29 letras.

Quando alguém provoca isso de propósito, o nome é [ReDoS](https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS).

A [demonstração](/laboratorio/seguir-todos-os-caminhos) lê `0110` com todos os caminhos juntos, dá nome às listas, faz o passo sem ler nada e põe os dois jeitos de rodar numa corrida.

## Passo a passo: revisar uma expressão regular
1. Procure repetição dentro de repetição: `(a+)+`, `(\d*)*`.
2. Procure alternativas que aceitam a mesma coisa: `(a|a)*`.
3. Reescreva para que cada texto só possa ser lido de **um** jeito.
4. Teste com um texto longo que **quase** passa.
5. Limite o tamanho do texto antes de aplicar a expressão.
6. Se o texto vem de fora, prefira um motor que não volte atrás.

## Para fazer hoje
Procure no seu código uma expressão regular com `+` ou `*` dentro de parênteses repetidos. Teste-a com 25 letras que quase passam.
