# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. O console como calculadora e lupa
Em qualquer página, aperte F12 e abra o Console:
```js
document.querySelectorAll("img:not([alt])").length
```
Conta as imagens sem texto alternativo. Só cole ali código que você entende: ele age com a sua conta aberta no site.

## 2. Guardar uma preferência
```js
localStorage.setItem("tema", "escuro");
const tema = localStorage.getItem("tema") ?? "claro";
```
Fica só naquele navegador, naquele site, e só guarda textos. Para listas e objetos, use `JSON.stringify` ao guardar e `JSON.parse` ao ler. Não guarde senhas ali.

## 3. Achar onde o código falha
Na aba Fontes das ferramentas, clique no número de uma linha para criar um ponto de parada. Recarregue: a página para ali, com o valor de cada variável à vista.

# Fontes
| Assunto | Fonte |
|---|---|
| Edições do padrão | Ecma, [ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/) |
| `let` e `const` | MDN, [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) e [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) |
| Tipos | MDN, [Data types and data structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures) |
| Comparar | MDN, [Equality comparisons and sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) |
| Parâmetro e argumento | MDN, [Parameter](https://developer.mozilla.org/en-US/docs/Glossary/Parameter) |
| `concat` devolve outra lista | MDN, [Array.concat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat) |
| `defer` | MDN, [script](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script) |
| Texto e HTML | MDN, [textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) e [innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML) |
| Eventos | MDN, [addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener) |
| Buscar na rede | MDN, [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) |
| Ordem de execução | MDN, [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) |
| Guardar no navegador | MDN, [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) |

O que o resumo diz sobre trabalho é conselho nosso, sem fonte.
