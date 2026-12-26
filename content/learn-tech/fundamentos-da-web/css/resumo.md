# CSS

## A aula em cinco linhas
- Uma regra tem **seletor** (quem) e **declarações** (o quê).
- Quando duas regras discordam, a **cascata** decide: importância, lugar, especificidade e ordem.
- O que é do texto costuma passar de pai para filho. O que é da caixa, não.
- Toda caixa tem conteúdo, padding, borda e margem. Use `box-sizing: border-box`.
- Para letras, prefira `rem`. Para cores, confira o **contraste**.

# Escrever regras

## A forma
```css
/* seletor     propriedade: valor; */
a { color: blue; font-size: 1rem; }
```
O navegador ignora em silêncio o que não entende. Um valor escrito errado não dá aviso: aparece riscado nas ferramentas dele (F12).

## Onde escrever
| Lugar | Exemplo | Quando |
|---|---|---|
| arquivo próprio | `<link rel="stylesheet" href="estilo.css">` | quase sempre: serve a várias páginas |
| na página | `<style>…</style>` | uma página só, ou um teste |
| na tag | `<p style="color: red">` | evite: ganha dos seletores e se repete |

## Seletores
| Seletor | Escolhe |
|---|---|
| `p` | todos os `<p>` |
| `.aviso` | quem tem a classe `aviso` |
| `#topo` | o elemento com o id `topo` |
| `*` | todos |
| `h1, h2` | os dois |
| `p.aviso` | um `<p>` com a classe |
| `nav a` | os links dentro do `<nav>`, em qualquer nível |
| `nav > a` | só os filhos diretos |
| `h2 + p` | o `<p>` logo depois do `<h2>` |
| `h2 ~ p` | todos os `<p>` irmãos, depois do `<h2>` |

O espaço muda tudo: `p.aviso` é um parágrafo **com** a classe, e `p .aviso` é algo com a classe **dentro** de um parágrafo.

### Por atributo
| Seletor | O atributo |
|---|---|
| `[href]` | existe |
| `[type="email"]` | é igual |
| `[class~="novo"]` | contém a palavra inteira |
| `[href^="https"]` | começa com |
| `[href$=".pdf"]` | termina com |
| `[href*="loja"]` | contém o trecho |

### Pseudo-classes: um estado
| Seletor | Quando |
|---|---|
| `:link`, `:visited` | link não visitado, visitado |
| `:hover`, `:active` | mouse em cima, sendo clicado |
| `:focus-visible` | recebeu o foco, e o navegador julga útil mostrar |
| `:checked`, `:disabled`, `:required` | marcado, desligado, obrigatório |
| `:first-child`, `:last-child`, `:only-child` | primeiro, último, único filho |
| `:nth-child(even)` | filhos de número par |
| `:empty` | sem nada dentro |
| `:not(.x)` | não casa com `.x` |

Nos links, escreva nesta ordem: `:link`, `:visited`, `:hover`, `:active`. Elas têm o mesmo peso, e a última que valer ganha.

### Pseudo-elementos: uma parte
`::first-letter`, `::first-line`, `::selection`, `::marker` (o ponto ou o número do item da lista), `::before` e `::after`. Os dois últimos criam uma caixa, e só aparecem com `content`.

# Quem ganha

## A cascata
Para cada propriedade, o navegador decide nesta ordem:

1. **`!important`** ganha do que não tem.
2. O **`style` na tag** ganha dos seletores.
3. Entre seletores, ganha a maior **especificidade**.
4. No empate, ganha a regra que **veio por último**.

Isto vale para o CSS da sua página, sem camadas (`@layer`). Há mais regras, como a do CSS padrão do navegador, que perde para o seu.

## A especificidade
São três colunas: **ids - classes - elementos**.

| Seletor | Peso |
|---|---|
| `*` | 0-0-0 |
| `li` | 0-0-1 |
| `li::marker` | 0-0-2 |
| `.novo`, `[href]`, `:hover` | 0-1-0 |
| `nav a.ativo` | 0-1-2 |
| `#menu a:hover` | 1-1-1 |

Compare da esquerda para a direita e pare na primeira diferença. Onze classes, 0-11-0, perdem para um id, 1-0-0.

`:is()`, `:not()` e `:has()` valem o mais pesado do que têm dentro. `:where()` vale zero.

**Na prática:** use classes e deixe os ids para links e formulários. Assim os pesos ficam parecidos, e a ordem resolve.

## A herança
Se nenhuma regra fala da propriedade, ela pode vir do pai.

| Passa para o filho | Não passa |
|---|---|
| `color`, `font-*`, `line-height`, `text-align` | `border`, `margin`, `padding`, `width`, `background` |

O fundo **parece** passar porque o filho é transparente.

Uma regra direta, por mais fraca que seja, ganha da herança. Por isso `a` não fica da cor do parágrafo: o navegador tem uma regra para links.

| Valor | Faz |
|---|---|
| `inherit` | copia o do pai |
| `initial` | volta ao valor inicial da propriedade, e não ao do navegador |
| `unset` | herda, se a propriedade costuma passar; senão, `initial` |
| `revert` | volta ao que o navegador faria |

# A caixa

## As quatro partes
De dentro para fora: **conteúdo**, **padding**, **borda** e **margem**. O fundo pinta até a borda. A margem é sempre transparente.

Por padrão, `width` mede só o conteúdo:

| `width: 300px`, padding 20, borda 5 | Conteúdo | Até a borda |
|---|---|---|
| `content-box` (padrão) | 300 | 350 |
| `border-box` | 250 | 300 |

```css
*, *::before, *::after { box-sizing: border-box; }
```

## Um a quatro valores
| Escreva | Vale para |
|---|---|
| `10px` | os quatro lados |
| `10px 20px` | topo e base, lados |
| `10px 20px 30px` | topo, lados, base |
| `10px 20px 30px 40px` | topo, direita, base, esquerda |

Serve para `margin`, `padding`, `border-width`, `border-style` e `border-color`. A margem aceita valor negativo, e o padding não.

## Margens que se juntam
Na vertical, a margem de baixo de um bloco e a de cima do próximo viram uma só: vale a **maior**. Também acontece entre o pai e o primeiro filho, se não houver padding, borda ou texto entre eles. Não acontece em flex nem em grid.

## Bloco e linha
- **Bloco** (`div`, `p`, `h1`): ocupa a largura toda e começa em linha nova.
- **Linha** (`span`, `a`, `strong`): tem o tamanho do conteúdo e ignora `width` e `height`.
- **Os que ficam na linha e aceitam medida:** `img`, `button`, `input` e `select`. `display: inline-block` faz o mesmo com os outros.

## Tamanho
`max-width: 40rem` deixa o bloco encolher na tela pequena, mas não passar de 40rem na grande. Com `margin-inline: auto`, ele fica no centro.

Prefira `min-height` a `height`: com altura fixa, um texto maior vaza da caixa.

## Bordas
```css
.cartao { border: 1px solid gray; border-left-width: 4px; }
```
Sem estilo não há borda: o padrão de `border-style` é `none`. Os outros valores são `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset` e `hidden`.

# Medidas
| Unidade | É relativa a |
|---|---|
| `px` | nada: é fixa, 1/96 de polegada do CSS |
| `em` | a letra do próprio elemento. No `font-size`, a do pai |
| `rem` | a letra da página, em geral 16px |
| `%` | em `width`, a largura da caixa de fora |
| `vw`, `vh` | 1% da largura ou da altura da janela |

`em` dentro de `em` multiplica: 16 × 1,5 × 1,5 = 36. Com `rem` isso não acontece, e o texto cresce para quem aumenta a letra no navegador.

`0` não precisa de unidade.

# Cores e fundo

## Quatro escritas
| Escrita | Laranja |
|---|---|
| nome | `orange` é outro laranja: os nomes são fixos |
| `rgb(204 102 0)` | luz vermelha, verde e azul, de 0 a 255 |
| `#cc6600` ou `#c60` | os mesmos números, na base 16 |
| `hsl(30 100% 40%)` | matiz em graus, saturação e luminosidade |

A transparência vem depois de uma barra: `rgb(204 102 0 / 50%)`. As escritas antigas, com vírgulas e com `rgba()`, continuam valendo.

`opacity: 0.5` apaga o elemento inteiro, com o texto. Para clarear só o fundo, use a transparência na cor.

## Contraste
As regras de acessibilidade da W3C pedem **4,5** para texto comum e **3** para texto grande (a partir de 24px, ou de cerca de 18,7px em negrito). O cinza `#767676` no branco passa por pouco: 4,54.

## Imagem de fundo
```css
.topo { background: url("praia.jpg") center / cover no-repeat; }
```
`cover` cobre a caixa e corta o que passa. `contain` mostra a imagem inteira e pode deixar sobra.

Uma imagem de fundo não tem texto alternativo. Se ela informa algo, use `<img alt="…">`.

# Movimento
```css
.botao { transition: background-color .2s; }
@media (prefers-reduced-motion: reduce) {
  .botao { transition: none; }
}
```
`transition` suaviza a mudança de um estado para outro. `@keyframes` com `animation` descreve um movimento próprio. Algumas pessoas passam mal com movimento e avisam no sistema: a segunda regra respeita isso.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| some 1000, 100, 10 e 1 | são colunas. Onze classes não passam de um id |
| o fundo é herdado | não é. O filho é transparente |
| `px` é relativo ao pixel da tela | é uma unidade absoluta do CSS |
| `ul::marker` muda o marcador | o marcador é do item: `li::marker` |
| `img`, `button`, `input` e `select` ignoram largura e altura | eles ficam na linha, mas aceitam |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. `.menu a` e `a.menu` escolhem os mesmos elementos?
2. Um `<p>` com margem de 20 em cima vem depois de um com 30 embaixo. Qual é a distância?
3. Por que `border: red` não mostra nada?

<details>
<summary>Respostas</summary>

1. Não. O primeiro escolhe links dentro de algo com a classe. O segundo, links que têm a classe.
2. 30: vale a maior.
3. Falta o estilo, e o padrão é `none`.

</details>
