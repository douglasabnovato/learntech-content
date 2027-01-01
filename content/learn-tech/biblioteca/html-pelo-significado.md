# HTML pelo significado: a página de uma receita

**O que é.** Um jeito de escolher a etiqueta certa perguntando o que cada pedaço é, com uma página inteira de exemplo.

**Para quem.** Quem está começando em HTML e tenta decorar a lista de etiquetas.

**O que foi lido.** Um resumo curto de etiquetas HTML, entregue numa aula, lido inteiro. Ele é de outra pessoa, e nada foi copiado. A tabela por significado, a página, os testes e os exercícios são nossos.

**De qual site é.** Este texto é do [Tools](https://douglasabnovato.github.io/tools), o site de ferramentas do LearnTech, e mora aqui na Biblioteca.

## A ideia central: o que este pedaço é?
Decorar etiquetas cansa. Pergunte **o que este pedaço é**, e a etiqueta aparece. A aparência vem depois, no CSS.

| O pedaço é… | Use |
|---|---|
| o assunto principal da página | `<main>` |
| um grupo de links de navegação | `<nav>` |
| um texto que faz sentido sozinho | `<article>` |
| uma parte com título próprio | `<section>` |
| um complemento | `<aside>` |
| título, em ordem | `<h1>` a `<h6>` |
| passos em ordem | `<ol>` |
| itens sem ordem | `<ul>` |
| algo que **leva** a outro lugar | `<a>` |
| algo que **faz** uma ação | `<button>` |
| imagem com legenda | `<figure>` e `<figcaption>` |
| importância | `<strong>` |
| ênfase | `<em>` |

`<strong>` diz que é importante; `<b>` só chama a atenção. E `<div>` não diz nada: use quando nenhuma outra servir.

Por que isso importa? O leitor de tela lê as etiquetas. Com elas certas, quem não vê a página pula direto para o conteúdo, lista os títulos e sabe o que é botão.

## Exemplo completo: bolo de fubá
```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bolo de fubá</title>
</head>
<body>
  <header>
    <nav aria-label="Principal"><a href="/">Receitas</a></nav>
  </header>
  <main>
    <h1>Bolo de fubá</h1>
    <figure>
      <img src="bolo.jpg" alt="Bolo de fubá redondo, com uma fatia cortada" width="800" height="600">
      <figcaption>Rende 10 fatias.</figcaption>
    </figure>
    <section aria-labelledby="ingredientes">
      <h2 id="ingredientes">Ingredientes</h2>
      <ul>
        <li>3 ovos</li>
        <li>2 xícaras de fubá</li>
      </ul>
    </section>
    <section aria-labelledby="preparo">
      <h2 id="preparo">Preparo</h2>
      <ol>
        <li>Bata os ovos.</li>
        <li>Junte o fubá.</li>
      </ol>
    </section>
    <form action="/comentarios" method="post">
      <label for="comentario">Seu comentário</label>
      <textarea id="comentario" name="comentario" required></textarea>
      <button type="submit">Enviar</button>
    </form>
  </main>
  <footer><p>Feito em casa.</p></footer>
</body>
</html>
```

A receita está encurtada, para caber aqui. Repare em três detalhes:

- `lang="pt-BR"` faz o leitor de tela falar em português.
- `width` e `height` guardam o lugar da foto, e o texto não pula quando ela chega.
- O `for` do `<label>` é igual ao `id` do campo. Clicar no nome leva ao campo.

## Teste em 3 minutos
1. Tire o CSS. A página ainda se entende?
2. Ande só com a tecla `Tab`. Chega a todos os links, campos e botões?
3. Leia só os títulos. Eles contam a história?

## Erros comuns
- escolher o título pelo tamanho da letra;
- `<div>` com clique no lugar de `<button>`;
- campo sem `<label>`;
- `<br>` para dar espaço, em vez de CSS;
- `alt` que diz "imagem".

Para montar e enfeitar a página desde o começo, veja [HTML e CSS](/biblioteca/html-e-css).

## Exercícios resolvidos
### 1. "Ver a receita" e "Salvar nos favoritos": link ou botão?

<details>
<summary>Resposta do exercício 1</summary>

"Ver a receita" **leva** a outra página: `<a>`. "Salvar nos favoritos" **faz** algo aqui mesmo: `<button>`. Os dois podem ter a mesma aparência; isso é trabalho do CSS.

</details>

### 2. Uma página tem `<h1>`, depois `<h4>`, porque a letra do `<h2>` era grande demais. O que corrigir?

<details>
<summary>Resposta do exercício 2</summary>

Troque o `<h4>` por **`<h2>`** e diminua a letra no CSS. Quem navega pelos títulos veria um salto e procuraria as partes que faltam.

</details>

### 3. A lista de compras e o modo de fazer: `<ul>` ou `<ol>`?

<details>
<summary>Resposta do exercício 3</summary>

Compras: **`<ul>`**, porque trocar a ordem não muda nada. Modo de fazer: **`<ol>`**, porque assar antes de misturar estraga o bolo. Esse é o teste: embaralhe os itens e veja se ainda funciona.

</details>

### 4. Uma florzinha enfeita o canto da página. O que vai no `alt`?

<details>
<summary>Resposta do exercício 4</summary>

Nada: **`alt=""`**, vazio. Assim o leitor de tela pula o enfeite. Não apague o atributo: sem ele, alguns leitores leem o nome do arquivo.

</details>

### 5. E numa foto em que o texto fala "a massa deve ficar como na foto"?

<details>
<summary>Resposta do exercício 5</summary>

Descreva o que a pessoa precisa saber: `alt="Massa lisa, que escorre devagar da colher"`. "Foto da massa" não ajuda, porque a informação está na consistência.

</details>

### 6. O campo de e-mail tem só `placeholder="Seu e-mail"`. Basta?

<details>
<summary>Resposta do exercício 6</summary>

**Não.** O texto some quando a pessoa começa a digitar, e ela fica sem saber o que era. Ponha o nome sempre à vista:

```html
<label for="email">Seu e-mail</label>
<input id="email" name="email" type="email" autocomplete="email" required>
```

</details>

### 7. O que falta a `<div onclick="enviar()">Enviar</div>`?

<details>
<summary>Resposta do exercício 7</summary>

A tecla `Tab` não chega nela, `Enter` não aciona, e o leitor de tela não diz que é um botão. Com a etiqueta certa, os três vêm de graça:

```html
<button type="button" onclick="enviar()">Enviar</button>
```

</details>

### 8. A página inicial mostra dez receitas, cada uma com foto, título e resumo. `<section>` ou `<article>`?

<details>
<summary>Resposta do exercício 8</summary>

**`<article>`** para cada receita, porque ela faz sentido sozinha: você poderia mandar só aquela a alguém. "Receitas da semana", o grupo com título, é uma `<section>`.

</details>

### 9. A página tem um menu no topo e outro no rodapé. Como o leitor de tela diferencia?

<details>
<summary>Resposta do exercício 9</summary>

Dê um nome a cada um: `<nav aria-label="Principal">` e `<nav aria-label="Rodapé">`. Não escreva "navegação" no nome, porque o leitor já diz isso.

</details>

### 10. Como mostrar calorias e açúcar por fatia, de três bolos?

<details>
<summary>Resposta do exercício 10</summary>

São dados que se cruzam em linha e coluna: **`<table>`**. Marque os títulos com `<th>` e diga a direção. Os números são inventados, e aqui vai só a primeira linha:

```html
<table>
  <caption>Por fatia</caption>
  <thead>
    <tr><th scope="col">Bolo</th><th scope="col">Calorias</th><th scope="col">Açúcar</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Fubá</th><td>210</td><td>14 g</td></tr>
  </tbody>
</table>
```

Não use tabela para pôr coisas lado a lado. Isso é papel do CSS.

</details>

## Para fazer hoje
- [ ] Refiz a página com uma receita minha.
- [ ] Passei nos três testes.
- [ ] Troquei um `<div>` que não dizia nada por uma etiqueta que diz.
