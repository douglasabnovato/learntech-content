# Exercícios resolvidos

> As contas dos exercícios 5 a 11 são refeitas em testes automáticos. As outras respostas foram feitas à mão.

# HTML semântico

## 1. Article, section, aside ou div?
**Enunciado.** Escolha: a) uma receita num site de receitas; b) a parte "Ingredientes" da receita; c) "outras receitas que você pode gostar"; d) uma caixa que só deixa o fundo cinza.

**Resposta.** a) `<article>`; b) `<section>`, com o título "Ingredientes"; c) `<aside>`; d) `<div>`.

## 2. O botão que não é botão
**Enunciado.** Este "botão" funciona com o mouse. Quem fica de fora?
```html
<div class="botao" onclick="enviar()">Enviar</div>
```
**Resposta.** Quem usa teclado, porque o `<div>` não recebe foco e não responde a Enter nem a espaço. E quem usa leitor de tela, que ouve "Enviar" sem saber que dá para acionar. O certo é `<button type="button">Enviar</button>`.

## 3. Quantas regiões?
**Enunciado.** Quais elementos viram regiões da página?
```html
<body>
  <header>Loja</header>
  <main>
    <article><header>Meia</header><footer>12 reais</footer></article>
    <section>Sem título</section>
  </main>
  <footer>Contato</footer>
</body>
```
**Resposta.** Três: o `<header>` da loja, o `<main>` e o `<footer>` do contato. Os do `<article>` falam só dele. A `<section>` não tem nome, e por isso não vira região.

## 4. Progress ou meter?
**Enunciado.** Escolha: a) o envio de um arquivo; b) a bateria do celular; c) a etapa 2 de 5 de um cadastro.

**Resposta.** a) `<progress>`; b) `<meter>`, porque é uma medida que sobe e desce; c) `<progress>`.

# Flexbox: as contas

## 5. Repartir a sobra
**Enunciado.** Caixa de 700. Três itens de base 100, com `flex-grow` 1, 1 e 2. Qual é a largura de cada um?

**Resolução.** A sobra é 700 - 300 = 400, em 4 partes de 100.

**Resposta:** 200, 200 e 300.

## 6. O vão entra na conta
**Enunciado.** Caixa de 620, `gap: 10px`, três itens com `flex: 1`. Qual é a largura de cada um?

**Resolução.** São dois vãos: 620 - 20 = 600. A base é zero, e os 600 se dividem por três.

**Resposta:** 200 cada um.

## 7. Quem cede
**Enunciado.** Caixa de 500. Dois itens com `flex-basis` 400 e 200, sem mexer em mais nada. Quanto fica cada um?

**Resolução.** Faltam 100. A falta se divide na proporção da base: 400 para 200, ou 2 para 1. O primeiro cede 66,7, e o segundo, 33,3.

**Resposta:** 333,3 e 166,7.

## 8. O espaço em cada modo
**Enunciado.** Caixa de 500 com quatro itens de 80. Onde começa o segundo item com `space-between`, `space-around` e `space-evenly`?

**Resolução.** Sobram 180.
- `space-between`: 3 vãos de 60. Começa em 80 + 60 = 140.
- `space-around`: cada item leva 45, metade de cada lado. Começa em 22,5 + 80 + 45 = 147,5.
- `space-evenly`: 5 espaços de 36. Começa em 36 + 80 + 36 = 152.

**Resposta:** 140, 147,5 e 152.

## 9. Quantas linhas?
**Enunciado.** Caixa de 640, `flex-wrap: wrap`, `gap: 20px`, sete itens de 200 que não encolhem. Quantas linhas há, e quantos itens na última?

**Resolução.** Três itens pedem 600 + 40 = 640: cabem justo. Um quarto não cabe.

**Resposta:** três linhas, com 3, 3 e 1.

# Grid

## 10. As frações
**Enunciado.** Grade de 1000 com `grid-template-columns: 240px 1fr 2fr` e `gap: 20px`. Qual é a largura das colunas?

**Resolução.** 1000 - 240 - 40 = 720, em 3 partes de 240.

**Resposta:** 240, 240 e 480.

## 11. Menos de um
**Enunciado.** Caixa de 400, um item só, de base 100, com `flex-grow: 0.5`. Ele ocupa a caixa toda?

**Resolução.** A sobra é 300. Quando os fatores somam menos de 1, eles usam só aquela parte da sobra: metade, 150.

**Resposta:** não. Ele fica com 250.

# Consertar

## 12. O rodapé do cartão
**Enunciado.** Três cartões lado a lado têm textos de tamanhos diferentes, e o botão de cada um fica numa altura. Como alinhar os botões embaixo?

**Resposta.** Os cartões já têm a mesma altura, porque o padrão é esticar. Falta o texto ocupar a sobra dentro de cada um:
```css
.cartao { display: flex; flex-direction: column; }
.cartao p { flex: 1; }
```

## 13. A marca e o menu
**Enunciado.** A marca fica à esquerda, e o menu, à direita. No celular, o menu desce. Faça sem media query.

**Resposta.**
```css
.topo { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem 2rem; }
```
Quando os dois não cabem na linha, o menu desce e fica no começo dela, porque sozinho ele não tem de quem se afastar.
