# Exercícios resolvidos

> As contas dos exercícios 1, 3, 4, 5, 6, 9 e 10 são refeitas em testes automáticos. As outras respostas foram feitas à mão.

# Adaptar

## 1. Qual é a cor?
**Enunciado.** Qual é a cor do fundo com a janela em 480, 720 e 1100 de largura?
```css
body { background: white; }
@media (min-width: 500px) { body { background: gray; } }
@media (min-width: 1000px) { body { background: black; } }
```
**Resposta.** Branco, cinza e preto. Em 1100 valem as duas consultas, com o mesmo peso: ganha a última. Se elas trocassem de lugar, daria cinza.

## 2. Esconder o quê, de quem?
**Enunciado.** Escolha a regra: a) um menu fechado, que não pode receber foco; b) um aviso que some, sem os outros mudarem de lugar.

**Resposta.** a) `display: none`; b) `visibility: hidden`.

# Lugar

## 3. O índice que gruda
**Enunciado.** Um índice de 100 de altura começa em 300 e tem `position: sticky; top: 20px`. A seção dele acaba em 1200. Onde ele aparece na janela com a rolagem em 100, 500 e 1150?

**Resolução.**
- 100: ainda não chegou. 300 - 100 = 200.
- 500: grudou, em 20.
- 1150: o ponto mais baixo dele é 1200 - 100 = 1100. Aparece em 1100 - 1150 = -50.

**Resposta:** 200, 20 e -50, com metade já fora da janela.

## 4. Quem está na frente?
**Enunciado.** As caixas se cobrem. Ponha-as de trás para a frente.
```html
<div id="a" style="position: relative; z-index: 1"><p id="b" style="position: relative; z-index: 50">B</p></div>
<div id="c">C</div>
<div id="d" style="position: relative">D</div>
```
**Resolução.** C não é posicionada: fica atrás. D é posicionada sem número, e conta como 0. A tem 1 e leva B junto.

**Resposta:** C, D, A, B.

## 5. As colunas da grade
**Enunciado.** Numa grade de seis colunas, quais ocupam: a) `2 / 5`; b) `span 2 / 7`; c) `2 / -1`?

**Resposta.** a) 2, 3 e 4; b) 5 e 6, as duas antes da linha 7; c) de 2 a 6.

## 6. Cantos que não cabem
**Enunciado.** Uma caixa de 300 por 60 tem `border-radius: 50px`. Qual é o raio usado?

**Resolução.** Na altura, 50 + 50 = 100 não cabem em 60. Tudo encolhe por 60 ÷ 100 = 0,6.

**Resposta:** 30.

# Texto

## 7. Uma linha só
**Enunciado.** O nome do produto deve ficar numa linha, com reticências se não couber. O que falta?
```css
.nome { text-overflow: ellipsis; overflow: hidden; }
```
**Resposta.** `white-space: nowrap`. Sem ele, o texto quebra e nunca passa do lado.

## 8. A tabela
**Enunciado.** Faça linhas alternadas, uma borda só entre as células e os números à direita.

**Resposta.**
```css
table { border-collapse: collapse; }
td, th { border: 1px solid #7f8b97; padding: .5rem; }
tbody tr:nth-child(even) { background: #eef5f3; }
.numero { text-align: right; }
```

# Formulários

## 9. O que é enviado?
**Enunciado.** O que aparece no endereço depois do envio?
```html
<form method="get">
  <input name="q" value="pão de queijo">
  <input value="extra">
  <input type="checkbox" name="fresco" checked>
  <input type="radio" name="forno" value="lenha">
  <input type="radio" name="forno" value="gas" checked>
  <input name="loja" value="3" disabled>
</form>
```
**Resolução.** O segundo não tem `name`. O radio da lenha não está marcado, e `loja` está desligado. A caixa marcada sem `value` envia `on`.

**Resposta:** `?q=p%C3%A3o+de+queijo&fresco=on&forno=gas`

## 10. O número recusado
**Enunciado.** Em `<input type="number" min="3" max="30" step="4">`, quais destes passam: 4, 7, 15, 27, 31?

**Resolução.** Valem 3, 7, 11, 15, 19, 23 e 27.

**Resposta:** 7, 15 e 27. O 4 está fora do passo, e o 31 passa do máximo.

## 11. Escolha o campo
**Enunciado.** a) os dias da semana em que a pessoa pode; b) o estado onde mora; c) o tamanho P, M ou G; d) o CEP.

**Resposta.** a) caixas `checkbox`; b) `<select>`; c) `radio`; d) `<input inputmode="numeric" autocomplete="postal-code">`, e não `type="number"`, que perde o zero da esquerda.

## 12. Conserte
**Enunciado.** Ache quatro problemas.
```html
<form method="get">
  <input type="password" placeholder="Senha">
  <button>Mostrar senha</button>
  <button>Entrar</button>
</form>
```
**Resposta.**
1. A senha iria no endereço: use `method="post"`.
2. Falta o `<label>`. O `placeholder` some ao digitar.
3. Falta o `name`, e a senha não seria enviada.
4. "Mostrar senha" envia o formulário: falta `type="button"`.
```html
<form method="post" action="/entrar">
  <label for="senha">Senha</label>
  <input id="senha" name="senha" type="password" autocomplete="current-password" required>
  <button type="button">Mostrar senha</button>
  <button>Entrar</button>
</form>
```
