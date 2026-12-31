// O morro na neblina, quatro direções, a sela e o passo grande demais. Sem tela.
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
      oval(x, y, rx, ry = rx, estado = "", n = 32) {
        for (let i = 0; i < n; i++) {
          const [a, b] = [i, i + 1].map((k) => (k * 2 * Math.PI) / n);
          reta(x + rx * Math.cos(a), y + ry * Math.sin(a), x + rx * Math.cos(b), y + ry * Math.sin(b), estado);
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
    neblina: {
      titulo: "Subir na neblina",
      codigo: ["altura = 100 − x² − 2y²", "sinta a seta daqui", "dê um décimo da seta", "sinta de novo"],
      rodar(foto) {
        const p = [[2, 1]];
        while (p.length < 9) { const [x, y] = p.at(-1); p.push([x - 0.2 * x, y - 0.4 * y]); }
        const alt = ([x, y]) => 100 - x * x - 2 * y * y;
        const ver = (linha, texto, n, topo) => {
          const g = grafico({ de: -3.4, ate: 3.4, baixo: -1.8, alto: 1.8, h: 176 });
          if (topo) [1, 3, 6].forEach((c) => g.oval(0, 0, Math.sqrt(c), Math.sqrt(c / 2)));
          for (let i = 0; i < n; i++) g.reta(...p[i], ...p[i + 1], "usada");
          g.ponto(...p[n], "você", "atual");
          foto(linha, texto, [{ nome: "Onde você está", itens: [item("x", br(p[n][0])), item("y", br(p[n][1]))] }], [conta("Altura", br(alt(p[n]))), conta("Passos", n)], g.pronto(topo ? "O morro visto de cima, com curvas de nível ovais e o caminho em curva até perto do centro." : "O chão visto de cima, sem mapa, com o caminho já andado."));
        };
        ver(0, "Neblina. Você está em (2, 1), a 94 de altura, e não vê o topo.", 0);
        ver(1, "A seta daqui é (−4, −4). Ande um décimo dela.", 1);
        ver(3, "A seta mudou: sinta de novo e ande. Já são 98,1.", 2);
        ver(3, "Com quatro passos, 99,3.", 4);
        ver(3, "Com oito passos, 99,89. Os passos encurtam perto do topo.", 8);
        ver(undefined, "O mapa aparece. O caminho fez uma curva: a seta não aponta para o topo.", 8, true);
      },
    },
    direcoes: {
      titulo: "Quatro direções, um lugar",
      codigo: ["seta em (2, 1): (−4, −4)", "direção de tamanho 1", "multiplique e some"],
      rodar(foto) {
        const r = Math.SQRT1_2, ds = [["na seta", [-r, -r]], ["para leste", [1, 0]], ["(3/5, 4/5)", [0.6, 0.8]], ["cruzada", [r, -r]]];
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -1.8, ate: 5.8, baixo: -1, alto: 3, h: 175 });
          ds.slice(0, n).forEach(([, [a, b]], i) => g.reta(2, 1, 2 + 1.6 * a, 1 + 1.6 * b, i === n - 1 ? "usada" : ""));
          g.ponto(2, 1, "você");
          foto(linha, texto, [{ nome: "Quanto sobe, por passo", itens: ds.map(([nome, [a, b]], i) => item(nome, i < n ? br(-4 * a - 4 * b) : "?", i === n - 1 ? "atual" : "")) }], [], g.pronto(`O ponto (2, 1), visto de cima, com ${n || "nenhuma"} ${n > 1 ? "direções" : "direção"} de saída.`));
        };
        ver(0, "No mesmo lugar do morro, cada direção tem a sua inclinação.", 0);
        ver(2, "Na direção da seta, 5,66. É a que mais sobe.", 1);
        ver(2, "Para leste, −4: desce.", 2);
        ver(2, "Para (3/5, 4/5), −5,6. É quase a pior descida.", 3);
        ver(2, "Cruzando a seta em ângulo reto, 0. É andar sobre a curva de nível.", 4);
      },
    },
    sela: {
      titulo: "A sela",
      codigo: ["z = x² − y²", "ande só em x", "ande só em y", "D = xx · yy − xy²"],
      rodar(foto) {
        const ks = [-1, 0, 1];
        const ver = (linha, texto, n, d = "…") => {
          const g = grafico({ de: -1.5, ate: 1.5, baixo: -2.2, alto: 2.2, h: 110 });
          g.curva((x) => x * x, n === 1 ? "usada" : "").curva((x) => -x * x, n === 2 ? "usada" : "");
          foto(linha, texto, [{ nome: "Altura, andando em x", itens: ks.map((k) => item(`x = ${br(k)}`, n > 0 ? br(k * k) : "?")) }, { nome: "Altura, andando em y", itens: ks.map((k) => item(`y = ${br(k)}`, n > 1 ? br(-k * k) : "?")) }], [conta("D", d), conta("É", n > 2 ? "sela" : "…")], g.pronto("Dois cortes pelo centro: um em forma de vale, e o outro em forma de morro."));
        };
        ver(0, "No centro, as duas parciais são zero. O chão é plano ali. É topo ou fundo?", 0);
        ver(1, "Andando em x, sobe para os dois lados. Parece fundo.", 1);
        ver(2, "Andando em y, desce para os dois lados. Parece topo.", 2);
        ver(3, "As segundas derivadas são 2 e −2. D é −4, negativo: é uma sela.", 3, "−4");
      },
    },
    passo: {
      titulo: "O passo grande demais",
      codigo: ["descer x², desde 1", "x = x − passo · 2x", "o x encolhe?"],
      rodar(foto) {
        const vale = (p) => Array.from({ length: 4 }, (_, i) => (1 - 2 * p) ** i);
        const ps = [0.25, 1, 1.25];
        const ver = (linha, texto, n) => foto(linha, texto, ps.map((p, i) => ({ nome: `Passo ${br(p)}`, itens: vale(p).map((x, k) => item(k ? `volta ${k}` : "começo", i < n || !k ? br(x, 3) : "?", i === n - 1 && k === 3 ? (i ? "marcado" : "pronto") : "")) })), []);
        ver(0, "Descer é andar contra a seta. Mas de quanto é cada passo?", 0);
        ver(1, "Com passo 0,25, o x cai pela metade a cada volta. Vai ao fundo, em 0.", 1);
        ver(2, "Com passo 1, ele pula o vale e volta, para sempre.", 2);
        ver(2, "Com passo 1,25, cada pulo cai mais longe. O treino explode.", 3);
      },
    },
  });
})();
