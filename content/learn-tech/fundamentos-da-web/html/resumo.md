# HTML e elementos

## A aula em cinco linhas
- O **HTML** diz o que cada parte da página **é**: título, parágrafo, lista, link.
- Uma **tag** abre ou fecha. O **elemento** é o conjunto: abertura, conteúdo e fechamento.
- Os elementos ficam uns dentro dos outros e formam uma **árvore**.
- Escolha o elemento pelo significado. A aparência é trabalho do CSS.
- O `<head>` fala com o navegador, com os buscadores e com as redes. O `<body>` fala com as pessoas.

# O que é HTML
HTML quer dizer *HyperText Markup Language*, linguagem de marcação de hipertexto. Ele **marca** o texto, e não faz contas nem toma decisões. Por isso não é uma linguagem de programação.
```html
<p>Hoje tem <strong>sopa</strong>.</p>
```
O navegador lê o texto, monta a árvore e desenha a página. Este último passo se chama **renderizar**.

O arquivo é texto comum, com a extensão `.html`. Qualquer editor serve. Um editor de código ajuda, porque colore as tags e completa o fechamento.

# O esqueleto
```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cardápio · Cantina</title>
</head>
<body>
  <h1>Cardápio</h1>
</body>
</html>
```
| Linha | Para que serve |
|---|---|
| `<!doctype html>` | pede as regras atuais. Sem ela, o navegador imita os antigos |
| `<html lang="pt-BR">` | a raiz da árvore, com o idioma. O leitor de tela usa o idioma para escolher a voz |
| `<meta charset="utf-8">` | a tabela de letras. Vai no começo do `<head>` |
| `<meta name="viewport" ...>` | faz a página caber na largura do celular |
| `<title>` | o nome da página, na aba e na busca |
| `<body>` | tudo o que aparece |

# Tags, elementos e atributos
Alguns elementos não têm conteúdo e **não têm fechamento**: `<img>`, `<br>`, `<hr>`, `<input>`, `<meta>`, `<link>`. São os **elementos vazios**. Você vai ver `<img />` por aí: em HTML a barra é aceita e ignorada.

Os **atributos** ficam na tag de abertura e completam o elemento:
```html
<a href="contato.html" title="Endereço e horário">Contato</a>
```
Os **atributos globais** valem em qualquer elemento:

| Atributo | Para que serve |
|---|---|
| `id` | um nome único na página |
| `class` | um nome que pode se repetir, usado no CSS |
| `lang` | o idioma daquele trecho |
| `title` | uma dica que aparece com o mouse. Não ponha ali nada essencial: no toque e no teclado ela costuma não aparecer |
| `style` | CSS direto no elemento. Evite: não dá para reaproveitar |
| `hidden` | esconde o elemento |

Outros são só de alguns elementos: `href` é do link, `src` é da imagem. Alguns fazem falta de verdade: uma imagem sem `src` não mostra nada, e sem `alt` não diz nada a quem não a vê.

# A árvore
```html
<div>
  <p>Fale com <strong>Ana</strong> ou <em>Rui</em>.</p>
</div>
```
- O `<p>` é **filho** do `<div>` e **pai** do `<strong>` e do `<em>`.
- O `<strong>` e o `<em>` são **irmãos**.
- Os dois são **descendentes** do `<div>`, que é um **ancestral** deles.

**A regra:** quem abre por último fecha primeiro. `<p><strong>Ana</p></strong>` está errado. O navegador não avisa: ele conserta como pode, e o resultado pode surpreender.

# Bloco e em linha
Sem CSS, cada elemento tem um jeito de ocupar a página:

| \ | Bloco | Em linha |
|---|---|---|
| Começa linha nova | sim | não |
| Largura | toda a disponível | só a do conteúdo |
| Exemplos | `<p>`, `<h1>`, `<ul>`, `<div>` | `<a>`, `<strong>`, `<em>`, `<span>` |

Isso é a **aparência inicial**, e o CSS pode mudar. As regras de quem pode ficar dentro de quem são outra coisa. Um `<p>`, por exemplo, não aceita outro `<p>`, uma lista nem um `<div>`: o navegador fecha o parágrafo antes.

# O texto da página

## Títulos
De `<h1>` a `<h6>`, pela importância. Eles formam o sumário da página, e quem usa leitor de tela navega por eles. Use um `<h1>` para o assunto, e não pule níveis para conseguir uma letra menor: tamanho é com o CSS.

## Parágrafos e destaques
| Elemento | Diz que o trecho |
|---|---|
| `<p>` | é um parágrafo |
| `<strong>` | é importante |
| `<em>` | tem ênfase |
| `<q>` e `<blockquote>` | é citação, curta ou em bloco |
| `<code>` | é código |
| `<abbr>` | é uma abreviação |
| `<time>` | é uma data ou hora |
| `<br>` | quebra a linha onde ela faz parte do texto, como num endereço |

## Listas
`<ul>` quando a ordem não importa, e `<ol>` quando importa. Dentro delas, só `<li>`. Para termo e explicação, `<dl>`, com `<dt>` e `<dd>`.

# Links e caminhos
```html
<a href="https://horta.example/">Visite a horta</a>
```
O texto do link deve dizer aonde ele vai. "Clique aqui" não diz nada para quem ouve só a lista de links.

Estando em `/receitas/doces/bolo.html`:

| Escreva | Vai para |
|---|---|
| `torta.html` | `/receitas/doces/torta.html` |
| `fotos/bolo.jpg` | `/receitas/doces/fotos/bolo.jpg` |
| `../index.html` | `/receitas/index.html` |
| `/contato.html` | `/contato.html` |
| `#preparo` | a mesma página, no elemento com `id="preparo"` |

Nunca use o caminho do seu disco, como `C:\site\foto.jpg`: ele só existe na sua máquina. E cuide das maiúsculas: em muitos servidores, `Foto.jpg` e `foto.jpg` são arquivos diferentes.

Não confunda `<a>`, em que a pessoa clica, com `<link>`, que fica no `<head>` e liga a página a um arquivo.

# Imagens
```html
<img src="sopa.jpg" alt="Tigela de sopa de abóbora" width="640" height="400">
```
- O **`alt`** entra no lugar da imagem para quem não a vê, e também quando ela não carrega. Escreva o que a imagem informa. Se ela é só enfeite, use `alt=""`.
- **`width` e `height`** reservam o espaço, e o texto não pula quando a imagem chega.
- `<figure>` junta a imagem com a legenda, em `<figcaption>`.

# Tabelas
```html
<table>
  <caption>Preços, em reais</caption>
  <thead>
    <tr><th scope="col">Item</th><th scope="col">Pequeno</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Sopa</th><td>12</td></tr>
  </tbody>
</table>
```
`<tr>` é uma linha, `<td>` é um dado e `<th>` é um título de linha ou de coluna. Com o `<th>`, o leitor de tela pode anunciar "Sopa, Pequeno, 12", em vez de só "12".

Tabela é para dados. Para montar o layout da página, use o CSS.

# Elementos semânticos
Um `<div>` não diz nada: é uma caixa. Estes dizem:

| Elemento | O que guarda |
|---|---|
| `<header>` | a abertura da página ou de uma parte |
| `<nav>` | os links principais |
| `<main>` | o conteúdo central, um por página |
| `<article>` | algo que se entende sozinho, como uma notícia |
| `<section>` | uma parte com assunto e título próprios |
| `<aside>` | algo ao lado do assunto |
| `<footer>` | o fechamento |
| `<details>` e `<summary>` | um trecho que abre e fecha, sem JavaScript |
| `<address>` | o contato de quem fez a página ou o artigo |

Ganham quem usa leitor de tela e quem mantém o código. O `<div>` continua útil quando só o CSS precisa da caixa. A [aula de HTML semântico e flexbox](/fundamentos-da-web/html-semantico-e-flexbox) aprofunda a escolha.

# O head

## Os metadados
| Elemento | Para que serve |
|---|---|
| `<title>` | o nome da página |
| `<meta name="description">` | um resumo, que a busca pode mostrar |
| `<link rel="stylesheet">` | liga um arquivo CSS |
| `<link rel="icon">` | o ícone da aba |
| `<style>` | CSS que vale só nesta página |
| `<script defer src="...">` | um arquivo JavaScript, que roda depois de a página ser lida |
| `<base href="...">` | muda a origem de **todos** os caminhos, inclusive dos `#`. Raramente compensa |

## Buscadores
```html
<meta name="robots" content="noindex">
```
`noindex` pede para não aparecer na busca, `nofollow` para não seguir os links, e `nosnippet` para não mostrar trechos. Sem a etiqueta, vale indexar e seguir.

É um **pedido**, e não uma tranca: a página continua aberta para quem tiver o endereço. O que é privado precisa de senha.

## Redes sociais
```html
<meta property="og:title" content="Bolo de cenoura">
<meta property="og:image" content="https://cantina.example/bolo.jpg">
<meta name="twitter:card" content="summary_large_image">
```
O padrão se chama **Open Graph**. As etiquetas dele usam `property`, e as do X (antes Twitter) usam `name`.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| `alt` é um atributo global | ele só vale em `<img>`, `<area>` e `<input type="image">` |
| elementos sem fechamento se escrevem `<tag />` | em HTML a barra não faz nada. O que vale é o elemento ser vazio |
| as etiquetas `twitter:` usam `property` | `property` é do Open Graph. As do X seguem o `name`, que é o atributo do HTML para isso |
| `noarchive` esconde a cópia guardada do Google | o Google não usa mais essa regra, porque a cópia não existe mais |
| tabela só com `<td>` | o título da coluna e o da linha são `<th>` |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Qual é a diferença entre tag e elemento?
2. Quando o `alt` deve ficar vazio?
3. Por que não escolher `<h4>` só porque a letra é menor?

<details>
<summary>Respostas</summary>

1. A tag é a marca, como `<p>` ou `</p>`. O elemento é tudo: a abertura, o conteúdo e o fechamento.
2. Quando a imagem é só enfeite. Aí o leitor de tela pula.
3. Porque o nível é o lugar no sumário da página. O tamanho da letra se muda no CSS.

</details>
