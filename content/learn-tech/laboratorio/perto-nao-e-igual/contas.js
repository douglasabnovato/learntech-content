// O buraco, os lados que discordam, o custo diluído e a tabela que mente. Sem tela.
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
    buraco: {
      titulo: "O buraco em 2",
      codigo: ["(x² − 4)/(x − 2)", "chegue pela esquerda", "chegue pela direita", "os dois lados concordam?"],
      rodar(foto) {
        const f = (x) => (x * x - 4) / (x - 2);
        const E = [1.9, 1.99, 1.999], R = [2.1, 2.01, 2.001];
        const ver = (linha, texto, e, d, fim) => {
          const g = grafico({ de: 0, ate: 4, baixo: 0, alto: 6, h: 135 });
          g.curva((x) => x + 2, "", 0, 4, 20).ponto(2, 4, "?", "marcado");
          const fila = (nome, l, n) => ({ nome, itens: l.map((x, i) => item(br(x, 3), i < n ? `dá ${br(f(x), 3)}` : "?", i === n - 1 && !fim ? "atual" : "")) });
          foto(linha, texto, [fila("Pela esquerda", E, e), fila("Pela direita", R, d)], [conta("Limite em 2", fim ? 4 : "…")], g.pronto("Reta que sobe, com um buraco no ponto 2: ali não há valor."));
        };
        ver(0, "Em 2, a conta dá zero sobre zero. O ponto não responde. E os vizinhos?", 0, 0);
        ver(1, "Com 1,9, dá 3,9.", 1, 0);
        ver(1, "Mais perto, 1,99 e 1,999: a saída sobe para perto de 4.", 3, 0);
        ver(2, "Pela direita, ela desce para perto de 4.", 3, 3);
        ver(3, "Os dois lados apontam para o 4. É o limite, mesmo com o buraco.", 3, 3, true);
      },
    },
    lados: {
      titulo: "A entrega de 5 km",
      codigo: ["até 5 km: 8 reais", "acima de 5 km: 12 reais", "os lados concordam?"],
      rodar(foto) {
        const preco = (k) => (k <= 5 ? 8 : 12);
        const E = [4.9, 4.99, 5], R = [5.1, 5.01];
        const ver = (linha, texto, e, d, fim) => {
          const g = grafico({ de: 3, ate: 7, baixo: 5, alto: 15, h: 150 });
          g.reta(3, 8, 5, 8, e ? "usada" : "");
          g.reta(5, 12, 7, 12, d ? "usada" : "");
          g.ponto(3.4, 8, "8").ponto(6.6, 12, "12");
          const fila = (nome, l, on) => ({ nome, itens: l.map((x) => item(`${br(x)} km`, on ? `${preco(x)} reais` : "?")) });
          foto(linha, texto, [fila("Pela esquerda", E, e), fila("Pela direita", R, d)], [conta("Limite em 5", fim ? "não existe" : "…")], g.pronto("Dois degraus: 8 reais até 5 quilômetros, e 12 reais depois."));
        };
        ver(undefined, "Para onde vai o preço quando a distância chega a 5 km?", 0, 0);
        ver(0, "Chegando pela esquerda, sempre 8.", 1, 0);
        ver(1, "Chegando pela direita, sempre 12.", 1, 1);
        ver(2, "Cada lado tem o seu. O limite dos dois juntos não existe.", 1, 1, true);
      },
    },
    longe: {
      titulo: "O preparo que se dilui",
      codigo: ["custo: 100 + 3 por cópia", "divida pelas cópias", "e muito longe?"],
      rodar(foto) {
        const ns = [1, 10, 100, 1000, 10000];
        const ver = (linha, texto, n, valor = "…") => foto(linha, texto, [{ nome: "Cada cópia, em reais", itens: ns.map((x, i) => item(br(x), i < n ? br((3 * x + 100) / x) : "?", i === n - 1 ? "atual" : "")) }], [conta("Limite", valor)]);
        ver(0, "A gráfica cobra 100 de preparo e 3 por cópia. Quanto sai cada uma?", 0);
        ver(1, "Uma cópia só paga o preparo inteiro: 103 reais.", 1);
        ver(1, "Com 10, 13 reais. Com 100, 4 reais.", 3);
        ver(1, "Com 1.000 e com 10.000, o preparo quase some.", 5);
        ver(2, "Quanto mais cópias, mais perto de 3. Abaixo de 3, nunca.", 5, "3 reais");
      },
    },
    mentira: {
      titulo: "A tabela que mente",
      codigo: ["((5 + x²)² − 25)/x²", "x cada vez menor", "confira com a álgebra"],
      rodar(foto) {
        const f = (x) => ((5 + x * x) ** 2 - 25) / (x * x);
        const xs = [1, 0.01, 1e-8];
        const ver = (linha, texto, n, valor = "…") => foto(linha, texto, [{ nome: "O computador diz", itens: xs.map((x, i) => item(br(x, 8), i < n ? (f(x) === 0 ? "0" : f(x).toFixed(4).replace(".", ",")) : "?", i === n - 1 ? (f(x) === 0 ? "marcado" : "atual") : "")) }], [conta("Limite em 0", valor)]);
        ver(0, "Para onde vai esta conta quando x vai a 0?", 0);
        ver(1, "Com x igual a 1, dá 11.", 1);
        ver(1, "Com 0,01, quase 10. Parece resolvido.", 2);
        ver(1, "Mais perto ainda, dá 0. O x² sumiu ao lado do 5, e a conta se perdeu.", 3);
        ver(2, "A álgebra dá 10 + x², que vai a 10. A tabela sugere, e não prova.", 3, "10");
      },
    },
  });
})();
