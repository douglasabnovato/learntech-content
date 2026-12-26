# Exercícios resolvidos

> O código das respostas 3 a 9 é lido desta página e executado em testes automáticos. As respostas 2 e 10 são conferidas com a API de exemplo. As outras foram conferidas à mão.

# Ideias

## 1. Front ou back?
**Enunciado.** Onde deve ficar cada coisa? a) abrir um menu; b) a senha do banco de dados; c) conferir se o e-mail tem @; d) decidir se a pessoa pode apagar um livro; e) a cor de um botão.

**Resposta.** a) front; b) back, sempre; c) nos dois: no front para avisar logo, no back para valer; d) back; e) front.

## 2. Que código volta?
**Enunciado.** Numa API com os livros 1 e 2: a) `GET /livros`; b) `GET /livros/9`; c) `POST /livros` com dados certos; d) `POST /livros` sem o título; e) `DELETE /livros/1`; f) `DELETE /livros`.

**Resposta.** a) 200; b) 404; c) 201; d) 400; e) 204; f) 405, se apagar tudo não foi previsto.

# Listas

## 3. O laço certo
**Enunciado.** Escreva `somarPrecos(estoque)`. O estoque é um objeto como `{ banana: 3, uva: 8 }`.

**Resposta.**
```js
function somarPrecos(estoque) {
  let soma = 0;
  for (const nome in estoque) soma += estoque[nome];
  return soma;
}
```
Ou, sem laço: `Object.values(estoque).reduce((a, b) => a + b, 0)`.

## 4. Agrupar por letra
**Enunciado.** Escreva `porInicial(nomes)`, que devolve um objeto com uma lista para cada letra inicial, em maiúscula.

**Resposta.**
```js
const porInicial = (nomes) =>
  nomes.reduce((grupos, nome) => {
    const letra = nome[0].toUpperCase();
    (grupos[letra] ??= []).push(nome);
    return grupos;
  }, {});
```

# Esperar

## 5. O seu próprio callback
**Enunciado.** Escreva `repetir(vezes, acao)`, que chama `acao` com 1, 2, 3...

**Resposta.**
```js
function repetir(vezes, acao) {
  for (let i = 1; i <= vezes; i++) acao(i);
}
```
É um callback que roda na hora.

## 6. De callback para promessa
**Enunciado.** `somarDepois(a, b, pronto)` chama `pronto(erro, soma)`. Crie `somar(a, b)`, que devolve uma promessa.
```js
function somarDepois(a, b, pronto) {
  setTimeout(() => {
    if (Number.isNaN(a + b)) pronto(new Error("não são números"));
    else pronto(null, a + b);
  }, 5);
}
```
**Resposta.**
```js
const somar = (a, b) =>
  new Promise((certo, errado) => {
    somarDepois(a, b, (erro, soma) => (erro ? errado(erro) : certo(soma)));
  });
```
`promisify(somarDepois)`, de `node:util`, faz o mesmo.

## 7. Tentar de novo
**Enunciado.** Escreva `tentar(acao, vezes)`, que repete uma ação que pode falhar. Se todas falharem, o último erro aparece.

**Resposta.**
```js
async function tentar(acao, vezes) {
  let ultimo;
  for (let i = 0; i < vezes; i++) {
    try {
      return await acao();
    } catch (erro) {
      ultimo = erro;
    }
  }
  throw ultimo;
}
```
Sem o `await` antes de `acao()`, o `catch` não pegaria o erro. Na vida real, espere um pouco mais a cada vez, e só repita o que pode ser repetido sem dano.

## 8. Buscar todos juntos
**Enunciado.** `buscar(id)` devolve uma promessa. Busque vários ao mesmo tempo, sem perder os que deram certo quando um falha.

**Resposta.**
```js
async function buscarTodos(ids, buscar) {
  const respostas = await Promise.allSettled(ids.map((id) => buscar(id)));
  return respostas.filter((r) => r.status === "fulfilled").map((r) => r.value);
}
```
`Promise.all` falharia inteiro por causa de um só.

# Servidor

## 9. Escapar
**Enunciado.** Escreva `escapar(texto)`, para pôr no HTML o que uma pessoa digitou.

**Resposta.**
```js
function escapar(texto) {
  const trocas = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(texto).replace(/[&<>"']/g, (c) => trocas[c]);
}
```

## 10. PUT ou PATCH?
**Enunciado.** O livro 1 é `{ titulo: "Contos do mar", paginas: 120 }`. O que acontece ao mandar só `{ "paginas": 130 }`, com PATCH e com PUT?

**Resposta.** Com PATCH, o título fica e as páginas mudam. Com PUT, a API recusa com 400: faltou o título, e PUT troca o livro inteiro.

## 11. Ache os erros
**Enunciado.** O que está errado neste servidor?
```js
createServer(async (pedido, resposta) => {
  const texto = await readFile("." + pedido.url, "utf8");
  resposta.end(texto);
}).listen(3000);
```
**Resposta.**
1. `pedido.url` pode pedir qualquer arquivo da pasta, até o `.env` com as senhas, ou sair dela com `..`. Use uma lista do que pode ser entregue.
2. Se o arquivo não existir, a recusa sem `catch` encerra o programa.
3. Falta o `content-type`.
4. Sem o `"127.0.0.1"`, o servidor aceita pedidos de outros aparelhos da rede.

## 12. A API completa
**Enunciado.** Faça uma API de livros que lista, procura, cria, troca, muda e apaga, e uma página que mostra a estante.

**Resposta.** Está em `exemplo/`:
- [api.js](/fundamentos-da-web/nodejs-e-apis/exemplo/api.js): as regras, sem rede;
- [servidor.mjs](/fundamentos-da-web/nodejs-e-apis/exemplo/servidor.mjs): lê o pedido e escreve a resposta;
- [pagina.mjs](/fundamentos-da-web/nodejs-e-apis/exemplo/pagina.mjs): monta o HTML;
- [principal.mjs](/fundamentos-da-web/nodejs-e-apis/exemplo/principal.mjs): liga tudo.
