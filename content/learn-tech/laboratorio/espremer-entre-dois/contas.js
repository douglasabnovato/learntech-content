// O confronto, o seno preso, os juros e as retas de que a curva se aproxima. Sem tela.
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
  return motor({
    confronto: {
      titulo: "Presa entre duas",
      codigo: ["−x² ≤ x² · cos(5/x) ≤ x²", "encolha o x", "as duas vão a 0"],
      rodar(foto) {
        const f = (x) => x * x * Math.cos(5 / x), xs = [0.5, 0.1, 0.01, 0.001];
        const ver = (linha, texto, n, valor = "…") => {
          const g = grafico({ de: -0.5, ate: 0.5, baixo: -0.25, alto: 0.25 });
          g.curva(f, "", -0.5, -0.05, 160).curva(f, "", 0.05, 0.5, 160);
          for (const s of [1, -1]) g.curva((x) => s * x * x, "usada", -0.5, 0.5, 30);
          foto(linha, texto, [{ nome: "O valor, para cada x", itens: xs.map((x, i) => item(br(x, 3), i < n ? br(f(x), 7) : "?", i === n - 1 ? "atual" : "")) }], [conta("Limite em 0", valor)], g.pronto("Uma onda que oscila cada vez mais depressa perto do zero, presa entre duas parábolas que se encostam ali."));
        };
        ver(0, "O cosseno de 5/x oscila sem parar perto de 0. Vezes x², para onde vai?", 0);
        ver(0, "Em 0,5 ela vale perto de −0,21, e não passa de 0,25 para nenhum lado.", 1);
        ver(1, "Troca de sinal, sobe e desce, e nunca sai de entre as duas parábolas.", 3);
        ver(2, "As parábolas se fecham em 0. Quem está no meio vai junto: 0.", 4, "0");
      },
    },
    seno: {
      titulo: "O seno perto do zero",
      codigo: ["cos(x) < sen(x)/x < 1", "encolha o ângulo", "o cosseno vai a 1"],
      rodar(foto) {
        const xs = [1, 0.5, 0.1, 0.01];
        const ver = (linha, texto, n, valor = "…") => foto(linha, texto, [["O cosseno", Math.cos], ["sen(x)/x", (x) => Math.sin(x) / x]].map(([nome, f], k) => ({ nome, itens: xs.map((x, i) => item(br(x), i < n ? br(f(x), 5) : "?", i === n - 1 && k ? "atual" : "")) })), [conta("Limite em 0", valor)]);
        ver(0, "Três áreas num círculo prendem sen(x)/x entre o cosseno e 1.", 0);
        ver(0, "Com 1 radiano, o espaço ainda é largo: de 0,5403 a 1.", 1);
        ver(1, "Com 0,1, os dois já passam de 0,99.", 3);
        ver(2, "O cosseno chega a 1 e empurra o do meio. O limite é 1.", 4, "1");
      },
    },
    juros: {
      titulo: "Juros sobre juros",
      codigo: ["100% ao ano, em n vezes", "(1 + 1/n)ⁿ", "e sem parar?"],
      rodar(foto) {
        const ns = [1, 2, 10, 100, 1000, 1e6];
        const ver = (linha, texto, n, valor = "…") => foto(linha, texto, [{ nome: "Um real vira", itens: ns.map((k, i) => item(k === 1e6 ? "1 milhão" : br(k), i < n ? br((1 + 1 / k) ** k, 4) : "?", i === n - 1 ? "atual" : "")) }], [conta("O teto", valor)]);
        ver(0, "Um real a 100% ao ano. Rendendo mais vezes, quanto dá para ganhar?", 0);
        ver(1, "Uma vez, vira 2. Duas vezes de 50%, 2,25.", 2);
        ver(1, "Dez vezes, 2,5937. Cem, 2,7048. O ganho encolhe.", 4);
        ver(2, "Com um milhão de vezes, 2,7183. Não explode: chega ao número e.", 6, "2,71828…");
      },
    },
    assintotas: {
      titulo: "As retas que atraem",
      codigo: ["(2x² + 1)/(x² − 1)", "muito longe: deitada", "perto do 1: em pé"],
      rodar(foto) {
        const f = (x) => (2 * x * x + 1) / (x * x - 1), L = [10, 100, 1000], P = [1.1, 1.01, 1.001];
        const ver = (linha, texto, a, b) => {
          const g = grafico({ de: 0, ate: 8, baixo: 0, alto: 12 });
          g.curva(f, "", 1.14, 8, 50);
          if (a) g.reta(0, 2, 8, 2, "usada");
          if (b) g.reta(1, 0, 1, 12, "usada");
          foto(linha, texto, [["Muito longe", L, a], ["Perto do 1", P, b]].map(([nome, l, on]) => ({ nome, itens: l.map((x) => item(br(x, 3), on ? br(f(x), x > 5 ? 6 : 0) : "?")) })), [], g.pronto(`Curva à direita do 1: desce de muito alto e se deita perto da altura 2${a ? ", com a reta deitada marcada" : ""}${b ? " e a reta em pé no 1" : ""}.`));
        };
        ver(0, "De que retas esta curva se aproxima?", 0, 0);
        ver(1, "Muito longe, só os x² contam, e ela vai a 2: a reta deitada.", 1, 0);
        ver(2, "Perto do 1, o de baixo some e ela foge para cima: a reta em pé.", 1, 1);
      },
    },
  });
})();
