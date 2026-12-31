// A escada das provas, Rolle, o valor médio e a condição que falta. Sem tela.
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
  const curvaDe = (g, f, a, b) => g.curva(f, "", a, b, 30);
  return motor({
    escada: {
      titulo: "Quem segura quem",
      codigo: ["o que se quer?", "que resultado ela usa?", "desça mais um degrau"],
      rodar(foto) {
        const E = [["derivada 0, constante", "o que se quer"], ["valor médio", "liga ponto e trecho"], ["Rolle", "mesma altura"], ["topo tem derivada 0", "os dois lados"], ["há um maior valor", "Weierstrass"]];
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Cada um se apoia no seguinte", itens: E.slice(0, n).map(([nome, d], i) => item(nome, d, i === n - 1 ? (n === 5 ? "marcado" : "atual") : "")) }], []);
        ver(0, "Derivada zero num intervalo inteiro, função constante. Como provar?", 1);
        ver(1, "Pelo valor médio: a inclinação entre dois pontos é uma derivada, logo 0.", 2);
        ver(2, "O valor médio sai de Rolle: tire a reta que liga as pontas.", 3);
        ver(2, "Rolle usa que, num topo por dentro, a derivada é zero.", 4);
        ver(2, "E que há um maior valor. Este degrau o capítulo usa sem provar.", 5);
      },
    },
    rolle: {
      titulo: "Saiu e voltou",
      codigo: ["f(a) = f(b)?", "contínua, com derivada?", "derivada 0 em algum lugar"],
      rodar(foto) {
        const f = (x) => x * x - 4 * x, xs = [0, 1, 2, 3, 4];
        const ver = (linha, texto, n, fim) => {
          const g = grafico({ de: -0.5, ate: 4.5, baixo: -5, alto: 2 });
          curvaDe(g, f, -0.4, 4.4);
          if (fim) g.reta(0.8, -4, 3.2, -4, "usada");
          g.ponto(0, 0, "0").ponto(4, 0, "4");
          foto(linha, texto, [{ nome: "Derivada: 2x − 4", itens: xs.map((x) => item(x, n ? br(2 * x - 4) : "?", fim && x === 2 ? "pronto" : "")) }], [conta("Ponto de Rolle", fim ? 2 : "…")], g.pronto(`Curva que sai do zero, desce e volta ao zero em 4${fim ? ", com a reta deitada no fundo, em 2" : ""}.`));
        };
        ver(0, "x² − 4x vale 0 em 0 e em 4. No meio, a derivada precisa ser zero?", 0);
        ver(1, "Ela desce e depois sobe: a derivada vai de −4 a 4.", 1);
        ver(2, "Para voltar à mesma altura, teve de virar. Virou em 2.", 1, true);
      },
    },
    medio: {
      titulo: "A inclinação média",
      codigo: ["ligue as duas pontas", "inclinação: 27 ÷ 3 = 9", "onde a derivada é 9?"],
      rodar(foto) {
        const f = (x) => x ** 3, c = Math.sqrt(3), xs = [1, 1.5, c, 2];
        const ver = (linha, texto, corda, n, fim) => {
          const g = grafico({ de: 0, ate: 3.1, baixo: -4, alto: 28 });
          curvaDe(g, f, 0, 3.03);
          if (corda) g.reta(0, 0, 3, 27, fim ? "talvez" : "usada");
          if (fim) g.reta(0.8, f(c) + 9 * (0.8 - c), 3.05, f(c) + 9 * (3.05 - c), "usada");
          foto(linha, texto, [{ nome: "Derivada: 3x²", itens: xs.map((x) => item(br(x), n ? br(3 * x * x) : "?", fim && x === c ? "pronto" : "")) }], [conta("Inclinação média", corda ? 9 : "…")], g.pronto(`Curva de x ao cubo, de 0 a 3${corda ? ", com a reta que liga as pontas" : ""}${fim ? " e uma paralela que encosta na curva" : ""}.`));
        };
        ver(undefined, "De 0 a 3, x³ sobe 27. Em que ponto ela sobe no ritmo médio?", false, 0);
        ver(1, "A reta das pontas tem inclinação 9.", true, 0);
        ver(2, "A derivada começa abaixo de 9 e passa dele.", true, 1);
        ver(2, "Em raiz(3), perto de 1,73, é exatamente 9. As retas são paralelas.", true, 1, true);
      },
    },
    condicao: {
      titulo: "Tire uma condição",
      codigo: ["mesma altura nas pontas?", "contínua?", "tem derivada dentro?"],
      rodar(foto) {
        const C = ["mesma altura", "contínua", "com derivada"];
        const ver = (linha, texto, n, valor = "…") => {
          const g = grafico({ de: -1.4, ate: 1.4, baixo: -0.3, alto: 1.4, h: 150 });
          g.reta(-1, 1, 0, 0);
          g.reta(0, 0, 1, 1);
          g.ponto(-1, 1, "−1").ponto(1, 1, "1");
          foto(linha, texto, [{ nome: "O módulo de x, de −1 a 1", itens: C.map((c, i) => item(c, i < n ? (i === 2 ? "falta em 0" : "sim") : "?", i < n ? (i === 2 ? "marcado" : "pronto") : "")) }], [conta("Derivada zero em", valor)], g.pronto("Módulo de x: desce de 1 até 0 e volta a 1, com um bico no meio."));
        };
        ver(undefined, "O módulo de x sai de 1 e volta a 1. Rolle promete uma derivada zero?", 0);
        ver(1, "A altura é a mesma, e a curva é contínua.", 2);
        ver(2, "Mas há um bico em 0. A derivada é −1 antes e 1 depois.", 3);
        ver(2, "Falta uma condição, e a promessa cai. O zero não está em lugar nenhum.", 3, "nenhum ponto");
      },
    },
  });
})();
