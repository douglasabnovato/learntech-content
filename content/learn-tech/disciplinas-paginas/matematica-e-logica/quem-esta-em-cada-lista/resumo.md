# Quem está em cada lista

A rua vai fazer uma festa junina. Dona Célia tem duas listas de voluntários: cozinha, com quatro nomes, e barraca, com três. Quantas camisetas ela encomenda? Sete, se ninguém estiver nas duas.

## A ideia central: juntar não é somar

Um **conjunto** é uma coleção em que só importa quem está dentro. Não há ordem nem repetição: {Ana, Beto} e {Beto, Ana, Ana} são o mesmo conjunto.

| Operação | Símbolo | Quem fica | Na festa |
|---|---|---|---|
| união | A ∪ B | quem está em **pelo menos um** | quem ganha camiseta |
| interseção | A ∩ B | quem está nos **dois** | quem precisa de turnos em horas diferentes |
| diferença | A − B | quem está em A e **não** em B | quem só cozinha |
| complementar | U − A | quem está no **universo** e fora de A | morador que não cozinha |

O **universo** é o grupo de que se fala. Sem ele, "quem não cozinha" inclui o mundo inteiro.

## Exemplo completo: a conta das camisetas

```js
const moradores = new Set(['Ana', 'Beto', 'Caio', 'Duda', 'Eva', 'Fábio', 'Gil']);
const cozinha = new Set(['Ana', 'Beto', 'Caio', 'Duda']);
const barraca = new Set(['Caio', 'Duda', 'Eva']);

const mostrar = (nome, conjunto) => console.log(`${nome}: ${[...conjunto].join(', ')} (${conjunto.size})`);
mostrar('união', cozinha.union(barraca));
mostrar('interseção', cozinha.intersection(barraca));
mostrar('só cozinha', cozinha.difference(barraca));
mostrar('fora das duas', moradores.difference(cozinha.union(barraca)));
```
```tela
união: Ana, Beto, Caio, Duda, Eva (5)
interseção: Caio, Duda (2)
só cozinha: Ana, Beto (2)
fora das duas: Fábio, Gil (2)
```

`union`, `intersection` e `difference` são recentes. Num ambiente mais antigo, a interseção é `[...cozinha].filter((n) => barraca.has(n))`.

São **cinco** camisetas. Quem soma 4 + 3 conta Caio e Duda duas vezes. Por isso se tira a interseção uma vez:

> n(A ∪ B) = n(A) + n(B) − n(A ∩ B) → 4 + 3 − 2 = 5

## Três listas
Agora são turnos, com 40 inscritos no total:

| Manhã | Tarde | Noite | M e T | M e N | T e N | Os três |
|---|---|---|---|---|---|---|
| 22 | 18 | 12 | 8 | 5 | 4 | 2 |

Quem está em dois turnos foi somado duas vezes: tire uma. Quem está nos três foi somado três vezes e tirado três vezes. Sumiu! Ponha de volta.

> 22 + 18 + 12 − 8 − 5 − 4 + 2 = **37**. Ainda há 3 pessoas sem turno.

Num desenho de três círculos, **comece pelo meio**. "M e T" são 8, mas 2 deles são dos três turnos: só 6 ficam no pedaço "M e T, sem N".

## Pertencer e estar contido

| Frase | Símbolo | Certo? |
|---|---|---|
| Ana está na cozinha | Ana ∈ cozinha | sim: Ana é um **elemento** |
| {Ana, Beto} está dentro da cozinha | {Ana, Beto} ⊂ cozinha | sim: é um **subconjunto** |
| {Ana} é um elemento da cozinha | {Ana} ∈ cozinha | não: a lista tem pessoas, não listas |

Pense em sacolas. Uma caixa de ovos dentro da sacola é **um** item. Os ovos são itens da caixa.

O conjunto **vazio**, ∅, é a sacola sem nada. Ele está contido em todos: não há nele nenhum elemento que falte no outro.

## Descrever sem listar
{x ∈ moradores | x tem mais de 18 anos} lê-se: "os moradores que têm mais de 18 anos". É o `filter` do JavaScript e o `WHERE` do SQL. A lista muda quando alguém faz aniversário; a regra, não.

## Os conjuntos de números

| Nome | Quem está | Exemplo da festa |
|---|---|---|
| ℕ naturais | contagem | 37 voluntários |
| ℤ inteiros | com os negativos | saldo de −12 fichas |
| ℚ racionais | frações de inteiros | meio quilo, 0,333… |
| ℝ reais | todos os pontos da reta | a diagonal do palco |

Cada um está contido no seguinte. O zero é natural? Depende do autor. Escreva "inteiros a partir de 0" ou "a partir de 1", e a dúvida acaba.

## Passo a passo
1. Escreva qual é o universo.
2. Dê um nome a cada conjunto e uma regra que diga quem entra.
3. Desenhe os círculos e comece pelo meio.
4. Traduza a pergunta: "em pelo menos uma" pede união; "nas duas ao mesmo tempo", interseção; "mas não", diferença. Desconfie do "e" solto: "chame quem está na cozinha **e** quem está na barraca" pede união.
5. Confira: os pedaços, somados, têm de dar o universo.

## Para fazer hoje
- [ ] Comparei duas listas minhas e contei quem está nas duas.
