# Uma imagem é uma tabela de números

O computador não vê um rosto numa foto. Ele guarda uma tabela de números. Este capítulo mostra como um desenho vira números e como os números viram desenho. É a abstração de [Partir o problema e escolher o que importa](/disciplinas/pensamento-computacional/partir-o-problema), agora com cor.

**Para quem é.** Quem gosta de foto, desenho ou jogo e quer ver os números por trás. Leia antes [Partir o problema e escolher o que importa](/disciplinas/pensamento-computacional/partir-o-problema).

## A ideia central: posição e cor
Uma imagem é uma grade. Cada quadradinho é um **pixel** e tem uma cor só.

- **Onde?** Dois números: a coluna `x` e a linha `y`. A contagem começa em **0**, no canto de cima, à esquerda. O `y` cresce para **baixo**.
- **Que cor?** Três números, de 0 a 255: quanto de **vermelho**, de **verde** e de **azul**. Em inglês, *red, green, blue*: **RGB**.

| Cor | R | G | B |
|---|---|---|---|
| preto | 0 | 0 | 0 |
| branco | 255 | 255 | 255 |
| vermelho | 255 | 0 | 0 |
| amarelo | 255 | 255 | 0 |
| cinza médio | 128 | 128 | 128 |

Vermelho com verde dá amarelo? Na tela, sim. A tinta **tira** luz do papel; a tela **soma** luz. Por isso, tudo no máximo é branco, e tudo no zero é preto.

## Exemplo completo: um rosto de 8 × 8
Desenhamos com sinais, para enxergar: `#` é preto e `.` é branco.

```js
const desenho = [
  '........',
  '.#....#.',
  '........',
  '...##...',
  '........',
  '.#....#.',
  '..####..',
  '........',
];
console.log(desenho.length, desenho[0].length, desenho[1][6], desenho[6][1]);
```
```tela
8 8 # .
```

São 8 linhas e 8 colunas. `desenho[1][6]` é a **linha** 1, **coluna** 6: um olho. No código, a linha vem primeiro; no desenho, costuma-se dizer coluna e depois linha. Trocar os dois é o engano mais comum: `desenho[6][1]` é outro lugar.

Agora, os números. Cada pixel vira uma lista com três:

```js
const PRETO = [0, 0, 0], BRANCO = [255, 255, 255];
const imagem = desenho.map((linha) => [...linha].map((sinal) => (sinal === '#' ? PRETO : BRANCO)));
console.log(imagem[1][6].join(' '), '|', imagem[0][0].join(' '));
console.log(8 * 8 * 3);
```
```tela
0 0 0 | 255 255 255
192
```

O rosto inteiro são **192 números**. Se você mandar esses números a alguém, com o aviso "8 por 8, na ordem vermelho, verde e azul", a pessoa redesenha o rosto. Sem o aviso, são só 192 números.

**Mudar um número muda o desenho.** Um nariz vermelho:

```js
const comNariz = imagem.map((linha) => linha.map((p) => [...p]));
comNariz[3][3] = [255, 0, 0];
console.log(comNariz[3].map((p) => p.join(',')).slice(2, 6).join('  '));
console.log(imagem[3][3].join(','));
```
```tela
255,255,255  255,0,0  0,0,0  255,255,255
0,0,0
```

Só meio nariz mudou: ele tem dois pixels. E a imagem original continua igual, porque mexemos numa **cópia**.

## Passo a passo: ler uma cor
1. Olhe o maior dos três números: é a cor que manda.
2. Os três iguais? É cinza, do preto ao branco.
3. Todos altos? É uma cor clara. Todos baixos? Escura.
4. Dois altos e um baixo: amarelo (R e G), magenta (R e B) ou ciano (G e B).
5. Confira num seletor de cores.

## Para fazer hoje
- [ ] Fiz um desenho de 8 × 8 num papel quadriculado e escrevi a cor de cinco pixels em números.
