// A van, o topo e o fundo, dois preços e o descanso. Sem tela.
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
    van: {
      titulo: "A velocidade que gasta menos",
      codigo: ["custo = 0,02 · v + 128/v", "derivada = 0", "compare com as vizinhas"],
      rodar(foto) {
        const custo = (v) => 0.02 * v + 128 / v, melhor = Math.sqrt(128 / 0.02), vs = [40, 60, melhor, 100, 140];
        const ver = (linha, texto, quais, v, fim) => {
          const g = grafico({ de: 35, ate: 145, baixo: 3, alto: 4.5 });
          g.curva(custo, "", 35, 145, 40);
          if (v) g.ponto(v, custo(v), br(v, 0), fim ? "pronto" : "atual");
          foto(linha, texto, [{ nome: "Velocidade em km/h, e custo de 1 km em reais", itens: vs.map((x, i) => item(br(x, 0), quais.includes(i) ? br(custo(x)) : "?", x === v ? (fim ? "pronto" : "atual") : "")) }], [conta("Combustível e tempo", v ? `${br(0.02 * v)} e ${br(128 / v)}` : "…")], g.pronto("Curva do custo: desce, passa por um fundo na velocidade 80 e volta a subir."));
        };
        ver(0, "Cada hora custa 128 reais, e correr gasta combustível. Que velocidade custa menos?", []);
        ver(0, "A 40, o combustível é pouco, mas o tempo pesa.", [0], 40);
        ver(0, "A 140, sobra tempo, e o combustível toma conta.", [0, 4], 140);
        ver(1, "A derivada é zero em 80. Ali as duas parcelas são iguais.", [0, 2, 4], melhor, true);
        ver(2, "A 60 ou a 100, só um pouco mais. Perto do fundo, errar custa pouco.", [0, 1, 2, 3, 4], 100);
      },
    },
    curva: {
      titulo: "Topo, fundo e ponta",
      codigo: ["derivada: 3x² − 12x", "zero em 0 e em 4", "não esqueça as pontas"],
      rodar(foto) {
        const f = (x) => x ** 3 - 6 * x * x, xs = [-1, 0, 4, 7];
        const ver = (linha, texto, n, foco, valor = "…") => {
          const g = grafico({ de: -1.3, ate: 7.3, baixo: -38, alto: 53 });
          g.curva(f, "", -1, 7, 44);
          for (const x of xs.slice(0, n)) g.ponto(x, f(x), br(x), x === foco ? "atual" : "");
          foto(linha, texto, [{ nome: "Candidatos, e quanto valem", itens: xs.map((x, i) => item(br(x), i < n ? br(f(x)) : "?", x === foco ? (valor === "…" ? "atual" : "pronto") : "")) }], [conta("O maior, de −1 a 7", valor)], g.pronto("Curva que sobe até o zero, desce até o 4 e sobe de novo até o 7."));
        };
        ver(0, "De −1 a 7, onde x³ − 6x² vale mais? A derivada é zero em dois lugares.", 0);
        ver(1, "Em 0, a derivada passa de positiva a negativa. É um topo, e vale 0.", 2, 0);
        ver(1, "Em 4, passa de negativa a positiva. É um fundo, e vale −32.", 3, 4);
        ver(2, "Faltam as pontas. Em 7, ela vale 49, e ganha do topo.", 4, 7, "49");
      },
    },
    precos: {
      titulo: "Receita ou lucro?",
      codigo: ["vende 100 − 2x unidades", "receita: x(100 − 2x)", "lucro: (x − 10)(100 − 2x)"],
      rodar(foto) {
        const ps = [20, 25, 30, 35], R = (x) => x * (100 - 2 * x), L = (x) => (x - 10) * (100 - 2 * x);
        const ver = (linha, texto, r, l) => foto(linha, texto, [["Receita", R, r, 25], ["Lucro", L, l, 30]].map(([nome, f, on, topo]) => ({ nome, itens: ps.map((x) => item(`${x} reais`, on ? br(f(x)) : "?", on && x === topo ? "pronto" : "")) })), []);
        ver(0, "Cada unidade custa 10 reais para fazer. Que preço é o melhor?", 0, 0);
        ver(1, "A receita é maior a 25 reais: 1.250.", 1, 0);
        ver(2, "O lucro é maior a 30 reais: 800. Vende menos e ganha mais.", 1, 1);
      },
    },
    descanso: {
      titulo: "Derivada zero não basta",
      codigo: ["ache onde a derivada é 0", "olhe o sinal antes", "olhe o sinal depois"],
      rodar(foto) {
        const F = [["x²", (x) => 2 * x], ["x³", (x) => 3 * x * x]];
        const ver = (linha, texto, n, k, valor = "…") => {
          const g = grafico({ de: -1.5, ate: 1.5, baixo: -2, alto: 2, h: 160 });
          g.curva(k ? (x) => x ** 3 : (x) => x * x, "usada", -1.25, 1.25, 26);
          const [nome, d] = F[k];
          foto(linha, texto, [{ nome: `Derivada de ${nome}`, itens: [-1, 0, 1].map((x, i) => item(br(x), i < n ? br(d(x)) : "?", x === 0 ? "atual" : "")) }], [conta("Em 0 há", valor)], g.pronto(k ? "Curva de x ao cubo: sobe, descansa no zero e continua subindo." : "Curva de x ao quadrado: desce até o zero e sobe."));
        };
        ver(0, "Em x², a derivada é zero em 0. O que há ali?", 2, 0);
        ver(2, "Antes é negativa, e depois, positiva. Desce e sobe: um fundo.", 3, 0, "um fundo");
        ver(0, "Em x³, a derivada também é zero em 0.", 2, 1);
        ver(2, "Positiva antes e depois. A curva só descansa: nem topo, nem fundo.", 3, 1, "nada");
      },
    },
  });
})();
