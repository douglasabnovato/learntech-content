// A API de livros, sem nada de rede: recebe um pedido e devolve a resposta.
// Por isso a mesma regra roda no servidor (servidor.mjs), na página da aula e nos testes.
globalThis.criarApi = (iniciais = [{ titulo: "Contos do mar", paginas: 120 }, { titulo: "Cartas de Minas", paginas: 80 }]) => {
  const livros = new Map();
  let ultimo = 0;
  const guardar = (dados) => {
    const livro = { id: ++ultimo, ...dados };
    livros.set(livro.id, livro);
    return livro;
  };
  iniciais.forEach(guardar);

  const REGRAS = {
    titulo: (v) => (typeof v === "string" && v.trim().length > 0 && v.trim().length <= 200 ? null : "titulo precisa ser um texto de 1 a 200 letras"),
    paginas: (v) => (Number.isSafeInteger(v) && v > 0 ? null : "paginas precisa ser um número inteiro maior que zero"),
  };

  const responder = (status, corpo, cabecalhos = {}) => ({ status, cabecalhos: corpo === undefined ? cabecalhos : { "content-type": "application/json; charset=utf-8", ...cabecalhos }, corpo });
  const recusar = (status, erro, cabecalhos) => responder(status, { erro }, cabecalhos);

  // Lê o corpo e confere. "parcial" aceita só alguns campos, como pede o PATCH.
  function ler({ tipo = "", corpo = "" }, parcial) {
    if (!/^application\/json\s*(;|$)/i.test(tipo)) return { recusa: recusar(415, "mande o corpo em JSON, com content-type application/json") };
    let dados;
    try {
      dados = JSON.parse(corpo);
    } catch {
      return { recusa: recusar(400, "o corpo não é um JSON válido") };
    }
    if (dados === null || typeof dados !== "object" || Array.isArray(dados)) return { recusa: recusar(400, "o corpo precisa ser um objeto") };
    const erros = Object.keys(dados).filter((c) => !Object.hasOwn(REGRAS, c)).map((c) => `não conheço o campo ${c}`);
    for (const [campo, regra] of Object.entries(REGRAS)) {
      if (parcial && !Object.hasOwn(dados, campo)) continue;
      const erro = regra(dados[campo]);
      if (erro) erros.push(erro);
    }
    if (parcial && !Object.keys(dados).length) erros.push("diga ao menos um campo");
    return erros.length ? { recusa: recusar(400, erros.join("; ")) } : { dados: "titulo" in dados ? { ...dados, titulo: dados.titulo.trim() } : dados };
  }

  const COLECAO = {
    GET({ busca }) {
      const termo = (busca.get("busca") ?? "").trim().toLowerCase();
      return responder(200, [...livros.values()].filter((l) => l.titulo.toLowerCase().includes(termo)));
    },
    POST(pedido) {
      const { recusa, dados } = ler(pedido);
      if (recusa) return recusa;
      const livro = guardar(dados);
      return responder(201, livro, { location: `/livros/${livro.id}` });
    },
  };
  const RECURSO = {
    GET: (_, livro) => responder(200, livro),
    PUT(pedido, { id }) {
      const { recusa, dados } = ler(pedido);
      if (recusa) return recusa;
      livros.set(id, { id, ...dados });
      return responder(200, livros.get(id));
    },
    PATCH(pedido, livro) {
      const { recusa, dados } = ler(pedido, true);
      if (recusa) return recusa;
      livros.set(livro.id, { ...livro, ...dados });
      return responder(200, livros.get(livro.id));
    },
    DELETE(_, { id }) {
      livros.delete(id);
      return responder(204);
    },
  };

  function atender({ metodo = "GET", url, tipo, corpo }) {
    const [caminho, consulta = ""] = url.split(/\?(.*)/s);
    const partes = /^\/livros(?:\/([^/]+))?$/.exec(caminho);
    if (!partes) return recusar(404, "não há nada neste endereço");
    const livro = partes[1] && /^[1-9]\d*$/.test(partes[1]) ? livros.get(Number(partes[1])) : undefined;
    if (partes[1] && !livro) return recusar(404, "não há um livro com esse id");
    const acoes = livro ? RECURSO : COLECAO;
    // HEAD é um GET sem o corpo. Quem corta o corpo é o servidor.
    const acao = metodo === "HEAD" ? "GET" : metodo;
    if (!Object.hasOwn(acoes, acao)) {
      const allow = ["HEAD", "OPTIONS", ...Object.keys(acoes)].sort().join(", ");
      return metodo === "OPTIONS" ? responder(204, undefined, { allow }) : recusar(405, `${metodo} não vale neste endereço`, { allow });
    }
    return acoes[acao]({ tipo, corpo, busca: new URLSearchParams(consulta) }, livro);
  }
  return { atender, livros: () => [...livros.values()] };
};
