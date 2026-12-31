// A barra, o número antes da hora, a elipse e a distância de parada. Sem tela.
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
    barra: {
      titulo: "A barra que cresce",
      codigo: ["d² = 40² + y²", "2d · d' = 2y · y'", "d' = y · y' ÷ d"],
      rodar(foto) {
        const ys = [0, 30, 96, 198];
        const ver = (linha, texto, n) => {
          const y = ys[Math.max(n - 1, 0)], e = 0.7, larg = 40 * e, x1 = 160 - larg / 2, x2 = 160 + larg / 2, cima = 158 - y * e;
          const nos = [];
          /* A mesma escala nos dois eixos: a barra e o ângulo da diagonal são os da conta. */
          const traco = (a, b, c, d, peso = "", estado = "") => ({ x1: a, y1: b, x2: c, y2: d, estado, peso });
          const ligacoes = [traco(x1, 158, x2, 158), traco(x2, 158, x2, cima), traco(x1, 158, x1, cima), traco(x1, cima, x2, cima), traco(x1, 158, x2, cima, "", "usada")];
          /* As letras do método: um traço sem comprimento só escreve a letra. */
          const letra = (x, h, t) => ligacoes.push(traco(x, h, x, h, t));
          letra(160, 172, "40");
          if (y) letra(x2 + 12, (158 + cima) / 2, "y");
          if (y) letra(160, (158 + cima) / 2, "d");
          foto(linha, texto, [{ nome: "Altura, e a que taxa cresce a diagonal", itens: ys.map((a, i) => item(`${a} px`, i < n ? `${br((3 * a) / Math.hypot(40, a))} px/s` : "?", i === n - 1 ? "atual" : "")) }], [conta("Diagonal", n ? `${br(Math.hypot(40, y))} px` : "…")], { alto: 184, nos, ligacoes, descricao: `Barra de 40 pixels de largura e ${y} de altura, na mesma escala, com a diagonal d traçada.` });
        };
        ver(undefined, "A barra cresce 3 pixels por segundo. E a diagonal dela?", 0);
        ver(2, "No começo, a diagonal está deitada sobre a base. Ela não cresce: 0.", 1);
        ver(2, "Com 30 de altura, 30 × 3 ÷ 50 = 1,8.", 2);
        ver(2, "Com 96, já são 2,77.", 3);
        ver(2, "Com 198, 2,94. Chega cada vez mais perto de 3, sem passar.", 4);
      },
    },
    cedo: {
      titulo: "O número antes da hora",
      codigo: ["derive com letras", "ponha os números"],
      rodar(foto) {
        const ver = (linha, texto, a, b) => foto(linha, texto, [{ nome: "Caminho A: primeiro os números", itens: [item("40² + 30²", a > 0 ? "2.500" : "?"), item("derivada", a > 1 ? "0" : "?", a > 1 ? "marcado" : "")] }, { nome: "Caminho B: primeiro a derivada", itens: [item("y · y' ÷ d", b > 0 ? "com letras" : "?"), item("30 · 3 ÷ 50", b > 1 ? "1,8" : "?", b > 1 ? "pronto" : "")] }], []);
        ver(undefined, "A mesma barra, com 30 de altura. Dois jeitos de fazer a conta.", 0, 0);
        ver(1, "O caminho A põe o 30 logo no começo. A soma vira 2.500.", 1, 0);
        ver(0, "Um número não muda, e a derivada dá 0. É uma barra parada.", 2, 0);
        ver(0, "O caminho B deriva com as letras, que podem mudar.", 2, 1);
        ver(1, "Só no fim entram os números: 1,8 pixel por segundo.", 2, 2);
      },
    },
    circulo: {
      titulo: "Tangente sem isolar y",
      codigo: ["x² + 4y² = 100", "2x + 8y · y' = 0", "y' = −x ÷ (4y)"],
      rodar(foto) {
        const ver = (linha, texto, p, valor = "…") => {
          const ligacoes = [], nos = [];
          const X = (x) => 160 + 12 * x, Y = (y) => 100 - 12 * y;
          for (let i = 0; i < 36; i++) { const a = (i * Math.PI) / 18, b = ((i + 1) * Math.PI) / 18; ligacoes.push({ x1: X(10 * Math.cos(a)), y1: Y(5 * Math.sin(a)), x2: X(10 * Math.cos(b)), y2: Y(5 * Math.sin(b)), estado: "", peso: "" }); }
          if (p) { const [x, y] = p, k = -x / (4 * y), s = 4 / Math.hypot(1, k); ligacoes.push({ x1: X(x - s), y1: Y(y - s * k), x2: X(x + s), y2: Y(y + s * k), estado: "usada", peso: "" }); }
          foto(linha, texto, [{ nome: "O ponto", itens: [[6, 4], [8, -3]].map(([x, y]) => item(`(${x}, ${br(y)})`, "", p && p[0] === x ? "atual" : "")) }], [conta("Inclinação", valor)], { alto: 200, nos, ligacoes, descricao: `Elipse de 20 por 10${p ? `, com a reta que encosta nela no ponto ${p[0]} e ${br(p[1])}` : ""}.` });
        };
        ver(0, "A elipse não é uma função: quase todo x tem dois y. E a tangente?", null);
        ver(1, "Derive os dois lados. Como y depende de x, ele traz a sua derivada junto.", null);
        ver(2, "No ponto (6, 4), a inclinação é −3/8: a reta desce.", [6, 4], "−3/8");
        ver(2, "No ponto (8, −3), 2/3: a reta sobe. Não foi preciso isolar y.", [8, -3], "2/3");
      },
    },
    freada: {
      titulo: "A distância que cresce",
      codigo: ["distância = v²/200", "distância' = 2v · v' ÷ 200", "confira com pouco tempo"],
      rodar(foto) {
        const ts = [1, 0.1, 0.01], taxa = (t) => ((80 + 5 * t) ** 2 / 200 - 32) / t;
        const ver = (linha, texto, n, valor = "…") => foto(linha, texto, [{ nome: "Distância a mais ÷ tempo", itens: ts.map((t, i) => item(`${br(t)} s`, i < n ? br(taxa(t), 4) : "?", i === n - 1 ? "atual" : "")) }], [conta("Pela regra", valor)]);
        ver(0, "A 80 km/h, ganhando 5 por segundo. A que taxa cresce a distância de parada?", 0);
        ver(1, "Pela regra: 2 × 80 × 5 ÷ 200 = 4.", 0, "4");
        ver(2, "Em um segundo inteiro, dá 4,125: a velocidade mudou no meio do caminho.", 1, "4");
        ver(2, "Com menos tempo, a medida vai para 4. A regra fala deste instante.", 3, "4");
      },
    },
  });
})();
