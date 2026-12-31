// Os termos do seno, o método de Horner, exp(−20) por metades e o melhor passo da derivada. Sem tela.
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
  const taylor = (x, n) => {
    let termo = 1, soma = 1;
    for (let k = 1; k <= n; k++) {
      termo *= x / k;
      soma += termo;
    }
    return soma;
  };
  const casas = (x) => {
    const [a, e] = x.toExponential(1).split("e");
    return `${a.replace(".", ",")} × 10${[...String(+e)].map((c) => (c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[c])).join("")}`;
  };
  return motor({
    seno: {
      titulo: "Mais um termo no seno",
      codigo: ["x", "− x³/6", "+ x⁵/120", "− x⁷/5040", "longe do zero, compare"],
      rodar(foto) {
        const termos = [(x) => x, (x) => -(x ** 3) / 6, (x) => x ** 5 / 120, (x) => -(x ** 7) / 5040];
        const p = (n) => (x) => termos.slice(0, n).reduce((s, t) => s + t(x), 0);
        const ver = (linha, texto, n, longe = "…") => {
          const g = grafico({ de: 0, ate: 6.3, baixo: -2.2, alto: 2.2, h: 130 });
          g.curva(Math.sin, "talvez");
          if (n) g.curva(p(n), "usada");
          foto(linha, texto, [{ nome: "Em x = 1", itens: [1, 2, 3, 4].map((k) => item(`${k} ${k > 1 ? "termos" : "termo"}`, k <= n ? br(p(k)(1), 5) : "?", k === n ? "atual" : "")) }], [conta("Seno de 1", br(Math.sin(1), 5)), conta("Os quatro, em 2π", longe)], g.pronto(`Seno tracejado de 0 a 6,3${n ? `, e o polinômio com ${n} ${n > 1 ? "termos" : "termo"}, que acompanha a curva perto do zero e depois foge` : ""}.`));
        };
        ver(undefined, "O processador só soma e multiplica. Dá para imitar o seno com isso?", 0);
        ver(0, "Um termo é uma reta. Só serve bem perto do zero.", 1);
        ver(1, "Com dois, já curva.", 2);
        ver(2, "Com três, acompanha por mais tempo.", 3);
        ver(3, "Com quatro, em x = 1, as cinco casas já são as certas.", 4);
        ver(4, "Numa volta inteira, o seno é 0, e o polinômio está em −30. Traga o x para perto.", 4, br(p(4)(2 * Math.PI)));
      },
    },
    horner: {
      titulo: "De dentro para fora",
      codigo: ["2x³ − 6x² + 2x − 1, x = 3", "comece no 2", "× 3, − 6", "× 3, + 2", "× 3, − 1"],
      rodar(foto) {
        const c = [2, -6, 2, -1], v = [2];
        for (const a of c.slice(1)) v.push(v.at(-1) * 3 + a);
        const nomes = ["o 2 da frente", "2 × 3 − 6", "0 × 3 + 2", "2 × 3 − 1"];
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "O que está na mão", itens: nomes.map((nome, i) => item(nome, i < n ? br(v[i]) : "?", i === n - 1 ? (n === 4 ? "pronto" : "atual") : "")) }], [conta("Multiplicações", String(Math.max(0, n - 1))), conta("Do outro jeito", n > 3 ? "6" : "…")]);
        ver(0, "Calcule em x = 3 sem fazer nenhuma potência.", 0);
        ver(1, "Comece pelo número da maior potência.", 1);
        ver(2, "Vezes 3, e junte o próximo: dá 0.", 2);
        ver(3, "Vezes 3, e junte o próximo: dá 2.", 3);
        ver(4, "Mais uma vez: 5. Foram 3 multiplicações, e não 6.", 4);
      },
    },
    metades: {
      titulo: "exp(−20), do jeito bom",
      codigo: ["divida por 2 até caber em 1", "some a série ali", "eleve ao quadrado, 5 vezes"],
      rodar(foto) {
        const meio = [-20];
        while (Math.abs(meio.at(-1)) >= 1) meio.push(meio.at(-1) / 2);
        let y = taylor(meio.at(-1), 20);
        const base = y;
        for (let i = 1; i < meio.length; i++) y *= y;
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "O x, cada vez menor", itens: meio.map((x, i) => item(i ? `÷ ${2 ** i}` : "x", n > 0 || !i ? br(x, 3) : "?", n === 1 && i === meio.length - 1 ? "atual" : "")) }, { nome: "As contas", itens: [item("a série, ali", n > 1 ? br(base, 5) : "?", n === 2 ? "atual" : ""), item("quadrado, 5 vezes", n > 2 ? casas(y) : "?", n > 2 ? "pronto" : "")] }], [conta("Certo", n > 2 ? casas(Math.exp(-20)) : "…")]);
        ver(undefined, "Em −20, a série soma gigantes. Leve o x para perto do zero.", 0);
        ver(0, "exp(x) é o quadrado de exp(x/2). Cinco metades, e x cabe em 1.", 1);
        ver(1, "Perto do zero, poucos termos bastam, e nada enorme se cancela.", 2);
        ver(2, "Desfaça as metades com cinco quadrados. Bateu com o certo.", 3);
      },
    },
    passo: {
      titulo: "O passo pequeno demais",
      codigo: ["(f(x + h) − f(x)) ÷ h", "f = exp, em x = 1", "diminua h", "diminua mais"],
      rodar(foto) {
        const hs = [-2, -4, -8, -12, -16], erro = (e) => Math.abs((Math.exp(1 + 10 ** e) - Math.E) / 10 ** e - Math.E);
        const nomes = ["10⁻²", "10⁻⁴", "10⁻⁸", "10⁻¹²", "10⁻¹⁶"];
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "O erro, para cada h", itens: hs.map((e, i) => item(nomes[i], i < n ? (i === 4 ? br(erro(e), 1) : casas(erro(e))) : "?", i === 2 && n > 3 ? "pronto" : i === n - 1 ? "atual" : "")) }], [conta("O que manda", n < 2 ? "…" : n < 4 ? "truncamento" : "cancelamento")]);
        ver(0, "Derivada é a mudança dividida pelo passo. Quanto menor o passo, melhor?", 0);
        ver(1, "Com um centésimo, o erro está na segunda casa.", 1);
        ver(2, "Cem vezes menor o passo, cem vezes menor o erro.", 2);
        ver(2, "Ainda melhora.", 3);
        ver(3, "Agora piorou! São dois números quase iguais, subtraídos.", 4);
        ver(3, "Aqui, x + h é igual a x. A derivada dá zero, e o erro é tudo.", 5);
      },
    },
  });
})();
