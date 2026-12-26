# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Conversar com uma API pelo terminal
Com o servidor do exemplo ligado, em outro Git Bash:
```bash
curl http://localhost:3000/livros
curl -X POST http://localhost:3000/livros -H "content-type: application/json" -d '{"titulo":"Poemas","paginas":60}'
curl -i -X DELETE http://localhost:3000/livros/1
```
O `-i` mostra o código e os cabeçalhos.

## 2. Um script que poupa trabalho
```js
import { readdir, stat } from "node:fs/promises";

for (const nome of await readdir(".")) {
  const { size } = await stat(nome);
  if (size > 1_000_000) console.log(nome, Math.round(size / 1_000_000), "MB");
}
```
Lista o que passa de 1 MB na pasta. Só lê, não muda nada.

## 3. Usar uma API pública
```js
const resposta = await fetch("https://swapi.dev/api/people/1/");
if (!resposta.ok) throw new Error(`Falhou: ${resposta.status}`);
const { name, films } = await resposta.json();
console.log(name, films.length);
```
Esta API, de Star Wars, serve para treinar laços. Respondeu em 26/12/2026. Ela já ficou fora do ar: se não responder, use a API do [exemplo](/fundamentos-da-web/nodejs-e-apis/exemplo/principal.mjs) desta aula.

# Fontes
| Assunto | Fonte |
|---|---|
| O que é o Node | [About Node.js](https://nodejs.org/en/about) |
| Versões LTS | [Node.js Releases](https://nodejs.org/en/about/previous-releases) |
| Laço de eventos | [The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) |
| Não travar a linha | [Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) |
| `node:http` e `promisify` | [HTTP](https://nodejs.org/api/http.html) e [Util](https://nodejs.org/api/util.html) |
| `package.json` e `npm ci` | npm, [package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) e [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci) |
| Callback | MDN, [Callback function](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function) |
| Promessas | MDN, [Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) e [Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) |
| Laços | MDN, [for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) e [for...in](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) |
| REST | Fielding, [capítulo 5 da tese](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm) |
| PUT e PATCH | MDN, [PUT](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PUT) e [PATCH](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PATCH) |
| Códigos | MDN, [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status), [401](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401) e [403](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/403) |
| Express | [Installing](https://expressjs.com/en/starter/installing.html) e [Routing](https://expressjs.com/en/guide/routing.html) |
| EJS | [ejs.co](https://ejs.co/) |
| Fim do plano gratuito | [Heroku Help](https://help.heroku.com/RSBRUH58/removal-of-heroku-free-product-plans-faq) |
