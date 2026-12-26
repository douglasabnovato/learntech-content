import { Produto } from "./produto.mjs";

// Um livro é um produto: por isso, herança.
export class Livro extends Produto {
  constructor(nome, centavos, autoria) {
    super(nome, centavos);
    this.autoria = autoria;
  }
  dados() {
    return `${super.dados()} (de ${this.autoria})`;
  }
}
