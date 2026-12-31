# Do enunciado ao programa: uma eleição

O exercício pedia o programa de uma votação com dois candidatos. Cada voto é um número: 1 para José e 2 para Ana. O 9 encerra. No fim, o programa mostra quem venceu e quantos votos cada um teve.

O programa da época contava os votos direitinho. Só não dizia **quem venceu**, que era a primeira coisa pedida. Também não falava em empate, porque o enunciado não falou. Este capítulo mostra um caminho do texto ao programa em que essas perguntas aparecem antes do código.

**Antes de começar:** repetição está em [Decidir e repetir](/disciplinas/algoritmos/decidir-e-repetir), e contar por valor, em [Vetores](/disciplinas/algoritmos/vetores).

## A ideia central: do geral para o detalhe
Escreva a solução em três linhas de português. Depois abra cada linha em outras, até que cada uma vire código sem esforço. Isso se chama **refinar**.

```
receber os votos até o 9
contar cada um
dizer o resultado
```

As três já estão certas, mesmo sem detalhe. Se uma não estivesse, você descobriria agora, e não depois de cinquenta linhas.

## Exemplo completo
**1. Marque o enunciado.** O que entra, o que sai e o que ele **não disse**:

| Entra | Sai | Não disse |
|---|---|---|
| votos 1 ou 2 | vencedor | e se empatar? |
| 9, para encerrar | votos de cada um | e o voto 5? |
| | | e se o primeiro já for 9? |

A terceira coluna é a mais importante. No trabalho, você pergunta. Num exercício, decida e escreva a decisão.

**2. Decida.**
- Empate: diga que empatou e entre quem.
- Voto que não existe: conta como inválido e não vai para ninguém.
- Nenhum voto válido: diga isso, em vez de declarar um empate de zero a zero.

**3. Escreva os casos antes do código.**

| Votos | Resultado |
|---|---|
| 1, 2, 1, 9 | venceu José, 2 a 1 |
| 1, 2, 9 | empate |
| 5, 5, 9 | sem votos válidos, 2 inválidos |
| 9 | sem votos válidos |
| 1, 9, 2, 2 | venceu José: o que vem depois do 9 não conta |

**4. Refine a segunda linha.**

```
para cada voto:
  se é 9, pare
  se é de um candidato, some 1 para ele
  senão, some 1 nos inválidos
```

**5. Refine a terceira.**

```
ache a maior contagem
se ela é zero: sem votos válidos
se mais de um candidato tem essa contagem: empate
senão: venceu quem tem
```

**6. Vire código.** Cada linha do refinamento virou uma ou duas:

```js
for (const voto of votos) {
  if (voto === fim) break;
  if (Object.hasOwn(candidatos, voto)) contagem[candidatos[voto]]++;
  else invalidos++;
}
```

```js
const maior = Math.max(...Object.values(contagem));
const primeiros = Object.keys(contagem).filter((n) => contagem[n] === maior);
```

**7. Rode os cinco casos.** O programa completo:

```js
function apurar(votos, candidatos, fim = 9) {
  const contagem = Object.fromEntries(Object.values(candidatos).map((n) => [n, 0]));
  let invalidos = 0;
  for (const voto of votos) {
    if (voto === fim) break;
    if (Object.hasOwn(candidatos, voto)) contagem[candidatos[voto]]++;
    else invalidos++;
  }
  const maior = Math.max(...Object.values(contagem));
  const primeiros = Object.keys(contagem).filter((n) => contagem[n] === maior);
  const resultado = maior === 0 ? "sem votos válidos" : primeiros.length > 1 ? `empate: ${primeiros.join(" e ")}` : `venceu ${primeiros[0]}`;
  return { contagem, invalidos, resultado };
}
```

## O que o refinamento trouxe de graça
Os candidatos entram como dado: `{ 1: "José", 2: "Ana" }`. Com um terceiro, muda essa linha, e nada mais. No programa da época, seriam outra variável, outro `if` e outra linha no resultado.

**Separe três coisas:** ler, calcular e mostrar. A função `apurar` só calcula. Por isso dá para testá-la com uma lista, sem digitar votos em caixas de pergunta.

## Um detalhe da época
O programa mostrava a lista de votos assim: para os votos 1, 2, 1 e 5, aparecia "2; 1; 5; 9;". Faltava o primeiro, e o 9 de encerrar entrou.

A linha que mostra estava **depois** da que lê o próximo. O lugar dela é antes: use o voto que você tem e só então peça outro.

```
leia o voto
enquanto não é 9:
  mostre e conte o voto
  leia o próximo      ← sempre a última linha
```

## Passo a passo
1. Marque o que entra, o que sai e o que não foi dito.
2. Pergunte ou decida. Escreva a decisão.
3. Faça de três a cinco casos, com a resposta.
4. Escreva a solução em três linhas.
5. Abra cada linha até ela ficar óbvia.
6. Vire código, separando ler, calcular e mostrar.
7. Rode os casos. Releia o enunciado e confira se tudo o que ele pediu saiu.

## Para fazer hoje
Pegue um pedido que você recebeu, de trabalho ou de casa. Faça as três colunas: entra, sai, não disse. Mande a terceira para quem pediu.
