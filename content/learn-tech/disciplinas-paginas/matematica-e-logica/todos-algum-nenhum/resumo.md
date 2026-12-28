# Todos, algum, nenhum

"Todos os voluntários confirmaram." Na planilha, a lista estava vazia: ninguém tinha se inscrito. E o sistema mostrou o aviso verde. Ele estava errado?

## A ideia central: uma frase com vaga precisa de um grupo

"x confirmou" não é verdadeiro nem falso: falta dizer quem é x. É uma **sentença aberta**, ou **predicado**. Ela fecha de dois jeitos: pondo um nome, "Ana confirmou", ou dizendo **quantos**:

| Em português | Símbolo | Em JavaScript | Falso quando |
|---|---|---|---|
| todos confirmaram | ∀x P(x) | `lista.every(p)` | **um** não confirmou |
| algum confirmou | ∃x P(x) | `lista.some(p)` | **ninguém** confirmou |
| exatamente um | ∃!x P(x) | `lista.filter(p).length === 1` | zero, ou dois ou mais |
| nenhum | ¬∃x P(x) | `!lista.some(p)` | um confirmou |

O grupo de onde x sai é o **universo**. "Todos são maiores de idade" pode ser verdade na cozinha e falso na festa. E o **conjunto verdade** é quem torna a frase verdadeira: o resultado do `filter`.

"Todos" é um grande **E**; "algum", um grande **OU**.

## Exemplo completo: o aviso verde

```js
const cozinha = [{ nome: 'Ana', confirmou: true }, { nome: 'Beto', confirmou: false }];
const portaria = [];
const confirmou = (pessoa) => pessoa.confirmou;

const situacao = (equipe) => {
  if (equipe.length === 0) return 'ninguém inscrito';
  return equipe.every(confirmou) ? 'todos confirmaram' : 'falta gente';
};
console.log(portaria.every(confirmou), portaria.some(confirmou));
console.log(situacao(cozinha), '|', situacao(portaria));
```
```tela
true false
falta gente | ninguém inscrito
```

Num grupo vazio, "todos" é **verdadeiro**: não há ninguém que tenha deixado de confirmar. O computador estava certo; a pergunta é que era outra. Quem quer "há gente e todos confirmaram" tem de escrever as duas partes.

## Negar sem errar

| Frase | Negação certa | Engano comum |
|---|---|---|
| **todos** vieram | **algum não** veio | ~~ninguém veio~~ |
| **algum** veio | **ninguém** veio | ~~algum não veio~~ |
| **nenhum** estragou | **algum** estragou | ~~todos estragaram~~ |

A regra, para “todos” e “algum”: troque o quantificador e negue o que vem depois. “Nenhum estragou” já traz o “não” dentro: a negação é só “algum estragou”. Para derrubar um "todos", basta **um**. Para derrubar um "algum", é preciso olhar **o grupo inteiro**.

## A ordem muda tudo
- "Para cada barraca, **existe** alguém que tem a chave": cada uma com seu responsável.
- "**Existe** alguém que, para toda barraca, tem a chave": uma pessoa com todas.

```js
const chaves = { milho: ['Ana'], pescaria: ['Beto'], caldo: ['Ana', 'Caio'] };
const pessoas = ['Ana', 'Beto', 'Caio'];
const barracas = Object.keys(chaves);
console.log(barracas.every((b) => pessoas.some((p) => chaves[b].includes(p))));
console.log(pessoas.some((p) => barracas.every((b) => chaves[b].includes(p))));
```
```tela
true
false
```

A segunda frase implica a primeira. A primeira não implica a segunda.

## Variável presa e variável livre
Em "existe x com x + y < 8", o x está **preso** ao "existe". O y está **livre**: sem dizer quem é y, não há resposta. No código acima, `p` e `b` estão presos à função que os recebe; `chaves` vem de fora. Uma regra com variável livre está incompleta: "o voluntário avisa **o responsável**". Qual?

## Fatos, regras e o "não sei"
A linguagem Prolog guarda fatos, `cuida(beto, pescaria)`, e regras, e responde a perguntas. Se nenhum fato ou regra prova o que se perguntou, ela responde que não. Isso quer dizer "não consegui provar", e não "é mentira". O mesmo vale para uma busca vazia: a pessoa não está **no cadastro**. Ela pode existir.

## Cuidado com o material
Dois enganos, conferidos na página:

- O material troca "algum é ímpar" por "1 é ímpar **e** 3 é ímpar **e**…". Com "e", vira "todos". O certo é **ou**, passando por **todo** o universo, de 1 a 7.
- Ele diz que "existe alguém elegante" é verdadeiro num grupo só de pessoas que **não** são elegantes. É falso: ali ninguém serve de exemplo.

## Passo a passo: escrever uma regra com "todos"
1. Diga o universo: todos **quem**?
2. Diga o que acontece se não houver ninguém.
3. Escreva a negação. Ela é a mensagem de erro.
4. Se há dois quantificadores, leia nas duas ordens e escolha.
5. Procure variáveis livres: "o responsável", "a data", "o valor" de quem?

## Para fazer hoje
- [ ] Achei um "todos" num sistema ou numa regra e perguntei o que acontece com zero.
