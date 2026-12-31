// A parábola por três pontos, a tabela de diferenças, o grau que enlouquece e os pontos nas pontas. Sem tela.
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
  const lagrange = (P, x) => P.reduce((s, [a, y], i) => s + P.reduce((q, [b], j) => (j === i ? q : (q * (x - b)) / (a - b)), y), 0);
  const P = [[0, 1], [1, 3], [2, 2]];
  const R = (x) => 1 / (1 + 25 * x * x);
  const iguais = (n) => Array.from({ length: n + 1 }, (_, i) => -1 + (2 * i) / n).map((x) => [x, R(x)]);
  const juntos = (n) => Array.from({ length: n + 1 }, (_, i) => Math.cos(((2 * i + 1) * Math.PI) / (2 * n + 2))).map((x) => [x, R(x)]);
  const pior = (nos) => {
    let m = 0;
    for (let x = -1; x <= 1; x += 1e-3) m = Math.max(m, Math.abs(lagrange(nos, x) - R(x)));
    return m;
  };
  const curvas = (foto, monta, falas, nome, extra) => {
    const graus = [5, 10, 20], erros = graus.map((g) => pior(monta(g)));
    falas.forEach(([linha, texto, n]) => {
      const g = grafico({ de: -1, ate: 1, baixo: -0.5, alto: 2.1, h: 140 });
      g.curva(R, "talvez");
      if (n) g.curva((x) => lagrange(monta(graus[Math.min(n, 3) - 1]), x), "usada", -1, 1, 100);
      foto(linha, texto, [{ nome, itens: graus.map((q, i) => item(`grau ${q}`, i < n ? br(erros[i]) : "?", i === n - 1 ? "atual" : "")) }], [conta("Maior altura da curva certa", "1"), ...extra(n)], g.pronto(`A função certa, tracejada, é um morro no meio${n ? `, e o polinômio de grau ${graus[Math.min(n, 3) - 1]} passa por ${graus[Math.min(n, 3) - 1] + 1} pontos dela` : ""}.`));
    });
  };
  return motor({
    tres: {
      titulo: "Um pedaço para cada ponto",
      codigo: ["vale 1 no seu ponto", "vale 0 nos outros", "multiplique pelo y", "some os três"],
      rodar(foto) {
        const pesos = P.map(([x], k) => lagrange(P.map(([a], i) => [a, +(i === k)]), 1.5)), partes = pesos.map((w, i) => w * P[i][1]);
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -0.3, ate: 2.5, baixo: -0.3, alto: 3.9, h: 130 });
          if (n > 3) g.curva((x) => lagrange(P, x), "usada");
          P.forEach(([x, y], i) => g.ponto(x, y, `(${x}, ${y})`, i === n - 1 ? "atual" : ""));
          foto(linha, texto, [{ nome: "Peso × y, em 1,5", itens: P.map(([, y], i) => item(`${br(pesos[i], 3)} × ${y}`, i < n ? br(partes[i], 3) : "?", i === n - 1 ? "atual" : "")) }], [conta("p(1,5)", n > 3 ? br(partes.reduce((a, b) => a + b, 0), 3) : "…")], g.pronto(`Os pontos (0, 1), (1, 3) e (2, 2)${n > 3 ? ", e a parábola que passa pelos três" : ""}.`));
        };
        ver(undefined, "Três pontos. Que valor teria a curva em 1,5?", 0);
        ver(2, "O pedaço do primeiro ponto pesa pouco, e com sinal de menos.", 1);
        ver(2, "O do segundo pesa mais: 1,5 está perto dele.", 2);
        ver(2, "O do terceiro também conta.", 3);
        ver(3, "A soma é 2,875. É a única parábola que passa pelos três.", 4);
      },
    },
    tabela: {
      titulo: "Uma tabela que cresce",
      codigo: ["diferença ÷ distância", "a 1ª de cada coluna fica", "ponto novo: mais uma", "nada se refaz"],
      rodar(foto) {
        const Q = [...P, [3, 4]], col = [Q.map((p) => p[1])];
        for (let k = 1; k < 4; k++) col.push(col[k - 1].slice(1).map((v, i) => (v - col[k - 1][i]) / (Q[i + k][0] - Q[i][0])));
        const ver = (linha, texto, n, pontos, p = "…") => foto(linha, texto, col.slice(0, pontos).map((c, k) => ({ nome: k ? `${k}ª diferença` : "y", itens: c.slice(0, pontos - k).map((v, i) => item(`${i + 1}${k ? "ª" : "º"}`, k <= n ? br(v) : "?", k <= n && i === 0 ? "pronto" : pontos === 4 && i === pontos - k - 1 && k <= n ? "atual" : "")) })), [conta("p(x)", p)]);
        const p3 = "1 + 2x − 1,5·x(x − 1)";
        ver(undefined, "Os mesmos três pontos, com x em 0, 1 e 2.", 0, 3);
        ver(0, "De 1 para 3, sobe 2. De 3 para 2, desce 1.", 1, 3);
        ver(0, "De 2 para −1 são −3. A distância agora é 2: dá −1,5.", 2, 3);
        ver(1, "O primeiro de cada coluna monta o polinômio.", 2, 3, p3);
        ver(3, "Chegou o ponto (3, 4). Só entra uma casa em cada coluna.", 3, 4, `${p3} + x(x − 1)(x − 2)`);
      },
    },
    runge: {
      titulo: "O grau que enlouquece",
      codigo: ["1 ÷ (1 + 25x²)", "pontos igualmente espaçados", "aumente o grau", "olhe as pontas"],
      rodar(foto) {
        curvas(foto, iguais, [[0, "Um morro simples. Passe um polinômio por pontos dele.", 0], [1, "Com 6 pontos, ainda erra bastante.", 1], [2, "Com 11, acerta no meio e balança nas pontas.", 2], [3, "Com 21, o erro passa de 59. E passa por todos os pontos!", 3]], "Maior erro", () => []);
      },
    },
    pontas: {
      titulo: "Mais pontos nas pontas",
      codigo: ["1 ÷ (1 + 25x²)", "pontos juntos nas pontas", "aumente o grau", "agora melhora"],
      rodar(foto) {
        curvas(foto, juntos, [[1, "A mesma função. Agora os pontos se apertam perto de −1 e de 1.", 0], [1, "Com 6 pontos, ainda não é bom.", 1], [2, "Com 11, já não balança.", 2], [3, "Com 21, a curva quase some embaixo da certa.", 3], [3, "Mesmo grau, mesma quantidade de pontos. Mudou só o lugar deles.", 3]], "Maior erro", (n) => [conta("Espaçados, grau 20", n > 2 ? br(pior(iguais(20))) : "…")]);
      },
    },
  });
})();
