# A tabela que lê o programa

No capítulo 5, três funções leram uma conta. E se a linguagem tiver duzentas regras? Dá para tirar da gramática uma **tabela**, e um programa de quinze linhas lê qualquer gramática do tipo certo, como a **LL(1)** logo abaixo. É assim que muitas linguagens são lidas.

**Antes de começar:** a recursão à esquerda, do [capítulo 8](/disciplinas/linguagens-formais/arrumar-a-gramatica), e a pilha, do [capítulo 4](/disciplinas/linguagens-formais/o-que-falta-quando-falta-memoria).

## A ideia central: toda gramática já é uma máquina com pilha
Ponha na pilha o primeiro nome da gramática. Depois, só há dois movimentos:

- no topo há um **nome**: troque-o por uma das regras dele;
- no topo há uma **letra**: ela tem de ser igual à que se está lendo. Tire as duas.

Acabou o texto e a pilha está vazia: aceito. Um estado só basta. Essa máquina **aposta**: quando o nome tem várias regras, ela segue todas.

Diferente do que houve no [capítulo 2](/disciplinas/linguagens-formais/seguir-todos-os-caminhos), aqui as apostas dão mais poder. Um texto igual ao seu contrário, como `abba`, pede adivinhar o meio, e **nenhuma** máquina com pilha faz isso sem apostar.

Para ler rápido, queremos não apostar: olhar **a próxima letra** e saber a regra. É a análise **LL(1)**: lê da esquerda, abre primeiro o nome da esquerda, olha 1 à frente.

## Primeiros e seguintes
A gramática das contas, sem recursão à esquerda:

```text
E → T E'
E' → + T E' | ε
T → F T'
T' → * F T' | ε
F → n | ( E )
```

Duas perguntas sobre cada nome:

- **Primeiros** (FIRST): com que letras pode começar o que ele gera?
- **Seguintes** (FOLLOW): que letras podem vir logo **depois** dele? O `$` é o fim do texto.

| Nome | Primeiros | Some? | Seguintes |
|---|---|---|---|
| `E` | `n` `(` | não | `$` `)` |
| `E'` | `+` | sim | `$` `)` |
| `T` | `n` `(` | não | `+` `$` `)` |
| `T'` | `*` | sim | `+` `$` `)` |
| `F` | `n` `(` | não | `*` `+` `$` `)` |

Aqui, os seguintes só servem a quem some: `E'` some quando a próxima letra é o que vem depois dele. Na leitura de baixo para cima, eles voltam, para decidir a hora de juntar.

## Exemplo completo: a tabela e a leitura de `n+n`
Para cada regra, marque as letras com que ela começa. Se ela pode sumir, marque também os seguintes do nome:

| \ | `n` | `(` | `+` | `*` | `)` | `$` |
|---|---|---|---|---|---|---|
| `E` | `T E'` | `T E'` | – | – | – | – |
| `E'` | – | – | `+ T E'` | – | `ε` | `ε` |
| `T` | `F T'` | `F T'` | – | – | – | – |
| `T'` | – | – | `ε` | `* F T'` | `ε` | `ε` |
| `F` | `n` | `( E )` | – | – | – | – |

O traço é erro, e a linha diz o que cabia. Com `n+*`: "esperava n ou (, veio *". O programa que usa a tabela é este:

```js
const tabela = {
  E: { n: "T E'", '(': "T E'" },
  "E'": { '+': "+ T E'", ')': '', $: '' },
  T: { n: "F T'", '(': "F T'" },
  "T'": { '+': '', '*': "* F T'", ')': '', $: '' },
  F: { n: 'n', '(': '( E )' },
};
function ler(texto) {
  const pilha = ['$', 'E'], letras = [...texto, '$'];
  let i = 0;
  while (pilha.length) {
    const topo = pilha.pop(), cabe = tabela[topo];
    if (!cabe && topo !== letras[i]) return `esperava ${topo}, veio ${letras[i]}`;
    if (!cabe) i++;
    else if (!(letras[i] in cabe)) return `esperava ${Object.keys(cabe).join(' ou ')}, veio ${letras[i]}`;
    else pilha.push(...cabe[letras[i]].split(' ').filter(Boolean).reverse());
  }
  return 'certo';
}
console.log(ler('n+n'), '/', ler('n+*')); // certo / esperava n ou (, veio *
```

A leitura, com o topo da pilha à esquerda:

| Pilha | Falta ler | Faz |
|---|---|---|
| `E $` | `n+n$` | `E → T E'` |
| `T E' $` | `n+n$` | `T → F T'` |
| `F T' E' $` | `n+n$` | `F → n` |
| `n T' E' $` | `n+n$` | `confere n` |
| `T' E' $` | `+n$` | `T' → ε` |
| `E' $` | `+n$` | `E' → + T E'` |
| `+ T E' $` | `+n$` | `confere +` |
| `T E' $` | `n$` | `T → F T'` |
| `F T' E' $` | `n$` | `F → n` |
| `n T' E' $` | `n$` | `confere n` |
| `T' E' $` | `$` | `T' → ε` |
| `E' $` | `$` | `E' → ε` |
| `$` | `$` | `fim` |

Se uma casa recebesse **duas** regras, a gramática não seria LL(1). Há três causas:

1. **recursão à esquerda:** as duas regras começam igual;
2. **começo comum:** `A → n | n ( L )`. Conserte **fatorando**: `A → n R` e `R → ( L ) | ε`;
3. **quem some** pode ser seguido pela mesma letra com que outra regra dele começa.

As funções do capítulo 5 são essa tabela escrita à mão. A pilha é a das chamadas. O nome é **descendente recursivo**.

## De baixo para cima
O outro jeito começa pelas letras e **junta**. Só há dois movimentos: **empilhar** a próxima letra, ou **reduzir**, trocando o lado direito de uma regra, que está no topo, pelo nome dela. É a análise **LR**. Aqui, a gramática pode ter recursão à esquerda, a do capítulo 5 sem mexer:

```text
E → E + T | T
T → T * F | F
F → n | ( E )
```

Com o topo da pilha à direita:

| Pilha | Falta ler | Faz |
|---|---|---|
| (nada) | `n+n*n$` | `empilha n` |
| `n` | `+n*n$` | `reduz F → n` |
| `F` | `+n*n$` | `reduz T → F` |
| `T` | `+n*n$` | `reduz E → T` |
| `E` | `+n*n$` | `empilha +` |
| `E +` | `n*n$` | `empilha n` |
| `E + n` | `*n$` | `reduz F → n` |
| `E + F` | `*n$` | `reduz T → F` |
| `E + T` | `*n$` | `empilha *` |
| `E + T *` | `n$` | `empilha n` |
| `E + T * n` | `$` | `reduz F → n` |
| `E + T * F` | `$` | `reduz T → T * F` |
| `E + T` | `$` | `reduz E → E + T` |
| `E` | `$` | `aceita` |

O momento decisivo é `E + T` com `*` à frente. Reduzir ali somaria primeiro. A tabela manda **empilhar**, porque depois de um `E` nunca vem `*`.

### Como a máquina sabe
Cada estado é uma lista de **itens**: regras em que posso estar, com um ponto que marca até onde já li. O estado 9 é o do momento decisivo:

```text
E → E + T ·
T → T · * F
```

O primeiro diz: "a regra acabou, posso reduzir". O segundo: "se vier `*`, continuo". Com `*`, empilha. Reduz só com o que está nos **seguintes** de `E`: `+`, `)` e `$`. Não há letra nas duas listas, e por isso não há dúvida.

Para montar os estados:

1. acrescente uma regra de partida, `S' → E`, e comece com o ponto na frente dela;
2. **fechar:** se o ponto está antes de um nome, entram as regras dele, com o ponto no começo;
3. **andar:** para cada símbolo depois do ponto, passe o ponto por cima e feche. É outro estado, ou um que já existe;
4. repita até não nascer nenhum.

São **12** estados para esta gramática. Com as regras numeradas, 1 `E → E + T`, 2 `E → T`, 3 `T → T * F`, 4 `T → F`, 5 `F → n`, 6 `F → ( E )`, a tabela inteira é esta. **e4** é "empilhe e vá para o estado 4"; **r2**, "reduza pela regra 2". As três últimas colunas dizem aonde ir depois de reduzir, e o traço é erro:

| Estado \ letra | n | ( | + | * | ) | $ | E | T | F |
|---|---|---|---|---|---|---|---|---|---|
| 0 | e4 | e5 | – | – | – | – | 1 | 2 | 3 |
| 1 | – | – | e6 | – | – | aceita | – | – | – |
| 2 | – | – | r2 | e7 | r2 | r2 | – | – | – |
| 3 | – | – | r4 | r4 | r4 | r4 | – | – | – |
| 4 | – | – | r5 | r5 | r5 | r5 | – | – | – |
| 5 | e4 | e5 | – | – | – | – | 8 | 2 | 3 |
| 6 | e4 | e5 | – | – | – | – | – | 9 | 3 |
| 7 | e4 | e5 | – | – | – | – | – | – | 10 |
| 8 | – | – | e6 | – | e11 | – | – | – | – |
| 9 | – | – | r1 | e7 | r1 | r1 | – | – | – |
| 10 | – | – | r3 | r3 | r3 | r3 | – | – | – |
| 11 | – | – | r6 | r6 | r6 | r6 | – | – | – |

É a versão simples, **SLR**. A **LALR** e a **LR(1)** olham melhor o que pode vir depois. Cada uma aceita tudo o que a anterior aceita, e mais: SLR, depois LALR, depois LR(1).

| Pergunta \ leitura | LL(1) | LR |
|---|---|---|
| ordem | de cima para baixo | de baixo para cima |
| decide | ao **começar** a regra | ao **terminar** a regra |
| recursão à esquerda | não aceita | aceita |
| à mão | fácil | quase nunca |
| mensagem de erro | clara: sabe o que esperava | dá mais trabalho |

Toda gramática LL(1) é também LR(1), e há muitas LR(1) que não são LL(1).

A [demonstração](/laboratorio/a-tabela-que-le-o-programa) lê `n+n` de cima para baixo e `n+n*n` de baixo para cima, para num erro e mostra uma casa com duas ordens.

## Quando a tabela reclama
Na gramática ambígua `E → E + E | E * E | n`, depois de `E + E` com `*` à frente, cabem os dois: empilhar e reduzir. É um **conflito**. Ela tem **quatro**. Nenhuma gramática ambígua escapa: ambígua, sempre há conflito. O contrário não vale: há gramáticas sem ambiguidade que também dão conflito.

## Passo a passo
1. Escreva a gramática com um andar por força, como no capítulo 5.
2. Vai escrever à mão? Tire a recursão à esquerda e fatore.
3. Calcule primeiros e seguintes, e preencha a tabela.
4. Duas regras numa casa? Volte à gramática. Não escolha uma ao acaso.
5. Vai usar um gerador? Leia **todo** aviso de conflito.
6. Teste com textos certos, errados e cortados no meio.

## Para fazer hoje
Escolha uma linguagem que você usa e procure a gramática dela na documentação. Ache a regra do "se" e veja como ela resolve o "senão".
