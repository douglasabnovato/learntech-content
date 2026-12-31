// A média do seno ao quadrado, a raiz que vira ângulo, a soma desfeita e a área sem fórmula. Sem tela.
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
    quadrado: {
      titulo: "A média do seno ao quadrado",
      codigo: ["sen² = (1 − cos(2x)) ÷ 2", "a parte 1/2 fica", "a onda se cancela"],
      rodar(foto) {
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0, ate: Math.PI, baixo: 0, alto: 1.1, h: 140 });
          g.curva((x) => Math.sin(x) ** 2);
          if (n > 1) g.reta(0, 0.5, Math.PI, 0.5, "usada");
          foto(linha, texto, [{ nome: "Seno ao quadrado", itens: [0, 45, 90, 135, 180].map((a) => item(`${a}°`, n > 0 ? br(Math.sin((a * Math.PI) / 180) ** 2) : "?")) }], [conta("Média", n > 1 ? "1/2" : "…")], g.pronto(`Seno ao quadrado de 0 a π: sobe de 0 a 1 e volta${n > 1 ? ", com uma linha na altura 1/2" : ""}.`));
        };
        ver(undefined, "O quadrado do seno não está na tabela de primitivas. Qual é a média dele?", 0);
        ver(0, "Ele anda entre 0 e 1. Escrito de outro jeito, é 1/2 mais uma onda.", 1);
        ver(1, "A linha do meio está em 1/2.", 2);
        ver(2, "O que a curva tem acima da linha cabe no que falta embaixo. Média: 1/2.", 2);
      },
    },
    raiz: {
      titulo: "A raiz que vira ângulo",
      codigo: ["raiz(4 − x²), de −2 a 2", "x = 2 · sen(t)", "a raiz vira 2 · cos(t)", "integre 4 · cos²(t)"],
      rodar(foto) {
        const as = [-90, -45, 0, 45, 90], r = (a) => (a * Math.PI) / 180;
        const ver = (linha, texto, n, valor = "…") => {
          const g = grafico({ de: -2.6, ate: 2.6, baixo: 0, alto: 2.2, h: 147 });
          for (let i = 0; i < 24; i++) { const [p, q] = [i, i + 1].map((k) => (k * Math.PI) / 24); g.reta(2 * Math.cos(p), 2 * Math.sin(p), 2 * Math.cos(q), 2 * Math.sin(q)); }
          if (n > 0) for (const a of as) g.reta(0, 0, 2 * Math.sin(r(a)), 2 * Math.cos(r(a)), "usada");
          foto(linha, texto, [{ nome: "O x de cada ângulo", itens: as.map((a) => item(`${br(a)}°`, n > 0 ? br(2 * Math.sin(r(a))) : "?")) }, { nome: "A altura de cada ângulo", itens: as.map((a) => item(`${br(a)}°`, n > 1 ? br(2 * Math.cos(r(a))) : "?")) }], [conta("Área", valor)], g.pronto(`Meio círculo de raio 2${n > 0 ? ", com cinco raios, um para cada ângulo" : ""}.`));
        };
        ver(0, "Esta curva é meio círculo de raio 2. A raiz não obedece a nenhuma regra.", 0);
        ver(1, "Troque x por um ângulo. De −90 a 90 graus, x anda de −2 a 2.", 1);
        ver(2, "A altura vira 2 vezes o cosseno. A raiz sumiu.", 2);
        ver(3, "Sobra um cosseno ao quadrado, de média 1/2. A área é 2π, perto de 6,28.", 2, "2π, ou 6,28");
      },
    },
    fracoes: {
      titulo: "Desfazer a soma",
      codigo: ["(5x + 1)/((x + 1)(x + 2))", "5x + 1 = A(x + 2) + B(x + 1)", "x = −1 mata o B", "x = −2 mata o A", "confira com x = 1"],
      rodar(foto) {
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Os dois números", itens: [item("A", n > 0 ? "−4" : "?", n === 1 ? "atual" : ""), item("B", n > 1 ? "9" : "?", n === 2 ? "atual" : "")] }, { nome: "Com x = 1", itens: [item("a fração", n > 2 ? "1" : "?", n > 2 ? "pronto" : ""), item("A/2 + B/3", n > 2 ? "1" : "?", n > 2 ? "pronto" : "")] }], [conta("Primitiva, x > 0", n > 3 ? "9ln(x + 2) − 4ln(x + 1)" : "…")]);
        ver(1, "Queremos A/(x + 1) mais B/(x + 2). Multiplique tudo pelo de baixo.", 0);
        ver(2, "Vale para todo x. Com x = −1, o B some: −4 = A.", 1);
        ver(3, "Com x = −2, o A some: −9 = −B. Então B é 9.", 2);
        ver(4, "Com x = 1, a fração é 6/6. E −4/2 mais 9/3 também dá 1.", 3);
        ver(0, "Cada pedaço vira um logaritmo. Pronto.", 4);
      },
    },
    semformula: {
      titulo: "Sem fórmula, com número",
      codigo: ["exp(−x²), de 0 a 1", "ela só desce", "direita falta, esquerda sobra", "afine até bastar"],
      rodar(foto) {
        const f = (x) => Math.exp(-x * x), ns = [1, 10, 100, 1000];
        const soma = (n, lado) => Array.from({ length: n }, (_, i) => f((i + lado) / n) / n).reduce((a, b) => a + b, 0);
        const ver = (linha, texto, n, valor = "…") => {
          const fila = (nome, l) => ({ nome, itens: ns.map((m, i) => item(m === 1 ? "1 fatia" : `${br(m)} fatias`, i < n ? br(soma(m, l), 4) : "?", i === n - 1 ? "atual" : "")) });
          foto(linha, texto, [fila("Não passa de", 0), fila("Não é menos que", 1)], [conta("Área", valor)]);
        };
        ver(0, "Está provado: a primitiva desta função não se escreve com as funções comuns.", 0);
        ver(2, "A área existe. Com uma fatia, ela está entre 0,3679 e 1.", 1);
        ver(3, "Com 10 fatias, entre 0,7146 e 0,7778.", 2);
        ver(3, "Com 100 e com 1.000, os dois lados se apertam.", 4);
        ver(3, "Até a terceira casa, 0,747. Diga o número e diga a folga.", 4, "0,747");
      },
    },
  });
})();
