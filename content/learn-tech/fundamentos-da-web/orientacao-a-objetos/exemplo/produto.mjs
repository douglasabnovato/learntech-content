// Cada classe no seu arquivo. export deixa outros arquivos usarem.
export class Produto {
  #centavos;

  constructor(nome, centavos) {
    this.nome = nome;
    this.centavos = centavos;
  }
  get centavos() {
    return this.#centavos;
  }
  // O construtor também passa por aqui: não há como criar um produto com preço errado.
  set centavos(valor) {
    if (!Number.isSafeInteger(valor) || valor < 0) throw new RangeError(`Preço inválido: ${valor}`);
    this.#centavos = valor;
  }
  get preco() {
    return Produto.emReais(this.#centavos);
  }
  dados() {
    return `${this.nome}: ${this.preco}`;
  }
  static emReais(centavos) {
    return `R$ ${(centavos / 100).toFixed(2).replace(".", ",")}`;
  }
}
