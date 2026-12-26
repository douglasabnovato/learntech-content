/* eslint-disable @typescript-eslint/no-this-alias */
// O mínimo de uma página, para testar o mini-react no Node sem instalar nada.
const SOZINHAS = new Set(["input", "br", "img", "hr"]);
const TROCAS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\u00a0": "&nbsp;" };
class No {
  childNodes = [];
  parentNode = null;
  insertBefore(no, antes) {
    no.parentNode?.removeChild(no);
    this.childNodes.splice(antes ? this.childNodes.indexOf(antes) : this.childNodes.length, 0, no);
    no.parentNode = this;
    return no;
  }
  removeChild(no) {
    this.childNodes.splice(this.childNodes.indexOf(no), 1);
    no.parentNode = null;
  }
  get textContent() {
    return this.childNodes.map((n) => n.textContent).join("");
  }
}
class Texto extends No {
  constructor(t) {
    super();
    this.nodeValue = t;
  }
  get textContent() {
    return this.nodeValue;
  }
  get outerHTML() {
    return this.nodeValue.replace(/[&<>\u00a0]/g, (c) => TROCAS[c]);
  }
}
class Elemento extends No {
  atributos = new Map();
  ouvintes = [];
  style = {};
  value = "";
  checked = false;
  constructor(nome) {
    super();
    this.nome = nome;
    this.tagName = nome.toUpperCase();
  }
  setAttribute(n, v) {
    this.atributos.set(n, v);
    if (n === "value") this.value = v;
  }
  removeAttribute(n) {
    this.atributos.delete(n);
  }
  getAttribute(n) {
    return this.atributos.get(n) ?? null;
  }
  focus() {
    Elemento.comFoco = this;
  }
  addEventListener(tipo, f) {
    this.ouvintes.push([tipo, f]);
  }
  disparar(tipo, dados = {}) {
    const evento = { type: tipo, target: this, preventDefault() {}, stopPropagation() { this.parado = true; }, ...dados };
    for (let n = this; n && !evento.parado; n = n.parentNode) for (const [t, f] of n.ouvintes ?? []) if (t === tipo) f({ ...evento, currentTarget: n, stopPropagation: () => (evento.parado = true) });
  }
  get innerHTML() {
    return this.childNodes.map((n) => n.outerHTML).join("");
  }
  get outerHTML() {
    const css = Object.entries(this.style).filter(([, v]) => v).map(([k, v]) => `${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${v};`).join(" ");
    const atributos = [...this.atributos, ...(css ? [["style", css]] : [])].map(([n, v]) => ` ${n}="${v.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`).join("");
    return `<${this.nome}${atributos}>${SOZINHAS.has(this.nome) ? "" : `${this.innerHTML}</${this.nome}>`}`;
  }
  procurar(teste) {
    return this.childNodes.flatMap((n) => (n instanceof Elemento ? [...(teste(n) ? [n] : []), ...n.procurar(teste)] : []));
  }
}
export const documento = { createElement: (n) => new Elemento(n), createTextNode: (t) => new Texto(t) };
export const comFoco = () => Elemento.comFoco;
// Um botão pelo texto, um campo pela ordem.
export const botao = (raiz, texto) => raiz.procurar((e) => e.nome === "button" && e.textContent === texto)[0];
export const campo = (raiz, n = 0) => raiz.procurar((e) => ["input", "textarea", "select"].includes(e.nome))[n];
export const digitar = (e, texto) => {
  e.value = texto;
  e.disparar("input");
};
