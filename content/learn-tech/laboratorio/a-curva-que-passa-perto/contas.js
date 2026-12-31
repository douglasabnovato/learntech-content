// A melhor constante, a reta contra a parábola, o truque do logaritmo e o ponto digitado errado. Sem tela.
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
  const reta = (P) => {
    const n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n;
    const b = P.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / P.reduce((s, [x]) => s + (x - mx) ** 2, 0);
    return [my - b * mx, b];
  };
  const erro = (P, f) => P.reduce((s, [x, y]) => s + (y - f(x)) ** 2, 0);
  /* Uma cruz pequena em cada ponto: não esconde a curva. */
  const cruzes = (g, P, dx, dy, estado = "") => P.forEach(([x, y]) => {
    g.reta(x - dx, y, x + dx, y, estado);
    g.reta(x, y - dy, x, y + dy, estado);
  });
  return motor({
    constante: {
      titulo: "Um número para todos",
      codigo: ["as medidas: 3, 5 e 10", "chute um número só", "some os quadrados dos erros", "a média ganha"],
      rodar(foto) {
        const M = [3, 5, 10], cs = [5, 7, 6], s = (c) => M.reduce((q, m) => q + (m - c) ** 2, 0);
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Chute, e soma dos quadrados", itens: cs.map((c, i) => item(String(c), i < n ? br(s(c)) : "?", i === n - 1 ? (n === 3 ? "pronto" : "atual") : "")) }, { nome: "Os erros", itens: M.map((m) => item(`medida ${m}`, n ? br(m - cs[n - 1]) : "?")) }], [conta("Média", n > 2 ? br(18 / 3) : "…")]);
        ver(0, "Três medidas da mesma coisa. Que número único fica mais perto?", 0);
        ver(2, "Com 5, a do meio não erra. Mas o 10 fica longe, e o quadrado pesa.", 1);
        ver(2, "Com 7, deu a mesma soma. O melhor deve estar no meio.", 2);
        ver(3, "Com 6, é o menor de todos. É a média.", 3);
      },
    },
    grau: {
      titulo: "Reta ou parábola?",
      codigo: ["cinco pontos", "a melhor reta", "a melhor parábola", "grau 4: erro zero"],
      rodar(foto) {
        const P = [[0, 1], [1, 2], [2, 2], [3, 5], [4, 8]], [a, b] = reta(P), r = (x) => a + b * x, q = (x) => 1.2 - 0.3 * x + 0.5 * x * x;
        const quatro = (x) => P.reduce((s, [u, y], i) => s + P.reduce((w, [v], j) => (j === i ? w : (w * (x - v)) / (u - v)), y), 0);
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -0.3, ate: 4.4, baixo: -0.5, alto: 9, h: 140 });
          if (n) g.curva([r, q, quatro][n - 1], "usada");
          cruzes(g, P, 0.09, 0.45);
          foto(linha, texto, [{ nome: "Soma dos quadrados dos erros", itens: [r, q, quatro].map((f, i) => item(["reta", "parábola", "grau 4"][i], i < n ? br(erro(P, f)) : "?", i === n - 1 ? (n === 3 ? "marcado" : "atual") : "")) }], [conta("A curva", ["…", `${br(a)} + ${br(b)}x`, "1,2 − 0,3x + 0,5x²", "passa por todos"][n])], g.pronto(`Cinco pontos que sobem cada vez mais${n ? `, e ${["a melhor reta", "a melhor parábola", "a curva de grau 4, que passa pelos cinco"][n - 1]}` : ""}.`));
        };
        ver(0, "Cinco medidas, com um pouco de barulho. Qual é a tendência?", 0);
        ver(1, "A reta erra 4,3 ao todo. Ela não vê que a subida acelera.", 1);
        ver(2, "A parábola erra 0,8. Caiu bastante por uma letra a mais.", 2);
        ver(3, "Com grau 4, o erro zera. Mas a curva passou a desenhar o barulho.", 3);
      },
    },
    logaritmo: {
      titulo: "Endireite com o logaritmo",
      codigo: ["y = a · exp(bx)", "tome ln(y): vira uma reta", "ache a melhor reta", "desfaça: a = exp(…)"],
      rodar(foto) {
        const P = [[0, 2.1], [1, 2.9], [2, 4.6], [3, 6.7]], G = P.map(([x, y]) => [x, Math.log(y)]), [a, b] = reta(G);
        const ver = (linha, texto, n) => {
          const log = n === 1 || n === 2, g = log ? grafico({ de: -0.2, ate: 3.2, baixo: 0, alto: 2.2, h: 120 }) : grafico({ de: -0.2, ate: 3.2, baixo: 0, alto: 8, h: 120 });
          if (n === 2) g.curva((x) => a + b * x, "usada");
          if (n > 2) g.curva((x) => Math.exp(a + b * x), "usada");
          cruzes(g, log ? G : P, 0.07, log ? 0.12 : 0.42);
          foto(linha, texto, [{ nome: log ? "ln(y)" : "y", itens: P.map(([x, y], i) => item(`x = ${x}`, br(log ? G[i][1] : y, log ? 3 : 1), n === 1 ? "atual" : "")) }], [conta("A reta", n > 1 ? `${br(a, 3)} + ${br(b, 3)}x` : "…"), conta("A curva", n > 2 ? `${br(Math.exp(a))} · exp(${br(b, 3)}x)` : "…"), conta("Por passo", n > 3 ? `+${br(100 * (Math.exp(b) - 1), 0)}%` : "…")], g.pronto(`Quatro pontos que sobem ${log ? "quase em linha reta" : "cada vez mais"}${n > 1 ? ", com a curva ajustada" : ""}.`));
        };
        ver(0, "A subida acelera. A letra b está dentro da exponencial.", 0);
        ver(1, "Com o logaritmo de y, os pontos quase se alinham.", 1);
        ver(2, "Ache a melhor reta, como sempre.", 2);
        ver(3, "Volte com a exponencial. A curva passa perto dos quatro.", 3);
        ver(3, "Cada passo de x aumenta y em 48%.", 4);
      },
    },
    engano: {
      titulo: "Um dedo a mais",
      codigo: ["vendas de cinco dias", "ache a melhor reta", "olhe o desenho", "corrija e refaça"],
      rodar(foto) {
        const monta = (u) => [10, 12, 14, 16, u].map((y, i) => [i + 1, y]);
        const ver = (linha, texto, n) => {
          const P = monta(n > 2 ? 18 : 38), [a, b] = reta(P), g = grafico({ de: 0, ate: 6, baixo: 0, alto: 42, h: 130 });
          if (n) g.curva((x) => a + b * x, "usada");
          cruzes(g, P, 0.12, 2);
          foto(linha, texto, [{ nome: "Vendas", itens: P.map(([x, y]) => item(`dia ${x}`, br(y), x === 5 && n > 1 ? (n > 2 ? "pronto" : "marcado") : "")) }], [conta("Sobe por dia", n ? br(b) : "…"), conta("Previsão do dia 6", n ? br(a + 6 * b) : "…")], g.pronto(`Cinco pontos: quatro em linha, e o último ${n > 2 ? "também" : "muito acima"}${n ? ", com a melhor reta" : ""}.`));
        };
        ver(0, "Quanto a loja deve vender no sexto dia?", 0);
        ver(1, "A reta diz que sobe 6 por dia. Parece ótimo.", 1);
        ver(2, "No desenho, quatro pontos estão alinhados, e um está muito fora.", 2);
        ver(3, "Era 18, com um dedo errado no teclado. Agora sobe 2 por dia.", 3);
      },
    },
  });
})();
