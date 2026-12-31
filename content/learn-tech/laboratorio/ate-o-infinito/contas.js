// As duas caudas, a fuga no zero, a corneta e o elevador que não assenta. Sem tela.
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
    caudas: {
      titulo: "Duas curvas parecidas",
      codigo: ["some de 1 até b", "embaixo de 1/x²", "embaixo de 1/x", "empurre b"],
      rodar(foto) {
        const bs = [10, 1000, 1e6];
        const ver = (linha, texto, n, a = "…", b = "…") => {
          const g = grafico({ de: 1, ate: 8, baixo: 0, alto: 1, h: 110 });
          g.curva((x) => 1 / x).curva((x) => 1 / (x * x), "usada");
          const fila = (nome, f, casas) => ({ nome, itens: bs.map((x, i) => item(`até ${br(x)}`, i < n ? br(f(x), casas) : "?", i === n - 1 ? "atual" : "")) });
          foto(linha, texto, [fila("Área sob 1/x²", (x) => 1 - 1 / x, 6), fila("Área sob 1/x", Math.log, 1)], [conta("1/x², sem fim", a), conta("1/x, sem fim", b)], g.pronto("Duas curvas que descem de 1 para perto de zero. A de 1/x² desce mais depressa."));
        };
        ver(0, "As duas curvas vão a zero. Quanta área há embaixo de cada uma, sem fim?", 0);
        ver(1, "Até 10, uma soma 0,9, e a outra, 2,3.", 1);
        ver(3, "Até mil, 0,999 e 6,9.", 2);
        ver(3, "Até um milhão, 0,999999 e 13,8. Uma parou. A outra não.", 3, "1");
        ver(2, "A de 1/x cresce devagar, e nunca para. Ir a zero não basta.", 3, "1", "diverge");
      },
    },
    fuga: {
      titulo: "A fuga perto do zero",
      codigo: ["some de b até 1", "1/raiz(x): 2 − 2 · raiz(b)", "1/x²: 1/b − 1", "leve b a 0"],
      rodar(foto) {
        const bs = [0.01, 0.0001, 0.000001];
        const ver = (linha, texto, n, m, a = "…", b = "…") => {
          const fila = (nome, f, k) => ({ nome, itens: bs.map((x, i) => item(`de ${br(x, 6)}`, i < k ? br(f(x), 3) : "?", i === k - 1 ? "atual" : "")) });
          foto(linha, texto, [fila("Área sob 1/raiz(x)", (x) => 2 - 2 * Math.sqrt(x), n), fila("Área sob 1/x²", (x) => 1 / x - 1, m)], [conta("1/raiz(x)", a), conta("1/x²", b)]);
        };
        ver(0, "Perto do zero, as duas funções sobem sem teto. E a área?", 0, 0);
        ver(1, "A de 1/raiz(x), a partir de 0,01, é 1,8.", 1, 0);
        ver(3, "Mais perto do zero, 1,98 e 1,998. Vai a 2: altura infinita, área finita.", 3, 0, "2");
        ver(2, "A de 1/x² passa de 99 para 9.999, e depois para quase um milhão.", 3, 3, "2");
        ver(3, "Essa não assenta. Diverge.", 3, 3, "2", "diverge");
      },
    },
    corneta: {
      titulo: "A corneta de Gabriel",
      codigo: ["gire 1/x, de 1 até b", "volume: π · (1 − 1/b)", "área: mais que 2π · ln(b)"],
      rodar(foto) {
        const bs = [10, 100, 1000];
        const ver = (linha, texto, v, a, fim = false) => {
          const g = grafico({ de: 1, ate: 8, baixo: -1.1, alto: 1.1, h: 120 });
          g.curva((x) => 1 / x, "usada").curva((x) => -1 / x, "usada").reta(1, -1, 1, 1);
          const fila = (nome, f, k, antes = "") => ({ nome, itens: bs.map((x, i) => item(`até ${br(x)}`, i < k ? antes + br(f(x)) : "?", i === k - 1 ? "atual" : "")) });
          foto(linha, texto, [fila("Cabe dentro", (x) => Math.PI * (1 - 1 / x), v), fila("Parede", (x) => 2 * Math.PI * Math.log(x), a, "mais de ")], [conta("Volume", fim ? "π" : "…"), conta("Parede", fim ? "infinita" : "…")], g.pronto("Perfil da corneta: larga na boca, à esquerda, e cada vez mais fina para a direita."));
        };
        ver(0, "Gire 1/x em volta do eixo. Sai uma corneta sem fim. Quanta tinta cabe nela?", 0, 0);
        ver(1, "Até 10, cabem 2,83. Até 1.000, 3,14. O volume para em π.", 3, 0);
        ver(2, "A parede, até 10, passa de 14,47.", 3, 1);
        ver(2, "Até 1.000, passa de 43,4. Essa não para.", 3, 3);
        ver(undefined, "Enche-se com π de tinta, e não se pinta. Só com tinta sem espessura.", 3, 3, true);
      },
    },
    elevador: {
      titulo: "O elevador não assenta",
      codigo: ["5 s subindo, 5 s descendo", "2 metros por segundo", "há um número no fim?"],
      rodar(foto) {
        const altura = (s) => 10 - 2 * Math.abs((s % 10) - 5);
        const ver = (linha, texto, n, valor = "…") => {
          const g = grafico({ de: 0, ate: 20, baixo: 0, alto: 11, h: 130 });
          if (n) g.curva(altura, "usada", 0, n * 5, n);
          foto(linha, texto, [{ nome: "Altura, em metros", itens: [1, 2, 3, 4].map((k) => item(`até ${k * 5} s`, k <= n ? br(altura(k * 5)) : "?", k === n ? "atual" : "")) }], [conta("Sem fim", valor)], g.pronto(n ? "A área acumulada da velocidade sobe até 10 e volta a 0, um dente depois do outro." : "Eixos vazios, à espera da área acumulada."));
        };
        ver(0, "Um elevador sobe e desce para sempre. Quanto dá a soma da velocidade até o infinito?", 0);
        ver(1, "Até 5 segundos, subiu 10 metros.", 1);
        ver(1, "Até 10 segundos, a descida desfaz a subida: 0.", 2);
        ver(1, "Depois, 10 de novo, e 0 de novo.", 4);
        ver(2, "A soma não cresce sem parar, mas também não assenta. Diverge.", 4, "diverge");
      },
    },
  });
})();
