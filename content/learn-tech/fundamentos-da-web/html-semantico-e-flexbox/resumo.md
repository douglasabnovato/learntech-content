# HTML semântico e flexbox

## A aula em cinco linhas
- Escolha o elemento pelo que o conteúdo **é**. A aparência vem depois, no CSS.
- `<article>` se entende sozinho, `<section>` é um assunto da página, e `<div>` é só uma caixa.
- O **flexbox** arruma itens numa direção e reparte a **sobra** ou a **falta** de espaço.
- `justify-content` segue a direção dos itens. `align-items` cruza.
- O **grid** arruma em duas direções. Os dois funcionam juntos.

# HTML semântico

## Para que serve
**Semântica** é o estudo do significado. Um HTML semântico usa o elemento que diz o que o conteúdo é, em vez de `<div>` para tudo.
- **Quem usa leitor de tela** pula de região em região e de título em título.
- **Quem usa teclado** recebe de graça o que já vem pronto: um `<button>` tem foco e aceita Enter e espaço, e um `<div>` clicável não.
- **Quem mantém o código** acha as partes sem adivinhar pelas classes.

A busca ganha menos do que se costuma dizer. O guia do Google afirma que a ordem dos títulos não muda a posição. O que pesa é o conteúdo.

## Como escolher
Pergunte nesta ordem e pare no primeiro sim:

1. São os links principais para navegar? `<nav>`
2. É o conteúdo central da página? `<main>`
3. Faz sentido sozinho, em outro site ou num leitor de notícias? `<article>`
4. Tem relação só de lado com o assunto? `<aside>`
5. É um assunto da página, com título próprio? `<section>`
6. É só uma caixa para o CSS? `<div>`

## Os cuidados de cada um
| Elemento | Atenção |
|---|---|
| `<header>` e `<footer>` | podem aparecer várias vezes. Direto na página, viram regiões. Dentro de um `<article>`, falam só dele |
| `<nav>` | se houver mais de um, dê nome: `aria-label="Principal"` |
| `<main>` | só um visível por página, e fora de `<article>`, `<aside>`, `<header>`, `<footer>` e `<nav>` |
| `<article>` | um dentro do outro quer dizer que têm relação, como a notícia e os comentários |
| `<section>` | vira região só quando tem nome, com `aria-labelledby` apontando para o título |
| `<aside>` | glossário, anúncio, links relacionados |

## Prontos para usar
| Elemento | Faz |
|---|---|
| `<details>` e `<summary>` | abre e fecha um trecho. O `<summary>` é o que fica à vista |
| `<datalist>` | sugere valores para um campo, mas aceita outros |
| `<progress>` | mostra quanto de uma tarefa já foi feito. Dê um nome com `<label>` |
| `<meter>` | mostra uma medida numa faixa, como o espaço do disco |
| `<time datetime="2026-12-26">` | diz a data de um jeito que o computador entende |
| `<mark>` | destaca um trecho, como o termo de uma busca |

# Flexbox

## Quem é quem
```css
.linha { display: flex; }
```
O elemento com `display: flex` é o **contêiner**. Os filhos **diretos** viram **itens**, e os netos não. Um item também pode ser um contêiner flex.

| No contêiner | No item |
|---|---|
| `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `align-content`, `gap` | `flex-grow`, `flex-shrink`, `flex-basis`, `flex`, `align-self`, `order` |

## Os dois eixos
| `flex-direction` | Eixo principal | Eixo cruzado |
|---|---|---|
| `row` (padrão) | horizontal | vertical |
| `column` | vertical | horizontal |

`row-reverse` e `column-reverse` invertem o começo e o fim. Em idiomas escritos da direita para a esquerda, `row` começa pela direita.

- **`justify-content`** reparte a sobra no eixo **principal**.
- **`align-items`** posiciona no eixo **cruzado**. O padrão, `stretch`, estica.
- **`align-self`** faz o mesmo para um item só.

Trocou a direção, trocaram os papéis. É a causa do "o `justify-content` parou de funcionar".

## Onde vai a sobra
Caixa de 600, três itens de 100. Sobram 300.

| `justify-content` | Espaços: antes, entre, entre, depois |
|---|---|
| `flex-start` | 0, 0, 0, 300 |
| `center` | 150, 0, 0, 150 |
| `flex-end` | 300, 0, 0, 0 |
| `space-between` | 0, 150, 150, 0 |
| `space-around` | 50, 100, 100, 50 |
| `space-evenly` | 75, 75, 75, 75 |

Sem sobra, o `justify-content` não tem o que repartir. Por isso ele some quando algum item cresce e ocupa tudo.

## Centralizar
```css
.tela { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
```
Sem a altura não há sobra na vertical, e o item não sai do lugar.

## Crescer, encolher e a base
```css
.item { flex: 1 1 200px; }   /* cresce, encolhe, base */
```
- **`flex-basis`**: o tamanho de partida. Com `auto`, vale o `width` ou o conteúdo.
- **`flex-grow`**: quantas partes da **sobra** o item leva. O padrão é 0.
- **`flex-shrink`**: quanto ele cede da **falta**, na proporção da base. O padrão é 1.

**Exemplo.** Caixa de 600, três itens de base 100, com `flex-grow` 0, 1 e 2. A sobra é 300, em 3 partes de 100. Os itens ficam com 100, 200 e 300.

O terceiro cresce o dobro do segundo. Ele não fica com o dobro do tamanho.

| Atalho | Vale | Quando usar |
|---|---|---|
| `flex: 0 1 auto` | o padrão | não cresce, e encolhe se faltar |
| `flex: 1` | `1 1 0%` | dividir por igual |
| `flex: auto` | `1 1 auto` | crescer a partir do conteúdo |
| `flex: none` | `0 0 auto` | tamanho fixo |

## O limite escondido
Um item não encolhe abaixo da sua **maior palavra**: o `min-width` padrão dele é `auto`, e não zero. Um endereço comprido empurra a página para o lado. O conserto:
```css
.item { min-width: 0; overflow-wrap: anywhere; }
```

## Quebrar a linha
`flex-wrap: wrap` deixa o item que não cabe descer. Cada linha reparte a **sua** sobra. Se o contêiner for mais alto que as linhas, `align-content` posiciona o conjunto delas.

`gap: 1rem` põe espaço **entre** os itens, e não nas pontas.

## A ordem
`order` e os valores `-reverse` mudam só o desenho. O Tab e o leitor de tela seguem o HTML. Se a ordem importa, mude o HTML.

# Grid

## A ideia
O flexbox pensa numa linha. O grid pensa em linhas **e** colunas:
```css
.pagina {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 40px;
}
```
A unidade **`fr`** é uma parte do que sobra, depois dos tamanhos fixos e dos vãos. Em 800, com um vão de 40, sobram 760: colunas de 570 e 190.

Como no flexbox, um conteúdo largo pode forçar a coluna. `minmax(0, 3fr)` tira esse limite.

## Áreas com nome
```css
.pagina {
  grid-template-areas:
    "topo  topo"
    "texto lado"
    "pe    pe";
}
.topo { grid-area: topo; }
```
O desenho no CSS mostra a página. Cada área precisa formar um retângulo.

## Colunas que se ajustam
```css
.cartoes { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1rem; }
```
Cabem quantas colunas couberem, com pelo menos 16rem. Muitas vezes isto dispensa a media query.

## Flexbox ou grid?
| Situação | Use |
|---|---|
| menu, barra de botões, itens em fila | flexbox |
| o tamanho do conteúdo manda | flexbox |
| linhas e colunas alinhadas entre si | grid |
| o desenho manda, e o conteúdo se encaixa | grid |

A página pode ser um grid, com um menu flex dentro. É o que faz o [Jornal da Vila](/fundamentos-da-web/html-semantico-e-flexbox/exemplo/index.html).

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| a busca usa as tags semânticas para dar posição | o guia do Google não promete isso. O que pesa é o conteúdo |
| a data do `<article>` vai no atributo `pubdate` | ele saiu do HTML. Use `<time datetime>` |
| `flex-grow` não funciona com `justify-content` | é o contrário: quando os itens crescem, não sobra espaço para o `justify-content` |
| `flex-grow` respeita o tamanho do conteúdo | ele reparte a sobra a partir da **base**, que nem sempre é o conteúdo |
| `align-items` centraliza no eixo vertical | só em `row`. Em `column`, ele age na horizontal |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Um comentário num blog é `<article>` ou `<section>`?
2. Dois itens com `flex: 1` têm sempre a mesma largura?
3. Por que `align-items: center` pode não mudar nada?

<details>
<summary>Respostas</summary>

1. `<article>`: ele se entende sozinho. Fica dentro do `<article>` da postagem.
2. Não. Se a maior palavra de um deles for mais larga que a metade, ele fica maior.
3. Porque a caixa tem a altura do conteúdo, e não sobra nada para repartir.

</details>
