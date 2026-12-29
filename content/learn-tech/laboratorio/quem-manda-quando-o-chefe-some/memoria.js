// Guarda as variáveis e os objetos de um programa pequeno e fotografa cada passo.
globalThis.Memoria = (() => {
  class Objeto {
    constructor(id, classe, campos) {
      Object.assign(this, { id, classe, campos });
    }
  }

  // Como um valor aparece no desenho.
  function escrever(valor) {
    if (valor instanceof Objeto) return `objeto ${valor.id}`;
    if (valor === undefined) return "sem valor";
    if (typeof valor === "string") return `"${valor}"`;
    return String(valor);
  }

  class Memoria {
    variaveis = {};
    objetos = [];
    tela = [];

    criar(classe, campos) {
      const objeto = new Objeto(this.objetos.length + 1, classe, campos);
      this.objetos.push(objeto);
      return objeto;
    }

    // As marcas trazem nomes de variáveis ("a"), de campos ("1.saldo") ou de objetos ("1").
    fotografar({ muda = [], olha = [], errado = [] }) {
      const usadas = new Set();
      const estado = (chave) => {
        for (const [nome, lista] of [["errado", errado], ["atual", muda], ["marcado", olha]]) {
          if (lista.includes(chave)) {
            usadas.add(chave);
            return nome;
          }
        }
        return "";
      };
      const foto = {
        variaveis: Object.entries(this.variaveis).map(([nome, valor]) => ({ nome, valor: escrever(valor), estado: estado(nome) })),
        objetos: this.objetos.map(({ id, classe, campos }) => ({
          id,
          classe,
          estado: estado(String(id)),
          campos: Object.entries(campos).map(([nome, valor]) => ({ nome, valor: escrever(valor), estado: estado(`${id}.${nome}`) })),
        })),
        tela: [...this.tela],
      };
      const perdida = [...muda, ...olha, ...errado].find((chave) => !usadas.has(chave));
      if (perdida) throw new Error(`Marca sem desenho: ${perdida}`);
      return foto;
    }
  }

  // Cada cena recebe m, a memória, e foto(linha, texto, marcas).
  return (cenas) => ({
    cenas: Object.keys(cenas),
    rodar(qual) {
      const { titulo, codigo, rodar } = cenas[qual];
      const m = new Memoria();
      const fotos = [];
      rodar(m, (linha, texto, { falha = null, ...marcas } = {}) => fotos.push({ linha, texto, falha, ...m.fotografar(marcas) }));
      return { titulo, codigo, fotos };
    },
  });
})();
