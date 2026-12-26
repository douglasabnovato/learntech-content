// Onde o JavaScript procura um nome: no objeto e, se não achar, subindo de classe em classe.
globalThis.Cadeia = (() => {
  class Produto {
    static moeda = "R$";
    #desconto = 0;
    constructor(nome, preco) {
      this.nome = nome;
      this.preco = preco;
    }
    descrever() {
      return `${this.nome}, ${this.precoFinal}`;
    }
    get precoFinal() {
      return this.preco - this.#desconto;
    }
    static comparar(a, b) {
      return a.preco - b.preco;
    }
  }
  class Livro extends Produto {
    constructor(nome, preco, paginas) {
      super(nome, preco);
      this.paginas = paginas;
    }
    descrever() {
      return `${super.descrever()}, ${this.paginas} páginas`;
    }
  }
  class Ebook extends Livro {
    constructor(nome, preco, paginas, formato) {
      super(nome, preco, paginas);
      this.formato = formato;
    }
    baixar() {
      return `${this.nome}.${this.formato}`;
    }
  }
  const OBJETOS = { caneca: new Produto("Caneca", 30), romance: new Livro("Romance", 45, 320), guia: new Ebook("Guia", 20, 90, "epub") };
  const NOMES = ["nome", "paginas", "formato", "descrever", "baixar", "precoFinal", "toString", "moeda", "comparar", "autor"];

  // Cada lugar visitado, do objeto para cima. O último é onde achou, ou o fim da linha.
  function procurar(objeto, nome) {
    const passos = [];
    for (let lugar = objeto; lugar; lugar = Object.getPrototypeOf(lugar)) {
      const achou = Object.hasOwn(lugar, nome);
      passos.push({ lugar: lugar === objeto ? "No próprio objeto" : `Na classe ${lugar.constructor.name}`, achou });
      if (achou) return { passos, dono: lugar };
    }
    return { passos, dono: null };
  }
  function explicar(objeto, nome) {
    const { passos, dono } = procurar(objeto, nome);
    if (dono) {
      const { get, value } = Object.getOwnPropertyDescriptor(dono, nome);
      const tipo = get ? "um acesso calculado (get)" : typeof value === "function" ? "um método" : "um atributo";
      return { passos, texto: `É ${tipo}. ${typeof value === "function" ? `Chamado, devolve: ${objeto[nome]()}` : `Valor: ${objeto[nome]}`}` };
    }
    const classe = Object.values({ Produto, Livro, Ebook }).find((c) => Object.hasOwn(c, nome));
    return { passos, texto: classe ? `undefined. Ele é estático: pertence à classe, e se usa como ${classe.name}.${nome}.` : "undefined. Ninguém tem esse nome, e o JavaScript não avisa." };
  }
  return { OBJETOS, NOMES, procurar, explicar, classes: { Produto, Livro, Ebook } };
})();
