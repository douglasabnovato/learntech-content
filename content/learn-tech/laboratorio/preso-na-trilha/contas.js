// Os 60 reais, as setas alinhadas, o orçamento afrouxado e o disco com borda. Sem tela.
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
    orcamento: {
      titulo: "Sessenta reais",
      codigo: ["satisfação: x · y", "gasto: 2x + 3y = 60", "ande pela trilha", "encoste, sem cruzar"],
      rodar(foto) {
        const xs = [0, 6, 15, 24, 30], y = (x) => (60 - 2 * x) / 3;
        const ver = (linha, texto, n, fim) => {
          const g = grafico({ de: 0, ate: 32, baixo: 0, alto: 21, h: 176 });
          g.reta(0, 20, 30, 0);
          if (n > 1) g.curva((x) => 96 / x, "", 4.6, 32, 30);
          if (n > 2) g.curva((x) => 150 / x, fim ? "usada" : "", 7.2, 32, 30);
          if (n) g.ponto(xs[n - 1], y(xs[n - 1]), "aqui", "atual");
          foto(linha, texto, [{ nome: "Satisfação em cada x", itens: xs.map((x, i) => item(`x = ${x}`, i < n || fim ? br(x * y(x)) : "?", fim && x === 15 ? "pronto" : i === n - 1 && !fim ? "atual" : "")) }], [conta("Melhor", fim ? "150" : "…")], g.pronto(`A trilha do orçamento, uma reta que desce${n > 2 ? ", e curvas de mesma satisfação; a mais alta só encosta na reta" : n > 1 ? ", e uma curva de mesma satisfação que a cruza" : ""}.`));
        };
        ver(1, "Um produto custa 2, e o outro, 3. Há 60 reais. Quanto comprar de cada um?", 0);
        ver(2, "Só do segundo produto: satisfação 0.", 1);
        ver(2, "Com x = 6, são 96. A curva do 96 cruza a trilha: dá para melhorar.", 2);
        ver(2, "Com x = 15, são 150.", 3);
        ver(2, "Com x = 24, volta a 96. E na outra ponta, 0.", 5);
        ver(3, "A curva do 150 encosta na trilha sem cruzar. É o melhor: 15 e 10.", 3, true);
      },
    },
    setas: {
      titulo: "As setas alinhadas",
      codigo: ["seta da satisfação: (y, x)", "seta da trilha: (2, 3)", "y ÷ 2 e x ÷ 3", "iguais: alinhadas"],
      rodar(foto) {
        const xs = [6, 24, 15], y = (x) => (60 - 2 * x) / 3;
        const ver = (linha, texto, n, valor = "…") => foto(linha, texto, xs.map((x, i) => ({ nome: `Em x = ${x}, seta (${y(x)}, ${x})`, itens: [item("y ÷ 2", i < n ? br(y(x) / 2) : "?", i < n ? (i === 2 ? "pronto" : "marcado") : ""), item("x ÷ 3", i < n ? br(x / 3) : "?", i < n ? (i === 2 ? "pronto" : "marcado") : "")] })), [conta("λ", valor)]);
        ver(0, "No melhor ponto, as duas setas têm a mesma direção. Como conferir?", 0);
        ver(2, "Em x = 6, a divisão dá 8 numa letra e 2 na outra. Não estão alinhadas.", 1);
        ver(2, "Em x = 24, dá 2 e 8. Também não.", 2);
        ver(3, "Em x = 15, dá 5 e 5. Alinhadas. Esse número é o λ.", 3, "5");
      },
    },
    afrouxar: {
      titulo: "Quanto vale mais um real",
      codigo: ["melhor com M: M² ÷ 24", "um real a mais", "compare com λ = 5"],
      rodar(foto) {
        const ms = [60, 61, 62], F = (m) => (m * m) / 24;
        const ver = (linha, texto, n, k) => foto(linha, texto, [{ nome: "Melhor satisfação", itens: ms.map((m, i) => item(`${m} reais`, i < n ? br(F(m)) : "?", i === n - 1 && !k ? "atual" : "")) }, { nome: "Pelo λ", itens: ms.map((m, i) => item(`${m} reais`, i < k ? br(150 + 5 * (m - 60)) : "?", i === k - 1 ? "atual" : "")) }], []);
        ver(0, "Com 60 reais, o melhor é 150. Vale a pena conseguir mais um?", 1, 0);
        ver(1, "Com 61, sobe para 155,04. Com 62, 160,17.", 3, 0);
        ver(2, "O λ previa 155 e 160, sem refazer a conta.", 3, 3);
        ver(2, "λ é quanto vale afrouxar a trilha em 1. Se for zero, não adianta afrouxar.", 3, 3);
      },
    },
    disco: {
      titulo: "Dentro e na borda",
      codigo: ["x² + y² − 2x", "dentro: parciais zero", "na borda: 4 − 2x", "compare todos"],
      rodar(foto) {
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -3.6, ate: 3.6, baixo: -2.15, alto: 2.15, h: 194 });
          g.oval(0, 0, 2, 2, n > 1 ? "usada" : "");
          if (n > 0) g.ponto(1, 0, "−1", n > 3 ? "pronto" : "atual");
          if (n > 1) g.ponto(2, 0, "0", n === 2 ? "atual" : "");
          if (n > 2) g.ponto(-2, 0, "8", n > 3 ? "pronto" : "atual");
          foto(linha, texto, [{ nome: "Os candidatos", itens: [item("(1, 0)", n > 0 ? "−1" : "?", n > 3 ? "pronto" : n === 1 ? "atual" : ""), item("(2, 0)", n > 1 ? "0" : "?", n === 2 ? "atual" : ""), item("(−2, 0)", n > 2 ? "8" : "?", n > 3 ? "pronto" : n === 3 ? "atual" : "")] }], [conta("Menor", n > 3 ? "−1" : "…"), conta("Maior", n > 3 ? "8" : "…")], g.pronto("Um disco de raio 2, visto de cima, com os candidatos marcados."));
        };
        ver(0, "Qual é o maior e o menor valor desta conta no disco de raio 2, com a borda?", 0);
        ver(1, "Dentro, as parciais são zero só em (1, 0). Ali, −1.", 1);
        ver(2, "Na borda, x² + y² é 4, e a conta vira 4 − 2x. Em (2, 0), dá 0.", 2);
        ver(2, "Em (−2, 0), dá 8.", 3);
        ver(3, "Menor: −1, dentro. Maior: 8, na borda. Quem só olha dentro perde o maior.", 4);
      },
    },
  });
})();
