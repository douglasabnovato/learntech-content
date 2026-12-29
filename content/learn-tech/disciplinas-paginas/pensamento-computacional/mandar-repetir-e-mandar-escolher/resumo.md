# Mandar repetir e mandar escolher

Uma foto comum tem milhões de pixels. Escrever uma ordem para cada um levaria anos. Duas ideias resolvem: **repetir** e **escolher**. Com elas, fazemos filtros de imagem de verdade.

**Para quem é.** Quem vai escrever as primeiras linhas de código. Leia antes [Uma imagem é uma tabela de números](/disciplinas/pensamento-computacional/uma-imagem-e-uma-tabela).

## A ideia central: quatro peças

| Peça | Em português | Em JavaScript |
|---|---|---|
| variável | guarde isto com um nome | `let soma = 0;` |
| expressão | faça esta conta | `soma + 10` |
| repetição | para cada um, faça | `for (const [r, g, b] of pixels) { … }` |
| escolha | se for assim, faça | `if (r > 200) { … } else { … }` |

O sinal `=` quer dizer **guarde**, e não "é igual". `soma = soma + 10` é uma ordem: pegue o que está em `soma`, some 10 e guarde de volta.

## Exemplo completo: filtros numa fila de pixels
Para enxergar, usamos quatro pixels em vez de milhões: vermelho, laranja, cinza e branco.

```js
const pixels = [[255, 0, 0], [255, 128, 0], [100, 100, 100], [255, 255, 255]];
const mostrar = (lista) => console.log(lista.map((p) => p.join(',')).join('  '));
mostrar(pixels);
```
```tela
255,0,0  255,128,0  100,100,100  255,255,255
```

Não é preciso entender cada palavra. `const` guarda algo com um nome, e `mostrar` só escreve a fila na tela.

**Inverter.** O claro vira escuro. A regra, para cada número: 255 menos ele.

```js
const invertida = [];
for (const [r, g, b] of pixels) {
  invertida.push([255 - r, 255 - g, 255 - b]);
}
mostrar(invertida);
```
```tela
0,255,255  0,127,255  155,155,155  0,0,0
```

Uma regra e uma volta para cada pixel. Com dez milhões deles, o código seria o mesmo.

**Escolher.** Quero deixar em cinza tudo o que não é avermelhado. O que é "avermelhado"? Esta é a parte da pessoa. Uma definição: o vermelho passa do dobro do verde e do dobro do azul.

```js
const destaque = [];
for (const [r, g, b] of pixels) {
  if (r > 2 * g && r > 2 * b) {
    destaque.push([r, g, b]);
  } else {
    const media = Math.round((r + g + b) / 3);
    destaque.push([media, media, media]);
  }
}
mostrar(destaque);
```
```tela
255,0,0  128,128,128  100,100,100  255,255,255
```

O laranja virou cinza: 255 não passa do dobro de 128, que é 256. Por **um** número. O computador não acha isso injusto. Se o laranja deveria ficar, quem muda é a regra.

**O teste de mesa do `if`:**

| Pixel | r > 2 × g? | r > 2 × b? | Resultado |
|---|---|---|---|
| 255, 0, 0 | sim | sim | fica |
| 255, 128, 0 | **não** | sim | cinza |
| 100, 100, 100 | não | não | cinza |
| 255, 255, 255 | não | não | cinza |

## Cuidado com o material
O texto da disciplina apresenta `SimpleImage`, `getPixel` e `print` como parte do JavaScript, e escreve a repetição como `for (pixel: img)`. São peças do ambiente de aula. No JavaScript do navegador, `SimpleImage` e `getPixel` não existem, e `print()` abre a janela da impressora. A repetição se escreve `for (const pixel of lista)`, e os pixels vêm do *canvas*.

```js
try { new Function('for (pixel: img) { }'); } catch (erro) { console.log(erro.name); }
```
```tela
SyntaxError
```

## Passo a passo: do pedido ao laço
1. Resolva para **um** item, à mão.
2. Escreva a regra com nomes, e não com os números daquele item.
3. Pergunte: há caso diferente? Escreva o `if`.
4. Ponha dentro do `for`.
5. Teste com três ou quatro itens que você já sabe responder.
6. Teste as pontas: o 0, o 255 e a lista vazia.

## Continue por aqui
O próximo passo, com funções e erros, está em [Algoritmos](/disciplinas/algoritmos) e, em Python, em [O mesmo problema de três jeitos](/disciplinas/paradigmas-em-python/o-mesmo-problema-de-tres-jeitos).

**Referência.** Conteúdo criado a partir do estudo da disciplina de Pensamento Computacional do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.

## Para fazer hoje
- [ ] Num computador, abri o console do navegador (em muitos, a tecla F12 e a aba "Console"), rodei a soma de 1 a 100 dos exercícios e troquei um número. Nunca colo ali um código que alguém me mandou sem explicar.
