import { Cupom } from "./cupom.mjs";
import { Produto } from "./produto.mjs";

// Um carrinho tem produtos e tem um cupom: por isso, composição.
export class Carrinho {
  #itens = [];
  #cupom;

  constructor(cupom = new Cupom()) {
    this.#cupom = cupom;
  }
  incluir(produto) {
    if (!(produto instanceof Produto)) throw new TypeError("O carrinho só aceita produtos");
    this.#itens.push(produto);
    return this;
  }
  get soma() {
    return this.#itens.reduce((total, p) => total + p.centavos, 0);
  }
  get desconto() {
    return this.#cupom.descontoPara(this.soma);
  }
  get total() {
    return Math.round((this.soma * (100 - this.desconto)) / 100);
  }
  // Cada item responde do seu jeito: o livro fala da autoria, o produto não.
  linhas() {
    return [...this.#itens.map((p) => p.dados()), `Desconto: ${this.desconto}%`, `Total: ${Produto.emReais(this.total)}`];
  }
}
