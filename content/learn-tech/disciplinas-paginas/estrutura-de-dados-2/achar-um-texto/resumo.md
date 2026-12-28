# Achar um texto

## A ideia do capítulo em quatro linhas
- Procurar uma palavra num texto é pôr o **padrão** embaixo do **texto** e fazer ele andar até casar.
- A força bruta anda sempre uma casa e esquece tudo o que já leu.
- As outras buscas estudam o padrão antes de começar. Assim, andam mais casas ou leem menos letras.
- Não há uma melhor para tudo. Depende do tamanho do padrão e de quantas letras diferentes existem.

Neste capítulo, `n` é o tamanho do texto, `m` é o do padrão, e as posições são contadas do zero.

## Força bruta
Ponha o padrão na posição 0 e compare letra por letra. Se falhar, ande uma casa e recomece.

Em textos comuns, ela vai bem: quase sempre falha logo na primeira letra. No pior caso, com letras muito repetidas, faz perto de `n · m` comparações.

## KMP
O nome vem de Knuth, Morris e Pratt.

### A ideia
Quando a falha acontece, as letras que já casaram são conhecidas: são o começo do padrão. Não é preciso ler de novo. Basta saber **quanto delas ainda serve**.

### A tabela de prefixos
Para cada trecho inicial do padrão, ela guarda o tamanho do maior começo que também é o fim do trecho, sem contar o trecho inteiro.

| Letra | A | N | A | N | A | S |
|---|---|---|---|---|---|---|
| Prefixo | 0 | 0 | 1 | 2 | 3 | 0 |

Em `ANANA`, o começo `ANA` também é o fim. O valor é 3.

### A busca
Se 5 letras casaram e a sexta falhou, a tabela diz 3. O padrão anda 2 casas, e 3 letras já estão certas. O `i` do texto **nunca volta**.

São no máximo `2n` comparações na busca, mais as da tabela. Como o texto só anda para a frente, o KMP serve também para dados que chegam aos poucos.

## Horspool
É uma versão simples do algoritmo de Boyer e Moore. Muita gente chama de BMH.

### A ideia
Compare o padrão **de trás para a frente**. Depois, olhe a letra do texto que está embaixo da última do padrão, e só ela decide o salto:
- se ela não aparece no padrão, ele pula inteiro: `m` casas;
- se aparece, ele anda até pôr essa letra embaixo dela.

### A tabela de saltos
Para `MALA`:

| Letra | M | A | L | outras |
|---|---|---|---|---|
| Salto | 3 | 2 | 1 | 4 |

O salto é a distância da letra até o fim do padrão. Se ela se repete, vale a mais perto do fim. A **última letra não conta**: a distância dela é 0, e o padrão não andaria.

Na prática, muitas letras do texto nem são lidas. No pior caso, ele é tão lento quanto a força bruta.

## Sunday
É de Daniel Sunday, de 1990. Também aparece com os nomes BMHS e *Quick Search*.

### A ideia
O Horspool decide o salto pela letra embaixo da última do padrão. O Sunday olha uma casa adiante: a letra **logo depois** da janela.

O padrão vai andar pelo menos uma casa. Então essa letra estará embaixo dele na próxima tentativa, de qualquer jeito:
- se ela não aparece no padrão, ele pula por cima dela: `m + 1` casas;
- se aparece, ele anda até pôr essa letra embaixo dela.

### A tabela
Para `MALA`:

| Letra | M | A | L | outras |
|---|---|---|---|---|
| Horspool | 3 | 2 | 1 | 4 |
| Sunday | 4 | 1 | 2 | 5 |

Aqui a **última letra conta**. O A do fim está a uma casa da letra seguinte, e o salto é 1, nunca 0. No Horspool, quem vale para o A é o do meio.

### A busca
Procurando `MALA` em `VI UMA MALA`:

| O padrão começa em | Letra depois da janela | Salto |
|---|---|---|
| 0 | M | 4 |
| 4 | A | 1 |
| 5 | L | 2 |
| 7 | não há: achou, e o texto acabou | |

O fim pede cuidado: na última janela **não há letra seguinte**. Um programa que lê mesmo assim passa do fim do texto.

### Ele salta mais. É sempre melhor?
Não. Média de comparações, em milhares, num texto sorteado de 100 mil letras, com padrão de 8 letras:

| Letras diferentes | Horspool | Sunday |
|---|---|---|
| 26 | 15 | 14 |
| 4 | perto de 40 | perto de 45 |
| 2 | perto de 127 | perto de 140 |

Com muitas letras, o salto maior ajuda um pouco. Com poucas, ele fez mais comparações nesta medida. No pior caso, os dois são tão lentos quanto a força bruta.

> **Fonte:** Christian Charras e Thierry Lecroq, [Quick Search algorithm](https://monge.univ-eiffel.fr/~lecroq/string/node19.html). As medidas são nossas.

## Shift-And
Guarda, num número inteiro, um bit para cada letra do padrão. O bit `j` ligado quer dizer: as `j + 1` primeiras letras do padrão terminam aqui.

A cada letra do texto:
1. desloque os bits uma casa e ligue o primeiro;
2. faça um "e" com a **máscara** da letra, que diz em que posições do padrão ela aparece.

Se o último bit ligou, achou. São sempre as mesmas poucas contas por letra. O limite é o tamanho do número: 64 letras, no código daqui. A mesma ideia foi adaptada para aceitar erros de digitação, no programa `agrep` ([Wikipedia, Bitap algorithm](https://en.wikipedia.org/wiki/Bitap_algorithm)).

## Rabin-Karp
Transforma o padrão e cada janela do texto em **números**, e compara os restos da divisão por um primo.

Quando a janela anda, o número novo sai do anterior: tire a letra que saiu, multiplique e some a que entrou. É uma conta só, seja qual for o tamanho do padrão.

Restos diferentes: não é ali, com certeza. Restos iguais: **pode** ser. É preciso conferir as letras.

## Comparando
Comparações de letras, em média, num texto sorteado de 100 mil letras, com padrão de 8 letras:

| Letras diferentes | Força bruta | KMP | Horspool |
|---|---|---|---|
| 26 | 104 mil | 104 mil | 15 mil |
| 4 | perto de 133 mil | perto de 125 mil | perto de 40 mil |
| 2 | perto de 199 mil | perto de 142 mil | perto de 127 mil |

E no pior caso de cada um, com o mesmo tamanho:

| Busca | Comparações |
|---|---|
| Força bruta | quase 800 mil |
| KMP | quase 200 mil |
| Horspool | quase 800 mil |

O Shift-And não compara letras. O Rabin-Karp só compara quando os restos são iguais. Os dois gastam em contas: esta tabela não mostra o tempo deles.

A [demonstração](/laboratorio/achar-um-texto) mostra cinco dessas buscas, passo a passo. A do Sunday não está nela.

## Para conferir se entendeu
1. O que o KMP sabe, e a força bruta não?
2. Por que o Horspool pula mais quando o padrão é longo?
3. No Rabin-Karp, restos iguais bastam?

<details>
<summary>Respostas</summary>

1. Quanto do que já casou ainda serve depois de uma falha. Por isso, não volta no texto.
2. Porque uma letra que não está no padrão permite pular `m` casas.
3. Não. Dois textos diferentes podem ter o mesmo resto. É preciso conferir as letras.

</details>
