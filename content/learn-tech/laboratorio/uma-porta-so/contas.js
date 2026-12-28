// Quem atende cada endereço, em que ordem, e de quem é cada linha do programa. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");

  const casa = (rota, caminho) => {
    const [r, c] = [rota.split("/"), caminho.split("/")];
    return r.length === c.length && r.every((p, i) => p.startsWith(":") || p === c[i]);
  };
  const rotas = ["/produtos", "/produtos/novo", "/produtos/:id"];
  const produtos = ["1", "2"];
  const pedidos = [
    ["GET", "/produtos", "A lista. Tudo certo."],
    ["GET", "/produtos/2", "O :id recebe 2, e o produto existe."],
    ["GET", "/produtos/99", "A rota existe, o produto não. Quem decide o 404 é o controlador."],
    ["GET", "/produto", "Falta o \"s\". Nenhuma rota combina."],
    ["POST", "/produtos", "O endereço existe, mas não com esse método."],
  ];
  function atender(metodo, caminho, ordem = rotas) {
    const rota = ordem.find((r) => casa(r, caminho));
    const combina = rota !== undefined;
    const serve = combina && metodo === "GET";
    const acha = serve && (!rota.includes(":") || produtos.includes(caminho.split("/")[2]));
    return { rota, passos: [combina, serve, acha], codigo: !combina ? 404 : !serve ? 405 : acha ? 200 : 404 };
  }
  const passos = ["Combina", "Método serve", "Acha o dado"];
  const gradePedidos = {
    regras: passos.map((rotulo, r) => ({ rotulo, casas: pedidos.map(([m, c]) => (atender(m, c).passos[r] ? 1 : 0)) })),
    separa: pedidos.map(() => false),
  };

  const abertos = ["/produtos/1", "/produtos/2", "/produtos/novo"];
  const depois = ["/produtos", "/produtos/:id", "/produtos/novo"];
  const abre = (caminho, ordem) => atender("GET", caminho, ordem).codigo === 200;
  const gradeOrdem = {
    regras: [
      { rotulo: "Exata antes", casas: abertos.map((c) => (abre(c, rotas) ? 1 : 0)) },
      { rotulo: "Exata depois", casas: abertos.map((c) => (abre(c, depois) ? 1 : 0)) },
    ],
    separa: abertos.map((c) => abre(c, rotas) !== abre(c, depois)),
  };

  const papeis = ["Rota", "Controlador", "Modelo", "Tela"];
  const linhas = [
    ["/contato abre o formulário", 0, "Diz quem cuida de um endereço."],
    ["Buscar e, se não houver, 404", 1, "Liga um pedido a uma resposta."],
    ["Preço não pode ser negativo", 2, "É regra. Valeria também num aplicativo de celular."],
    ["Desconto máximo de 10%", 2, "É regra, e não desenho."],
    ["Preço em vermelho", 3, "Mudaria se o desenho mudasse."],
  ];
  const gradePapeis = {
    regras: papeis.map((rotulo, p) => ({ rotulo, casas: linhas.map(([, dono]) => (dono === p ? 1 : 0)) })),
    separa: linhas.map(() => false),
  };

  return motor({
    codigo: {
      titulo: "Para onde vai o pedido?",
      controle: "Pedido que chegou",
      legenda: "1 é sim. O pedido passa pelas três perguntas, de cima para baixo, e para no primeiro não.",
      valores: faixa(0, pedidos.length - 1, 1),
      inicio: 0,
      mostrar: (i) => `${pedidos[i][0]} ${pedidos[i][1]}`,
      foto(i) {
        const [metodo, caminho, texto] = pedidos[i];
        const r = atender(metodo, caminho);
        return {
          texto,
          conta: [`rota: ${r.rota ?? "nenhuma"}`, `resposta: ${r.codigo}`],
          barras: passos.map((p, k) => sim(p, r.passos[k])),
          grade: gradePedidos,
        };
      },
    },
    ordem: {
      titulo: "A ordem das rotas",
      controle: "Endereço aberto",
      legenda: "1 é abrir a página certa. O ≠ marca onde a ordem muda a resposta.",
      valores: faixa(0, abertos.length - 1, 1),
      inicio: 0,
      mostrar: (i) => abertos[i],
      foto(i) {
        const [a, d] = [atender("GET", abertos[i], rotas), atender("GET", abertos[i], depois)];
        return {
          texto: a.codigo === d.codigo ? "Só a rota com :id combina. A ordem não muda nada." : "Com a rota exata depois, o sistema procura o produto \"novo\" e responde 404.",
          conta: [`antes: ${a.rota}, ${a.codigo}`, `depois: ${d.rota}, ${d.codigo}`],
          barras: [sim("Exata antes", a.codigo === 200), sim("Exata depois", d.codigo === 200)],
          grade: gradeOrdem,
        };
      },
    },
    papeis: {
      titulo: "De quem é esta linha?",
      controle: "O que a linha faz",
      legenda: "Uma coluna por linha do programa. O 1 marca quem cuida dela.",
      valores: faixa(0, linhas.length - 1, 1),
      inicio: 0,
      mostrar: (i) => linhas[i][0],
      foto(i) {
        const [, dono, texto] = linhas[i];
        return {
          texto,
          conta: [`quem cuida: ${papeis[dono].toLowerCase()}`],
          barras: papeis.map((p, k) => sim(p, k === dono)),
          grade: gradePapeis,
        };
      },
    },
    menu: {
      titulo: "Um item novo no menu",
      controle: "Páginas do site",
      legenda: "Arquivos que mudam. Linha cheia: menu repetido em cada página. Linha tracejada: menu numa tela-base.",
      valores: faixa(5, 100, 5),
      inicio: 20,
      mostrar: (n) => `${n} páginas`,
      foto(n) {
        return {
          texto: n < 50 ? "Esquecer uma delas já deixa o site com dois menus." : "Com tantos arquivos, alguém vai esquecer um.",
          conta: [`repetido: ${n} arquivos`, "tela-base: 1 arquivo"],
          barras: [barra("Menu repetido", n, 100, String(n)), barra("Tela-base", 1, 100, "1")],
          ys: [n, 1],
        };
      },
    },
  });
})();
