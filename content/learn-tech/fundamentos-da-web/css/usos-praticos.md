# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Descobrir por que o CSS não funcionou
Clique com o botão direito no elemento e escolha Inspecionar. No painel de estilos:
- regra **riscada**: perdeu para outra, ou o valor está errado;
- regra que **não aparece**: o seletor não escolheu o elemento;
- o desenho da **caixa** mostra conteúdo, padding, borda e margem, com os números.

## 2. Trocar as cores de um site num lugar só
```css
:root { --marca: #9c3d10; }
@media (prefers-color-scheme: dark) { :root { --marca: #ffb48a; } }
a { color: var(--marca); }
```
É como o [exemplo](/fundamentos-da-web/css/exemplo/index.html) faz o tema escuro. As variáveis são herdadas: definidas no `:root`, valem na página toda.

## 3. Conferir uma cor antes de usar
Na [demonstração da aula](/fundamentos-da-web/css/demonstracao), em "Teste o contraste", escolha a cor do texto e a do fundo. Vale para site, currículo e apresentação.

# Fontes
| Assunto | Fonte |
|---|---|
| Especificidade em colunas | MDN, [Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity) |
| A ordem da cascata | MDN, [Introduction to the CSS cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction) |
| `!important` | MDN, [important](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/important) |
| Herança | MDN, [Inheritance](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Inheritance) |
| O fundo não é herdado | MDN, [background-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-color) |
| Margens que se juntam | MDN, [Margin collapsing](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing) |
| Marcador do item | MDN, [::marker](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::marker) |
| Seletores de atributo | MDN, [Attribute selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Attribute_selectors) |
| Unidades | MDN, [length](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length) |
| HSL | MDN, [hsl()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hsl) |
| Contraste | W3C, [Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Menos movimento | MDN, [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) |
