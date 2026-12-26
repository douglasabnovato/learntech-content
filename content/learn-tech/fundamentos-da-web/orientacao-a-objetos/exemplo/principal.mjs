import { Carrinho } from "./carrinho.mjs";
import { Livro } from "./livro.mjs";
import { Produto } from "./produto.mjs";

const carrinho = new Carrinho().incluir(new Produto("Luminária", 48_000)).incluir(new Livro("Contos do mar", 4_500, "Ana Lima"));

if (globalThis.document) {
  document.getElementById("recibo").replaceChildren(
    ...carrinho.linhas().map((linha) => {
      const item = document.createElement("li");
      item.textContent = linha;
      return item;
    }),
  );
} else {
  console.log(carrinho.linhas().join("\n"));
}
