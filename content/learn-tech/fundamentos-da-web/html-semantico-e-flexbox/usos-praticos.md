# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Ver os eixos no navegador
Abra o [Jornal da Vila](/fundamentos-da-web/html-semantico-e-flexbox/exemplo/index.html) e aperte F12. Na aba Elementos, ao lado do elemento com `display: flex` ou `grid` há um botão com o nome. Clique nele, e o navegador desenha os vãos e as linhas por cima da página.

## 2. Os cartões sem media query
No Jornal da Vila, os cartões usam `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`. Estreite a janela: eles passam de três para dois e para um, sem nenhuma regra por largura. O `min(100%, 16rem)` evita que a coluna passe da tela em celulares estreitos.

## 3. Pular para o conteúdo
Abra a mesma página e aperte Tab. Aparece um link que leva direto ao `<main>`. Quem usa teclado não precisa passar pelo menu inteiro em cada página.

# Fontes
| Assunto | Fonte |
|---|---|
| `<main>`, um por página | MDN, [main](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/main) |
| Quando o `<header>` é região | MDN, [header](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header) |
| `<article>` e a data | MDN, [article](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/article) |
| `<section>` | MDN, [section](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section) |
| `<progress>` e `<meter>` | MDN, [progress](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress) e [meter](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter) |
| Semântica e busca | Google, [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| Conceitos do flexbox | MDN, [Basic concepts of flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts) |
| `flex` e a menor palavra | MDN, [flex](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex) |
| `flex-grow` | MDN, [flex-grow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-grow) |
| `order` e o teclado | MDN, [order](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/order) |
| Grid | MDN, [Basic concepts of grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Basic_concepts) e [Grid template areas](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_template_areas) |
