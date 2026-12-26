# Exercícios resolvidos

> As contas dos exercícios 3, 4, 6 a 10 e 12 são refeitas em testes automáticos. As outras respostas foram feitas à mão.

# Seletores

## 1. O que cada um escolhe?
**Enunciado.** Diga em palavras: a) `#total`; b) `h2.destaque`; c) `h2 .destaque`; d) `ul > li`; e) `a[href$=".pdf"]`.

**Resposta.** a) o elemento com o id `total`; b) os `<h2>` que têm a classe; c) o que tem a classe e está dentro de um `<h2>`; d) os itens que são filhos diretos de uma `<ul>`; e) os links que terminam em `.pdf`.

## 2. Escreva o seletor
**Enunciado.** a) campos obrigatórios com foco; b) linhas pares do corpo de uma tabela; c) o primeiro parágrafo logo depois de um `<h2>`; d) botões que não estão desligados.

**Resposta.** a) `input:required:focus`; b) `tbody tr:nth-child(even)`; c) `h2 + p`; d) `button:not(:disabled)`.

# A disputa

## 3. Calcule o peso
**Enunciado.** Dê o peso: a) `ul li a`; b) `.menu a:hover`; c) `#topo .menu a`; d) `input[type="text"]:focus`; e) `p::first-line`; f) `:not(#x) p`.

**Resposta.** a) 0-0-3; b) 0-2-1; c) 1-1-1; d) 0-2-1; e) 0-0-2; f) 1-0-1, porque o `:not()` vale o que tem dentro.

## 4. Qual é a cor?
**Enunciado.** De que cor fica o link?
```html
<nav id="menu"><a class="ativo" href="/">Início</a></nav>
```
```css
#menu a { color: black; }
nav a.ativo { color: red; }
.ativo { color: green; }
```
**Resolução.** Os pesos são 1-0-1, 0-1-2 e 0-1-0. Só o primeiro tem id.

**Resposta:** preto. Para o ativo ficar vermelho, troque a primeira por `.menu a`, com a classe `menu` no `<nav>`: ela passa a 0-1-1, e perde para 0-1-2.

## 5. A cor que não chega
**Enunciado.** O texto do parágrafo fica azul, e o link dentro dele, não. Por quê, e como resolver?
```css
p { color: navy; }
```
**Resposta.** O link herdaria, mas o navegador tem uma regra própria para links, e qualquer regra direta ganha da herança. Para copiar a cor do pai: `p a { color: inherit; }`. Deixe o sublinhado, para o link continuar reconhecível.

# A caixa

## 6. A largura na tela
**Enunciado.** `width: 240px; padding: 16px; border: 2px solid; margin: 12px`. Quanto mede até a borda, e com a margem? E com `border-box`?

**Resolução.** 240 + 2 × 16 + 2 × 2 = 276. Com a margem, 276 + 24 = 300.

**Resposta:** 276 e 300. Com `border-box`, 240 e 264, e o conteúdo fica com 204.

## 7. Duas colunas que não cabem
**Enunciado.** Dois blocos `inline-block` têm `width: 50%` e `padding: 10px`, numa caixa de 600. Por que o segundo desce?

**Resolução.** Cada um mede 300 + 20 = 320. Juntos, 640.

**Resposta.** Passam 40 da caixa. Com `border-box`, cada um mede 300. Ainda resta o espaço em branco entre as tags, que também ocupa lugar. O flexbox da [aula de HTML semântico e flexbox](/fundamentos-da-web/html-semantico-e-flexbox) evita os dois problemas.

## 8. A distância entre blocos
**Enunciado.** O primeiro tem `margin-bottom: 24px`, e o segundo, `margin-top: 40px`. Qual é a distância? E se o segundo tiver -10px? E dentro de um flex em coluna, com 24 e 40?

**Resposta.** 40, a maior. Com -10, 24 - 10 = 14. No flex elas não se juntam: 64.

# Medidas

## 9. em e rem
**Enunciado.** A página tem 16px. Um `<section>` tem `font-size: 1.25em`. Dentro dele, um título tem `font-size: 2em; margin-bottom: 0.5em`. Quanto medem a letra e a margem do título?

**Resolução.** O `<section>` fica com 20. No `font-size`, o `em` olha o pai: 2 × 20 = 40. Na margem, o `em` olha a letra do próprio título: 0,5 × 40 = 20.

**Resposta:** 40px e 20px.

# Cores

## 10. Converta
**Enunciado.** a) `#36c` em rgb; b) `rgb(255 0 128)` em hexadecimal; c) `hsl(0 100% 50%)` em rgb; d) qual é a cor de `hsl(200 0% 50%)`?

**Resolução.** a) `#36c` é `#3366cc`: 3 × 16 + 3 = 51, 102 e 204. b) 255 é `ff`, e 128 é 8 × 16, `80`.

**Resposta.** a) `rgb(51 102 204)`; b) `#ff0080`; c) `rgb(255 0 0)`, vermelho; d) cinza, `rgb(128 128 128)`: sem saturação, o matiz não aparece.

## 11. Só o fundo
**Enunciado.** O texto sobre um cartão ficou apagado depois desta regra. Conserte.
```css
.cartao { background-color: black; color: white; opacity: 0.6; }
```
**Resposta.** `opacity` apaga tudo, com o texto. Ponha a transparência só na cor do fundo:
```css
.cartao { background-color: rgb(0 0 0 / 60%); color: white; }
```
Confira o contraste com o que fica atrás do cartão.

## 12. A imagem que cobre
**Enunciado.** Uma imagem de 800 por 400 é fundo de uma caixa de 400 por 400. Que tamanho ela fica com `cover` e com `contain`?

**Resolução.** As escalas são 400 ÷ 800 = 0,5 e 400 ÷ 400 = 1. O `cover` usa a maior, e o `contain`, a menor.

**Resposta:** 800 por 400, com 400 de largura cortados; e 400 por 200, com sobra em cima ou embaixo.

# O desafio

## 13. Uma página com tema seu
**Enunciado.** Refaça uma página pronta com três coisas: elementos semânticos, CSS organizado e um tema próprio com animação.

**Resposta.** Uma solução está em [Lugares para conhecer](/fundamentos-da-web/css/exemplo/index.html), escrita do zero:
- **Semântica:** `<header>`, `<main>`, um `<article>` por lugar e `<footer>`, com um `<h1>` só.
- **CSS organizado:** variáveis primeiro, depois a base, as seções e a animação.
- **Tema e movimento:** o título surge, a foto cresce de leve com o mouse, e tudo para se a pessoa pediu menos movimento.
