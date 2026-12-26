# HTML & CSS, de Jon Duckett: o livro bonito, com o que atualizar

**O que é.** Um livro visual, de 2011, em inglês, da editora Wiley: estrutura, texto, links, imagens, tabelas, formulários, cor, caixas e layout.

**Para quem.** Quem aprende vendo. O inglês é simples.

**O que foi lido para esta página.** Trechos do capítulo 7 (formulários), do 10 (como as regras se combinam), do 13 (caixas) e do 15 (posição e layout). O resto não é avaliado aqui. Os exemplos são nossos e foram abertos num navegador.

## A ideia central: tudo é caixa
O HTML diz **o que cada coisa é**. O CSS diz **como a caixa dela se comporta**. Quase toda dúvida de CSS é uma destas quatro:

1. Qual o tamanho da caixa?
2. Que espaço há dentro e fora?
3. Qual regra venceu?
4. Quem arruma as caixas em volta?

### O tamanho
De dentro para fora: conteúdo, espaço interno (`padding`), borda, espaço externo (`margin`). No modo padrão, `width` é **só o conteúdo**. Uma caixa com `width: 200px`, 20 de espaço interno e 2 de borda ocupa 200 + 40 + 4 = **244**. Com `box-sizing: border-box`, ocupa **200**.

### Quem vence
Regra específica vence a geral. Em caso de empate, vence a última. Conte: identificadores, depois classes, depois elementos.

| Seletor | Conta | |
|---|---|---|
| `p` | 0-0-1 | |
| `.aviso` | 0-1-0 | vence `p` |
| `p.aviso` | 0-1-1 | vence `.aviso` |
| `#topo` | 1-0-0 | vence todos acima |

O `!important` passa na frente. Se você precisa dele para vencer a si mesmo, a organização é que está errada.

## Leia e atualize

| No livro | Hoje |
|---|---|
| Flash, no capítulo 9 | o Flash acabou: use `video` e `audio` |
| colunas com `float` | `grid` e `flex`; o `float` ficou para o texto contornar uma imagem |
| página fixa de 960 pontos | larguras que se adaptam, com um máximo |
| formulários com `label` | continua valendo, e muito |

## Exemplo completo: uma página de eventos que se arruma sozinha

```html
<main class="pagina">
  <h1>Eventos do bairro</h1>
  <ul class="cartoes">
    <li><h2>Horta</h2><p>Sábado, 9h</p></li>
    <li><h2>Leitura</h2><p>Domingo, 15h</p></li>
    <li><h2>Conserto de bicicleta</h2><p>Terça, 19h</p></li>
  </ul>
  <form class="aviso">
    <label for="email">Seu e-mail, para receber a agenda</label>
    <input id="email" name="email" type="email" autocomplete="email" required>
    <button>Quero receber</button>
  </form>
</main>
```

```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font: 1rem/1.5 system-ui, sans-serif; }
.pagina { max-width: 832px; margin-inline: auto; padding: 16px; }
.cartoes {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  padding: 0;
  list-style: none;
}
.cartoes li { padding: 16px; border: 1px solid #767676; border-radius: 8px; }
.aviso { display: grid; gap: 8px; max-width: 24rem; }
.aviso input, .aviso button { font: inherit; padding: 12px; }
```

O que notar:

- Não há `@media`. A linha das colunas diz: "quantas couberem, com pelo menos 240 cada".
- `max-width` com margem automática centra a página larga e deixa a estreita em paz.
- O `label` ligado pelo `for` aumenta o alvo do toque e dá nome ao campo para quem usa leitor de tela.
- `type="email"` traz o teclado certo no celular.
- O contorno do foco ficou como o navegador faz. **Não apague o `outline`**: sem ele, quem usa o teclado não sabe onde está. Se mudar, troque por outro bem visível.

## Passo a passo quando "o CSS não funciona"
1. Clique com o botão direito e escolha **Inspecionar**.
2. A regra aparece? Se não, o seletor não acha o elemento.
3. Aparece riscada? Outra regra venceu. O navegador mostra qual.
4. Olhe o desenho da caixa: tamanho, espaço, borda.
5. Teste a mudança ali, e só depois leve ao arquivo.
6. Estreite a janela até 320 pontos. Apareceu rolagem lateral? Ache a caixa que passou.

## Exercícios resolvidos
### 1. Quantas colunas cabem numa caixa de 800 pontos, com cartões de 240 e intervalo de 16?

<details>
<summary>Resposta do exercício 1</summary>

Três pedem 720 + 32 = 752: cabe. Quatro pedem 960 + 48 = 1.008: não cabe. **Três**, cada uma com (800 − 32) ÷ 3 = **256**.

</details>

### 2. E numa de 320?

<details>
<summary>Resposta do exercício 2</summary>

Duas pediriam 496. **Uma.**

</details>

### 3. O tamanho da caixa
`width: 300px; padding: 10px 24px; border: 1px solid`, no modo padrão. Que largura ocupa?

<details>
<summary>Resposta do exercício 3</summary>

300 + 48 + 2 = **350**. O primeiro valor do `padding` é em cima e embaixo; o segundo, dos lados.

</details>

### 4. Que cor?
`<p class="aviso" id="a">`, com `p { color: red }`, `.aviso { color: blue }` e `p.aviso { color: green }`, nesta ordem.

<details>
<summary>Resposta do exercício 4</summary>

**Verde.** 0-1-1 vence. E, mudando a ordem, continua verde: a ordem só decide empates.

</details>

### 5. As margens que sumiram
Um parágrafo tem 24 de margem embaixo, e o seguinte, 16 em cima. Qual a distância?

<details>
<summary>Resposta do exercício 5</summary>

**24**, e não 40: margens verticais vizinhas se juntam, e fica a maior. Dentro de `grid` ou `flex`, isso não acontece.

</details>

### 6. Leia a ordem
`margin: 4px 8px 12px 16px`.

<details>
<summary>Resposta do exercício 6</summary>

Em cima 4, direita 8, embaixo 12, esquerda 16: no sentido do relógio.

</details>

### 7. Três colunas de 300 com 10 de margem em cada lado cabem em 960?

<details>
<summary>Resposta do exercício 7</summary>

3 × (300 + 20) = **960**. Cabem justas. Ponha 1 de borda, no modo padrão, e viram 966: a terceira cai para a linha de baixo. Foi a dor de cabeça de uma geração, e é por isso que `grid` existe.

</details>

### 8. O texto some atrás do topo fixo
Por quê?

<details>
<summary>Resposta do exercício 8</summary>

Um elemento com `position: fixed` sai da fila, e os outros ocupam o lugar dele. Dê ao conteúdo um espaço em cima, da altura do topo. E use `scroll-margin-top`, com a mesma altura, nos itens do conteúdo: assim o Tab e os links internos não param atrás dele.

</details>

### 9. Só o `placeholder` no lugar do rótulo?

<details>
<summary>Resposta do exercício 9</summary>

Não. Ele some quando a pessoa começa a digitar, e ela esquece o que era. Use `label`.

</details>

## Onde encontrar
Jon Duckett, editora Wiley. Lemos a 1ª edição, de 2011, em inglês. O livro tem uma página própria: [htmlandcssbook.com](https://www.htmlandcssbook.com/).

## Para fazer hoje
- [ ] Refiz com `grid` um exemplo que o livro faz com `float`.
