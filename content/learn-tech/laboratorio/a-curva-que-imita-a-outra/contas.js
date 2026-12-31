// O seno imitado, o número e somado, a imitação que piora e o ângulo grande. Sem tela.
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
  const fatorial = (n) => (n ? n * fatorial(n - 1) : 1);
  return motor({
    seno: {
      titulo: "Imitar o seno",
      codigo: ["grau 1: x", "grau 3: − x³/6", "grau 5: + x⁵/120", "compare em 0,5 e em 2"],
      rodar(foto) {
        const P = [(x) => x, (x) => x - x ** 3 / 6, (x) => x - x ** 3 / 6 + x ** 5 / 120];
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -3.2, ate: 3.2, baixo: -2, alto: 2 });
          g.curva(Math.sin, "", -3.2, 3.2, 40);
          if (n) g.curva(P[n - 1], "usada", -3.2, 3.2, 64);
          foto(linha, texto, [0.5, 2].map((x) => ({ nome: `Em ${br(x)}, o seno é ${br(Math.sin(x), 4)}`, itens: P.map((p, i) => item(`grau ${2 * i + 1}`, i < n ? br(p(x), 4) : "?", i === n - 1 ? "atual" : "")) })), [], g.pronto(`Onda do seno${n ? `, com a imitação de grau ${2 * n - 1} por cima: ela acompanha a onda perto do zero e depois se separa` : ""}.`));
        };
        ver(undefined, "Só com somas e multiplicações, como imitar o seno?", 0);
        ver(0, "A reta x serve bem perto do zero. Em 2, já está longe.", 1);
        ver(1, "Com o termo de grau 3, a curva se dobra junto.", 2);
        ver(2, "Com o de grau 5, em 0,5 não se vê diferença. Em 2, ainda sobra um pouco.", 3);
      },
    },
    euler: {
      titulo: "Somar o número e",
      codigo: ["comece com 1", "some 1/n!", "quanto falta?"],
      rodar(foto) {
        let s = 1;
        const feitos = [];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Soma até cada grau", itens: [1, 2, 3, 4, 5].map((n, i) => item(`grau ${n}`, feitos[i] ?? "?", i === feitos.length - 1 ? "atual" : "")) }], [conta("Falta", feitos.length ? br(Math.E - s, 4) : "…")]);
        const T = ["Grau 1: 1 + 1 = 2.", "Some 1/2: 2,5.", "Some 1/6. Já falta pouco mais de 5 centésimos.", "Some 1/24. Falta menos de 1 centésimo.", "Some 1/120. No grau 5, o erro está na terceira casa."];
        ver(0, "Na exponencial, todas as derivadas em 0 valem 1. Quanto dá em x = 1?");
        T.forEach((t, i) => {
          s += 1 / fatorial(i + 1);
          feitos.push(br(s, 4));
          ver(1, t);
        });
      },
    },
    piora: {
      titulo: "Mais termos, e piora",
      codigo: ["ln(1 + x): x − x²/2 + …", "em 0,5", "em 2"],
      rodar(foto) {
        const soma = (x, n) => Array.from({ length: n }, (_, k) => ((-1) ** k * x ** (k + 1)) / (k + 1)).reduce((a, b) => a + b, 0);
        const ns = [1, 2, 3, 4, 8];
        const ver = (linha, texto, a, b) => foto(linha, texto, [[0.5, a], [2, b]].map(([x, on]) => ({ nome: `Em ${br(x)}, o certo é ${br(Math.log(1 + x), 3)}`, itens: ns.map((n) => item(`grau ${n}`, on ? br(soma(x, n), 3) : "?", on && n === 8 ? (x === 2 ? "marcado" : "pronto") : "")) })), []);
        ver(0, "Mais termos sempre imitam melhor? Teste ln(1 + x) em dois lugares.", 0, 0);
        ver(1, "Em 0,5, cada termo aproxima. No grau 8, falta quase nada.", 1, 0);
        ver(2, "Em 2, cada termo afasta. No grau 8, o resultado é absurdo.", 1, 1);
        ver(undefined, "Esta imitação só serve entre −1 e 1. Fora dali, somar mais só piora.", 1, 1);
      },
    },
    voltas: {
      titulo: "O seno de 100",
      codigo: ["tire voltas de 2π", "passe para perto do 0", "só então imite"],
      rodar(foto) {
        const resto = 100 - 30 * Math.PI, perto = 100 - 32 * Math.PI;
        const p = (x) => x - x ** 3 / 6 + x ** 5 / 120;
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "O mesmo ângulo", itens: [["100", "como veio"], [br(resto, 3), "sem 15 voltas"], [br(perto, 3), "sem 16 voltas"]].map(([a, d], i) => item(i < n ? a : "?", d, i === n - 1 ? "atual" : "")) }], [conta("Pelo polinômio", n > 3 ? br(p(perto), 4) : n === 1 ? br(p(100), 0) : "…"), conta("O seno de 100", br(Math.sin(100), 4))]);
        ver(undefined, "O polinômio só é bom perto de 0. Com 100, ele dá mais de 83 milhões.", 1);
        ver(0, "O seno repete a cada volta. Sem 15 voltas, sobram 5,752.", 2);
        ver(1, "Com mais uma volta tirada, −0,531: bem perto do zero.", 3);
        ver(2, "Agora o grau 5 basta para acertar quatro casas.", 4);
      },
    },
  });
})();
