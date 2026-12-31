// A carga do caminhão, a raiz que some, a soma de exp(−20) e as retas quase paralelas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => (n || 0).toLocaleString("pt-BR", { maximumFractionDigits: casas }).replace("-", "−");
  /* Um gráfico com as linhas do molde: a curva vira trechos retos, e os eixos são tracejados. */
  function grafico({ de, ate, baixo, alto, h = 180 }) {
    const X = (x) => 24 + (272 * (x - de)) / (ate - de);
    const Y = (y) => h - 16 - ((h - 32) * (y - baixo)) / (alto - baixo);
    const ligacoes = [];
    const nos = [];
    const reta = (x1, y1, x2, y2, estado = "") => ligacoes.push({ x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), estado, peso: "" });
    const g = {
      reta,
      curva(f, estado = "", a = de, b = ate, n = 40) {
        for (let i = 0; i < n; i++) {
          const x = a + ((b - a) * i) / n;
          const v = a + ((b - a) * (i + 1)) / n;
          if ([f(x), f(v)].every((y) => y >= baixo && y <= alto)) reta(x, f(x), v, f(v), estado);
        }
        return g;
      },
      ponto(x, y, nome, estado = "") {
        nos.push({ nome, detalhe: "", x: X(x), y: Y(y), estado });
        return g;
      },
      pronto: (descricao) => ({ alto: h, nos, ligacoes, descricao }),
    };
    if (baixo <= 0 && alto >= 0) reta(de, 0, ate, 0, "talvez");
    if (de <= 0 && ate >= 0) reta(0, baixo, 0, alto, "talvez");
    return g;
  }
  const tres = (x) => Number(x.toPrecision(3));
  const taylor = (x, n) => {
    let termo = 1, soma = 1;
    for (let k = 1; k <= n; k++) {
      termo *= x / k;
      soma += termo;
    }
    return soma;
  };
  return motor({
    balanca: {
      titulo: "A carga do caminhão",
      codigo: ["pese cheio e vazio", "subtraia", "some os dois erros", "erro ÷ resultado"],
      rodar(foto) {
        const cheio = 20015, vazio = 20000, erro = 10;
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "As pesagens", itens: [item("cheio", `${br(cheio)} ± ${erro}`, n === 1 ? "atual" : ""), item("vazio", `${br(vazio)} ± ${erro}`, n === 1 ? "atual" : "")] }, { nome: "A carga", itens: [item("diferença", n > 1 ? br(cheio - vazio) : "?", n === 2 ? "atual" : ""), item("erro", n > 2 ? `± ${2 * erro}` : "?", n > 2 ? "marcado" : "")] }], [conta("Erro de cada pesagem", n > 0 ? `${br((100 * erro) / vazio)}%` : "…"), conta("Erro da carga", n > 3 ? `${br((200 * erro) / (cheio - vazio), 0)}%` : "…")]);
        ver(0, "A balança erra até 10 kg. Quanto pesa a carga?", 0);
        ver(0, "Cada pesagem é ótima: erro de 0,05%.", 1);
        ver(1, "A carga é a diferença: 15 kg.", 2);
        ver(2, "Na subtração, os erros se somam: 20 kg para cada lado.", 3);
        ver(3, "O erro é maior que a carga. As pesagens eram boas, e a conta estragou.", 4);
      },
    },
    raizes: {
      titulo: "A raiz que sumiu",
      codigo: ["x² − 100x + 1 = 0", "raiz de 9.996", "(100 + raiz) ÷ 2", "(100 − raiz) ÷ 2", "1 ÷ raiz grande"],
      rodar(foto) {
        const d = tres(Math.sqrt(9996)), grande = tres((100 + d) / 2), ruim = tres((100 - d) / 2), boa = tres(1 / grande);
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Com 3 algarismos", itens: [item("raiz de 9.996", n > 0 ? br(d) : "?", n === 1 ? "atual" : ""), item("x grande", n > 1 ? br(grande) : "?", n === 2 ? "atual" : "")] }, { nome: "x pequeno", itens: [item("pela fórmula", n > 2 ? br(ruim) : "?", n > 2 ? "marcado" : ""), item("pelo produto", n > 3 ? br(boa) : "?", n > 3 ? "pronto" : "")] }], [conta("Certo", n > 0 ? "99,99 e 0,010001" : "…")]);
        ver(0, "A fórmula da escola, numa máquina de 3 algarismos.", 0);
        ver(1, "A raiz quadrada arredonda para 100.", 1);
        ver(2, "Com o mais, sai 100. O certo é 99,99: muito bom.", 2);
        ver(3, "Com o menos, 100 − 100 dá 0. Perdeu tudo.", 3);
        ver(4, "O produto das raízes é 1. Dividindo, a pequena volta.", 4);
      },
    },
    soma: {
      titulo: "Do enorme ao quase zero",
      codigo: ["some 1 − 20 + 200 − …", "olhe no meio do caminho", "vá até o fim", "ou some com 20, e inverta"],
      rodar(foto) {
        const ate = [10, 20, 40], bi = (x) => br(x * 1e9, 1);
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "A soma, até o grau", itens: ate.map((g, i) => item(String(g), i < n ? br(taylor(-20, g), 0) : "?", i === n - 1 ? "atual" : "")) }, { nome: "No fim, em bilionésimos", itens: [item("com sinal", n > 3 ? bi(taylor(-20, 200)) : "?", n > 3 ? "marcado" : ""), item("1 ÷ exp(20)", n > 4 ? bi(1 / taylor(20, 200)) : "?", n > 4 ? "pronto" : "")] }], [conta("Certo, em bilionésimos", n > 3 ? bi(Math.exp(-20)) : "…")]);
        ver(0, "exp(−20) é quase zero. A soma dele tem termos que trocam de sinal.", 0);
        ver(1, "No grau 10, a soma está em quase 2 milhões.", 1);
        ver(1, "No grau 20, em 21 milhões. O resultado tem de ser quase zero.", 2);
        ver(1, "Os gigantes vão se cancelando, e deixam os restos dos arredondamentos.", 3);
        ver(2, "No fim, dá quase o triplo do certo.", 4);
        ver(3, "Somando com 20, tudo é positivo. Nada se cancela, e a conta acerta.", 5);
      },
    },
    retas: {
      titulo: "Duas retas quase iguais",
      codigo: ["x + y = 2", "x + 1,0001·y = 2,0001", "troque 2,0001 por 2"],
      rodar(foto) {
        const resolve = (c) => {
          const y = (c - 2) / 0.0001;
          return [2 - y, y];
        };
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -0.4, ate: 2.8, baixo: -0.5, alto: 2.5, h: 120 }), [a, b] = [2.0001, 2].map(resolve);
          g.curva((x) => 2 - x);
          if (n > 0) g.ponto(...a, "antes", n === 1 ? "atual" : "");
          if (n > 1) g.ponto(...b, "depois", "marcado");
          const p = (v) => `(${br(v[0])}; ${br(v[1])})`;
          foto(linha, texto, [{ nome: "Onde se cruzam", itens: [item("antes", n > 0 ? p(a) : "?", n === 1 ? "atual" : ""), item("depois", n > 1 ? p(b) : "?", n > 1 ? "marcado" : "")] }], [conta("Mudança no dado", n > 1 ? "0,005%" : "…")], g.pronto(`Duas retas tão próximas que o desenho mostra uma só${n > 0 ? ", com o cruzamento em (1, 1)" : ""}${n > 1 ? " e, depois da mudança, em (2, 0)" : ""}.`));
        };
        ver(0, "São duas retas. No desenho, uma está em cima da outra.", 0);
        ver(1, "Elas se cruzam em (1, 1).", 1);
        ver(2, "Um sopro no último número, e o cruzamento pula para (2, 0).", 2);
        ver(2, "As contas foram perfeitas. A culpa é do problema: ele é mal condicionado.", 3);
      },
    },
  });
})();
