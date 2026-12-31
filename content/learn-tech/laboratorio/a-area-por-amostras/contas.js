// O carro medido por segundo, o erro que cai, os pontos de Gauss e o pedaço que sobra. Sem tela.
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
  const V = [0, 12, 20, 24, 25, 25];
  const pesos = (n, regra) => Array.from({ length: n + 1 }, (_, i) => (i === 0 || i === n ? 1 : regra === "simpson" && i % 2 ? 4 : 2));
  const usa = (y, h, regra) => (pesos(y.length - 1, regra).reduce((s, p, i) => s + p * y[i], 0) * h) / (regra === "simpson" ? 3 : 2);
  const amostra = (n) => Array.from({ length: n + 1 }, (_, i) => Math.exp(i / n));
  const CERTO = Math.E - 1;
  return motor({
    carro: {
      titulo: "Quanto o carro andou?",
      codigo: ["velocidade, a cada segundo", "trapézio: 1, 2, 2, 2, 1", "Simpson: 1, 4, 2, 4, 1", "some, e × 1/2 ou × 1/3"],
      rodar(foto) {
        const y = V.slice(0, 5);
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0, ate: 4, baixo: 0, alto: 27, h: 120 }), regra = n > 2 ? "simpson" : "trapezio", p = pesos(4, regra);
          if (n < 3) y.slice(1).forEach((v, i) => g.reta(i, y[i], i + 1, v, n ? "usada" : ""));
          else for (const k of [0, 2]) g.curva((x) => { const s = x - k; return y[k] + s * (y[k + 1] - y[k]) + (s * (s - 1) * (y[k + 2] - 2 * y[k + 1] + y[k])) / 2; }, "usada", k, k + 2, 16);
          foto(linha, texto, [{ nome: "Metros por segundo", itens: y.map((v, i) => item(`${i} s`, br(v))) }, { nome: "Peso × medida", itens: y.map((v, i) => item(n ? `peso ${p[i]}` : "peso", n ? br(p[i] * v) : "?", n === 1 || n === 3 ? "atual" : "")) }], [conta("Trapézio", n > 1 ? `${br(usa(y, 1, "trapezio"), 1)} m` : "…"), conta("Simpson", n > 3 ? `${br(usa(y, 1, "simpson"), 1)} m` : "…")], g.pronto(n < 3 ? "Cinco medidas de velocidade ligadas por retas." : "As mesmas cinco medidas ligadas por dois pedaços de parábola."));
        };
        ver(0, "Só há a velocidade, uma vez por segundo. A distância é a área.", 0);
        ver(1, "Ligue com retas. As pontas contam uma vez, e as do meio, duas.", 1);
        ver(3, "Some e divida por 2: 68,5 metros. As retas passam por baixo da curva.", 2);
        ver(2, "Agora ligue de três em três, com parábolas. Mudam os pesos.", 3);
        ver(3, "Some e divida por 3: 69,7 metros.", 4);
      },
    },
    dobrar: {
      titulo: "Dobre os pedaços",
      codigo: ["área de exp(x), de 0 a 1", "2 pedaços", "4 pedaços", "8 pedaços", "por quanto caiu o erro?"],
      rodar(foto) {
        const ns = [2, 4, 8], e = (n, r) => usa(amostra(n), 1 / n, r) - CERTO;
        const ver = (linha, texto, n) => foto(linha, texto, [["Erro do trapézio", "trapezio"], ["Erro de Simpson", "simpson"]].map(([nome, r]) => ({ nome, itens: ns.map((q, i) => item(`${q} pedaços`, i < n ? br(e(q, r), 6) : "?", i === n - 1 ? "atual" : "")) })), [conta("Trapézio, dividido por", n > 1 ? br(e(ns[n - 2], "trapezio") / e(ns[n - 1], "trapezio"), 1) : "…"), conta("Simpson, dividido por", n > 1 ? br(e(ns[n - 2], "simpson") / e(ns[n - 1], "simpson"), 1) : "…")]);
        ver(0, "Aqui se sabe o valor certo. Dá para medir o erro.", 0);
        ver(1, "Com 2 pedaços, Simpson já erra bem menos.", 1);
        ver(2, "Dobrou os pedaços: um erro foi dividido por 4, e o outro, por quase 16.", 2);
        ver(3, "Dobrou de novo, e caiu na mesma proporção.", 3);
        ver(4, "Por isso Simpson precisa de tão poucos pedaços.", 3);
      },
    },
    gauss: {
      titulo: "Escolha onde medir",
      codigo: ["área de exp(x), de 0 a 1", "trapézio: nas pontas", "Gauss: 2 pontos de dentro", "Gauss: 3 pontos"],
      rodar(foto) {
        const f = Math.exp, m = (t) => 0.5 + t / 2, r3 = 1 / Math.sqrt(3), r6 = Math.sqrt(0.6);
        const pontos = [[0, 1], [m(-r3), m(r3)], [m(-r6), 0.5, m(r6)]], w = [[0.5, 0.5], [0.5, 0.5], [5 / 18, 8 / 18, 5 / 18]];
        const area = pontos.map((p, i) => p.reduce((s, x, k) => s + w[i][k] * f(x), 0));
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0, ate: 1, baixo: 0, alto: 2.8, h: 120 });
          g.curva(f);
          if (n) for (const x of pontos[n - 1]) g.reta(x, 0, x, f(x), "usada");
          foto(linha, texto, [{ nome: "A área", itens: ["2 pontas", "Gauss, 2", "Gauss, 3"].map((nome, i) => item(nome, i < n ? br(area[i], 6) : "?", i === n - 1 ? (n === 3 ? "pronto" : "atual") : "")) }], [conta("Certo", br(CERTO, 6)), conta("Onde mediu", n ? pontos[n - 1].map((x) => br(x, 3)).join("; ") : "…")], g.pronto(`Curva de exp(x) de 0 a 1${n ? `, medida em ${pontos[n - 1].length} pontos` : ""}.`));
        };
        ver(0, "Com a fórmula na mão, você pode medir onde quiser.", 0);
        ver(1, "Duas medidas, nas pontas: erra já na primeira casa.", 1);
        ver(2, "Duas medidas, em lugares escolhidos: o erro só aparece na quarta casa.", 2);
        ver(3, "Com três, só na sexta.", 3);
      },
    },
    sobra: {
      titulo: "Sobrou um pedaço",
      codigo: ["6 medidas, 5 pedaços", "Simpson pede número par", "Simpson nos 4 primeiros", "trapézio no último", "some"],
      rodar(foto) {
        const a = usa(V.slice(0, 5), 1, "simpson"), b = usa(V.slice(4), 1, "trapezio");
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0, ate: 5, baixo: 0, alto: 27, h: 110 });
          V.slice(1).forEach((v, i) => g.reta(i, V[i], i + 1, v, (n === 1 && i < 4) || (n === 2 && i === 4) ? "usada" : ""));
          foto(linha, texto, [{ nome: "Metros por segundo", itens: V.map((v, i) => item(`${i} s`, br(v), (n === 1 && i < 5) || (n === 2 && i > 3) ? "atual" : "")) }, { nome: "As partes", itens: [item("Simpson, até 4 s", n > 0 ? br(a, 1) : "?", n === 1 ? "atual" : ""), item("trapézio, de 4 a 5 s", n > 1 ? br(b, 1) : "?", n === 2 ? "atual" : "")] }], [conta("Total", n > 2 ? `${br(a + b, 1)} m` : "…")], g.pronto("Seis medidas de velocidade, com cinco pedaços entre elas."));
        };
        ver(0, "O carro andou mais um segundo. Agora são cinco pedaços.", 0);
        ver(1, "Cinco é ímpar: Simpson não fecha.", 0);
        ver(2, "Use Simpson nos quatro primeiros.", 1);
        ver(3, "E um trapézio no que sobrou: 25 metros.", 2);
        ver(4, "Junte: perto de 95 metros.", 3);
      },
    },
  });
})();
