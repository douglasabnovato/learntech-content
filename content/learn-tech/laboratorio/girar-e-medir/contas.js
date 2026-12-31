// A esfera em discos, a arruela, o tubo desenrolado e a estrada esticada. Sem tela.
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
    esfera: {
      titulo: "A esfera em rodelas",
      codigo: ["corte a esfera de raio 3", "disco: π · (9 − x²)", "some todos", "afine as rodelas"],
      rodar(foto) {
        const ns = [2, 6, 60];
        const soma = (n) => Array.from({ length: n }, (_, i) => (9 - (-3 + ((i + 0.5) * 6) / n) ** 2) * (6 / n)).reduce((a, b) => a + b, 0);
        const ver = (linha, texto, k, valor = "…") => {
          const g = grafico({ de: -6, ate: 6, baixo: -3.2, alto: 3.2, h: 177 }), n = k ? ns[k - 1] : 0;
          g.oval(0, 0, 3);
          if (n && n <= 6) for (let i = 0; i < n; i++) { const a = -3 + (i * 6) / n, b = a + 6 / n, r = Math.sqrt(9 - ((a + b) / 2) ** 2); g.reta(a, -r, a, r, "usada"); g.reta(b, -r, b, r, "usada"); g.reta(a, r, b, r, "usada"); g.reta(a, -r, b, -r, "usada"); }
          foto(linha, texto, [{ nome: "Soma dos discos", itens: ns.map((m, i) => item(`${m} discos`, i < k ? `${br(soma(m), 3)}π` : "?", i === k - 1 ? "atual" : "")) }], [conta("Volume", valor)], g.pronto(`Esfera de raio 3, vista de lado${n ? (n <= 6 ? `, cortada em ${n} discos` : ", com discos finos demais para desenhar") : ""}.`));
        };
        ver(0, "Quanto cabe numa esfera de raio 3? Corte-a em rodelas.", 0);
        ver(1, "Com 2 discos grossos, 40,5π. Sobra para fora.", 1);
        ver(2, "Com 6, 36,5π.", 2);
        ver(3, "Com 60, 36,005π. Vai para 36π, a fórmula da escola.", 3, "36π");
      },
    },
    arruela: {
      titulo: "A rodela com furo",
      codigo: ["fora: raio 1,5", "dentro: raio 1", "R² − r²", "e não (R − r)²"],
      rodar(foto) {
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -3.3, ate: 3.3, baixo: -1.65, alto: 1.65, h: 168 });
          g.oval(0, 0, 1.5, 1.5, "usada").oval(0, 0, 1, 1, n > 0 ? "usada" : "talvez", 24);
          foto(linha, texto, [{ nome: "Área da rodela", itens: [item("disco cheio", "2,25π"), item("furo", n > 0 ? "π" : "?"), item("o que sobra", n > 0 ? "1,25π" : "?", n > 0 ? "pronto" : ""), item("(R − r)²", n > 1 ? "0,25π" : "?", n > 1 ? "marcado" : "")] }], [], g.pronto("Dois círculos com o mesmo centro: o de fora com raio 1,5, e o furo com raio 1."));
        };
        ver(0, "Entre 1 + x/2 e x, girando, a fatia em 1 é um disco com um furo no meio.", 0);
        ver(2, "Disco de fora, 2,25π. Furo, π. Sobram 1,25π.", 1);
        ver(3, "Subtrair os raios antes dá 0,25π, um quinto do certo.", 2);
        ver(2, "Primeiro os quadrados. Depois a subtração.", 2);
      },
    },
    casca: {
      titulo: "O tubo desenrolado",
      codigo: ["fatia em pé, na posição x", "gira e vira um tubo", "desenrole: 2πx de largura", "altura: x − x³"],
      rodar(foto) {
        const xs = [0.25, 0.5, 0.75], ns = [4, 100], A = (x) => 2 * Math.PI * x * (x - x ** 3);
        const soma = (n) => Array.from({ length: n }, (_, i) => A((i + 0.5) / n) / n).reduce((a, b) => a + b, 0);
        const ver = (linha, texto, n, k, valor = "…") => {
          const g = grafico({ de: 0, ate: 1, baixo: 0, alto: 0.4, h: 110 });
          g.curva((x) => x - x ** 3);
          if (n) g.reta(xs[n - 1], 0, xs[n - 1], xs[n - 1] - xs[n - 1] ** 3, "usada");
          foto(linha, texto, [{ nome: "Área do tubo aberto", itens: xs.map((x, i) => item(`x = ${br(x)}`, i < n ? br(A(x), 3) : "?", i === n - 1 && !k ? "atual" : "")) }, { nome: "Soma dos tubos", itens: ns.map((m, i) => item(`${m} tubos`, i < k ? br(soma(m), 4) : "?", i === k - 1 ? "atual" : "")) }], [conta("Volume", valor)], g.pronto("Curva de x − x³, de 0 a 1, com uma fatia em pé."));
        };
        ver(0, "Esta região gira em volta do eixo y. Pegue uma fatia em pé.", 0, 0);
        ver(2, "Em 0,25, ela vira um tubo. Aberto, é um retângulo de área 0,368.", 1, 0);
        ver(3, "Mais longe do eixo, o tubo é mais largo. Em 0,5 e em 0,75, a área cresce.", 3, 0);
        ver(undefined, "Some os tubos: com 4, 0,8698. Com 100, 0,8378.", 3, 2);
        ver(undefined, "O valor exato é 4π/15. Nenhuma função foi virada do avesso.", 3, 2, "4π/15");
      },
    },
    estrada: {
      titulo: "Esticar a estrada",
      codigo: ["corte a curva em trechos", "cada um é quase uma reta", "Pitágoras em cada um", "some"],
      rodar(foto) {
        const f = (x) => (2 / 3) * x ** 1.5, ns = [1, 3, 30];
        const soma = (n) => Array.from({ length: n }, (_, i) => Math.hypot(3 / n, f((3 * (i + 1)) / n) - f((3 * i) / n))).reduce((a, b) => a + b, 0);
        const ver = (linha, texto, k, valor = "…") => {
          const g = grafico({ de: 0, ate: 3, baixo: 0, alto: 3.6, h: 160 });
          g.curva(f);
          if (k) g.curva(f, "usada", 0, 3, ns[k - 1]);
          foto(linha, texto, [{ nome: "Soma dos trechos retos", itens: ns.map((m, i) => item(m === 1 ? "1 trecho" : `${m} trechos`, i < k ? br(soma(m), 3) : "?", i === k - 1 ? "atual" : "")) }], [conta("Comprimento", valor)], g.pronto(`Estrada curva que sobe, de 0 a 3${k ? `, medida com ${ns[k - 1]} trecho${k > 1 ? "s" : ""} em linha reta` : ""}.`));
        };
        ver(0, "No chão, são 3. E na estrada, que sobe em curva?", 0);
        ver(1, "Uma reta só, da ponta à ponta: 4,583. Corta caminho.", 1);
        ver(2, "Três trechos: 4,647. A soma cresce, porque segue melhor a curva.", 2);
        ver(3, "Trinta trechos: 4,666. Vai para 14/3.", 3, "14/3");
      },
    },
  });
})();
