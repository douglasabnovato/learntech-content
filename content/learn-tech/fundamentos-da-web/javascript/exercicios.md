# Exercícios resolvidos

> O código das respostas 2 a 9 é lido desta página e executado em testes automáticos. As outras foram conferidas à mão.

# Valores

## 1. Verdadeiro ou falso?
**Enunciado.** a) JavaScript só roda no navegador. b) Um objeto declarado com `const` aceita campos novos. c) Todos os itens de uma lista precisam ser do mesmo tipo. d) O `+` só serve para números. e) Argumento é o nome que aparece na declaração da função. f) O ternário pode fazer o papel de um `if` com `else`.

**Resposta.** a) falso: roda também com o Node.js; b) verdadeiro; c) falso; d) falso: junta textos; e) falso: esse é o parâmetro; f) verdadeiro, para escolher entre dois valores.

## 2. O que aparece?
**Enunciado.** Diga cada linha antes de rodar.
```js
console.log("10" + 5);
console.log("10" - 5);
console.log(Number("10") + 5);
console.log("10" === 10);
console.log(Boolean("0"));
console.log(typeof [1, 2]);
```
**Resposta.** `105`, `5`, `15`, `false`, `true`, `object`. Texto que não está vazio conta como verdadeiro. Para saber se é uma lista, use `Array.isArray`.

## 3. Quem mudou?
**Enunciado.** O que aparece?
```js
const a = { cor: "azul" };
const b = a;
const c = { ...a };
b.cor = "verde";
console.log(a.cor, b.cor, c.cor);
```
**Resposta.** `verde verde azul`. `b` é outro nome para o mesmo objeto. `c` é uma cópia feita antes da mudança.

# Funções e listas

## 4. Par ou ímpar, em uma linha
**Enunciado.** Escreva `parOuImpar(n)` com o ternário.

**Resposta.**
```js
const parOuImpar = (n) => (n % 2 === 0 ? "par" : "ímpar");
```
Comparar com 0 funciona também para negativos: `-3 % 2` é `-1`, e não 1.

## 5. O maior da lista
**Enunciado.** Escreva `maior(lista)`. O que devolver se a lista estiver vazia?

**Resposta.** `null`, para dizer que não há maior.
```js
function maior(lista) {
  if (lista.length === 0) return null;
  let atual = lista[0];
  for (const n of lista) {
    if (n > atual) atual = n;
  }
  return atual;
}
```
Começar com `atual = 0` daria errado numa lista só de negativos. `Math.max(...lista)` faz o mesmo, mas devolve `-Infinity` para a vazia.

## 6. O total do carrinho
**Enunciado.** Cada item tem `preco`, em centavos, e `quantidade`. Some só os que têm quantidade maior que zero.

**Resposta.**
```js
const total = (itens) =>
  itens
    .filter((i) => i.quantidade > 0)
    .reduce((soma, i) => soma + i.preco * i.quantidade, 0);
```
O `0` no fim é o começo da soma. Sem ele, uma lista vazia daria erro.

## 7. Contar palavras
**Enunciado.** Escreva `contarPalavras(texto)`, que devolve um objeto com quantas vezes cada palavra aparece, sem diferenciar maiúsculas.

**Resposta.**
```js
function contarPalavras(texto) {
  const contas = {};
  const palavras = texto.toLowerCase().match(/\p{L}+/gu) ?? [];
  for (const p of palavras) {
    contas[p] = (Object.hasOwn(contas, p) ? contas[p] : 0) + 1;
  }
  return contas;
}
```
`\p{L}` é qualquer letra, com ou sem acento. O `?? []` cuida do texto sem palavra nenhuma.

## 8. Atualizar sem estragar
**Enunciado.** Escreva `trocarPreco(produtos, id, preco)`, que devolve uma lista nova. A original não pode mudar.

**Resposta.**
```js
const trocarPreco = (produtos, id, preco) =>
  produtos.map((p) => (p.id === id ? { ...p, preco } : p));
```

# Esperar

## 9. Em que ordem?
**Enunciado.** Diga a ordem das letras.
```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```
**Resposta.** A, D, C, B. Primeiro o código principal, depois as promessas e, por fim, o relógio.

## 10. A busca que esconde o erro
**Enunciado.** Quando o endereço não existe, a página mostra "undefined". Conserte.
```js
const r = await fetch("/cliente/7");
const cliente = await r.json();
tela.textContent = cliente.nome;
```
**Resposta.**
```js
try {
  const r = await fetch("/cliente/7");
  if (!r.ok) throw new Error(`O servidor respondeu ${r.status}`);
  const cliente = await r.json();
  tela.textContent = cliente.nome;
} catch (erro) {
  console.error(erro);
  tela.textContent = "Não deu para carregar. Tente de novo.";
}
```
O `try` cuida dos dois casos: a rede que caiu e a resposta que não serve.

# Na página

## 11. O contador
**Enunciado.** Faça um contador com dois botões, que nunca fica abaixo de zero.

**Resposta.**
```js
let conta = 0;
function mudar(quanto) {
  conta = Math.max(0, conta + quanto);
  tela.textContent = conta;
}
mais.addEventListener("click", () => mudar(1));
menos.addEventListener("click", () => mudar(-1));
```
O [exemplo](/fundamentos-da-web/javascript/exemplo/index.html) tem um contador que aceita negativos.

## 12. A lista de tarefas
**Enunciado.** Faça uma lista em que se inclui, marca e apaga tarefas, e que continua lá ao reabrir a página.

**Resposta.** Está no [exemplo](/fundamentos-da-web/javascript/exemplo/index.html), em dois arquivos:
- [tarefas.js](/fundamentos-da-web/javascript/exemplo/tarefas.js): as regras, sem tela;
- [pagina.js](/fundamentos-da-web/javascript/exemplo/pagina.js): os eventos, o desenho e o armazenamento.

Repare em três escolhas: `textContent` para o que a pessoa digita; um ouvinte só, na lista; e a conferência do que estava guardado, que pode ter sido mexido.
