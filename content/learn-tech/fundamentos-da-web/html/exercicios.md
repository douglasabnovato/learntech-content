# Exercícios resolvidos

> As respostas dos exercícios 2, 3, 4, 5, 6, 8 e 9 são conferidas em testes automáticos. As outras foram feitas à mão.

# Estrutura

## 1. O que falta?
**Enunciado.** A página abre, mas o "ção" sai estranho, e no celular a letra fica minúscula. O que falta?
```html
<!doctype html>
<html lang="pt-BR">
<head><title>Programação</title></head>
<body><h1>Programação</h1></body>
</html>
```
**Resposta.** As duas etiquetas `<meta>`: `charset="utf-8"`, para as letras, e a de `viewport`, para a largura.

## 2. Pais, filhos e irmãos
**Enunciado.** Desenhe a árvore. Quem é o pai do `<em>`? Quem são os irmãos do `<h1>`?
```html
<main><h1>Feira</h1><p>Abre <em>cedo</em>.</p><p>Fecha tarde.</p></main>
```
**Resposta.** O pai do `<em>` é o primeiro `<p>`. Os irmãos do `<h1>` são os dois `<p>`.
```
<main>
  <h1>
    "Feira"
  <p>
    "Abre"
    <em>
      "cedo"
    "."
  <p>
    "Fecha tarde."
```

## 3. Ache os erros
**Enunciado.** São três erros e uma boa prática esquecida.
```html
<h1>Receitas</h1>
<h3>Bolo</h3>
<p>Leva <strong>cenoura</p></strong>
<img src="bolo.jpg">
<br></br>
```
**Resolução.** O título pula do 1 para o 3: o HTML aceita, e quem usa leitor de tela se perde. O `</p>` veio antes do `</strong>`. A imagem não tem `alt`. O `<br>` é vazio e não se fecha.

**Resposta:**
```html
<h1>Receitas</h1>
<h2>Bolo</h2>
<p>Leva <strong>cenoura</strong></p>
<img src="bolo.jpg" alt="Bolo de cenoura inteiro, com calda de chocolate">
```
O `<br>` saiu: espaço entre partes é com o CSS.

## 4. A lista que não é lista
**Enunciado.** O que há de errado? `<ul><p>Pão</p><li>Leite</li></ul><li>Café</li>`

**Resposta.** Dentro da lista, só `<li>`: o "Pão" devia estar em um. E o "Café" está fora da lista. O certo é `<ul><li>Pão</li><li>Leite</li><li>Café</li></ul>`. O conferidor da página aponta só o segundo erro: ele confere onde o `<li>` está, e não tudo o que entra na lista.

# Links

## 5. Siga o caminho
**Enunciado.** A página é `https://loja.example/roupas/inverno/casaco.html`. Para onde vão: a) `luva.html`; b) `../verao/bone.html`; c) `/ajuda.html`; d) `#medidas`?

**Resposta.**
- a) `https://loja.example/roupas/inverno/luva.html`
- b) `https://loja.example/roupas/verao/bone.html`
- c) `https://loja.example/ajuda.html`
- d) `https://loja.example/roupas/inverno/casaco.html#medidas`

## 6. Qual está errado?
**Enunciado.** Em qual destes a porta 80 está no lugar certo? a) `http://loja.example:80/busca?q=meia`; b) `http://loja.example/busca?q=meia:80`.

**Resposta.** No a. A porta vem logo depois do servidor. O b ainda é um endereço válido, mas quem o recebe procura por `meia:80`.

## 7. O texto do link
**Enunciado.** Melhore: `Para ver os horários, <a href="horarios.html">clique aqui</a>.`

**Resposta.** `Veja os <a href="horarios.html">horários de funcionamento</a>.` O link faz sentido até fora da frase.

# Tabela

## 8. Da lista para a tabela
**Enunciado.** Monte uma tabela com os dias (segunda e terça) e os turnos (manhã e tarde). Segunda: 3 e 5 alunos. Terça: 4 e 2. O que um leitor de tela pode dizer na célula da terça à tarde?

**Resposta.** "terça, tarde, 2".
```html
<table>
  <caption>Alunos por turno</caption>
  <tr><th scope="col">Dia</th><th scope="col">manhã</th><th scope="col">tarde</th></tr>
  <tr><th scope="row">segunda</th><td>3</td><td>5</td></tr>
  <tr><th scope="row">terça</th><td>4</td><td>2</td></tr>
</table>
```

# Semântica e head

## 9. Troque os div
**Enunciado.** Reescreva com elementos que dizem o que são.
```html
<div class="topo"><div class="menu"><a href="/">Início</a></div></div>
<div class="conteudo"><div class="titulo">Notícias</div></div>
<div class="fim">Contato</div>
```
**Resposta.**
```html
<header><nav><a href="/">Início</a></nav></header>
<main><h1>Notícias</h1></main>
<footer>Contato</footer>
```

## 10. Header, head ou h1?
**Enunciado.** Os três nomes se parecem. O que é cada um?

**Resposta.** `<head>` é a parte que não aparece, com os metadados. `<header>` é a abertura visível da página ou de uma parte. `<h1>` é o título principal.

## 11. Style e link
**Enunciado.** Um site tem 20 páginas com a mesma aparência. O CSS vai no `<style>` ou num arquivo ligado com `<link>`?

**Resposta.** No arquivo. O `<style>` vale só na página em que está, e seriam 20 cópias para manter iguais.

## 12. A página secreta
**Enunciado.** Alguém pôs `noindex` na página com os telefones dos alunos e considerou o caso resolvido. Está?

**Resposta.** Não. O `noindex` só pede aos buscadores que não mostrem a página. Quem tiver o endereço entra. Dado pessoal precisa de senha, conferida no servidor.
