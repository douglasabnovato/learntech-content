# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Você já usa objetos de classes
```js
const hoje = new Date();
const letras = new Set("banana");
const partes = new URL("https://example.com/loja?pagina=2");
partes.searchParams.get("pagina"); // "2"
```
Datas, conjuntos e endereços já vêm prontos, com métodos. Antes de criar uma classe, veja se a linguagem não tem uma.

## 2. Um erro com nome próprio
```js
class SaldoInsuficiente extends Error {
  constructor(falta) {
    super(`Faltam ${falta} centavos`);
    this.name = "SaldoInsuficiente";
    this.falta = falta;
  }
}
```
Quem chama pode separar este erro dos outros com `erro instanceof SaldoInsuficiente`, e usar `erro.falta`.

## 3. Descobrir o que um objeto sabe fazer
No console do navegador, `console.dir(objeto)` mostra os atributos e, em `[[Prototype]]`, os métodos da classe.

# Fontes
Todas da MDN, em inglês.

| Assunto | Fonte |
|---|---|
| Classes | [Using classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_classes) |
| Construtor | [constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/constructor) |
| Atributos | [Public class fields](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Public_class_fields) |
| `#` | [Private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) |
| `get` e `set` | [getter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get) |
| `static` | [static](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static) |
| Herança | [extends](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends) e [super](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super) |
| `this` | [this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) |
| Modo estrito | [Strict mode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) |
| Módulos | [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) |
| Protótipos | [Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain) |

A preferência por composição e o limite de dois ou três níveis de herança são conselhos nossos.
