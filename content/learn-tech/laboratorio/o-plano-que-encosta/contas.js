// A forma de bolo maior, o plano na tigela, as parciais que mentem e os dois caminhos. Sem tela.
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
    forma: {
      titulo: "A forma um pouco maior",
      codigo: ["volume = L² · h", "pelo lado: 2Lh × 0,5", "pela altura: L² × 0,5", "some as duas"],
      rodar(foto) {
        const V = (l, h) => l * l * h;
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Contribuições", itens: [item("lado + 0,5", n > 0 ? "100" : "?", n === 1 ? "atual" : ""), item("altura + 0,5", n > 1 ? "200" : "?", n === 2 ? "atual" : "")] }], [conta("Estimativa", n > 2 ? "300" : "…"), conta("Conta exata", n > 3 ? br(V(20.5, 5.5) - V(20, 5)) : "…")]);
        ver(0, "Uma forma quadrada de lado 20 e altura 5. As duas medidas crescem 0,5. E o volume?", 0);
        ver(1, "Só pelo lado, entram 100.", 1);
        ver(2, "Só pela altura, 200. Ela pesa o dobro.", 2);
        ver(3, "Somando, 300.", 3);
        ver(undefined, "A conta exata dá 311,38. Para uma conta de cabeça, está ótimo.", 4);
      },
    },
    encosta: {
      titulo: "O plano na tigela",
      codigo: ["z = x² + y², em (1, 2)", "plano: 2x + 4y − 5", "saia h em cada letra", "erro ÷ distância"],
      rodar(foto) {
        const hs = [0.5, 0.1, 0.01], Z = (h) => (1 + h) ** 2 + (2 + h) ** 2, P = (h) => 2 * (1 + h) + 4 * (2 + h) - 5;
        const ver = (linha, texto, n, m) => {
          const fila = (nome, f, k, casas) => ({ nome, itens: hs.map((h, i) => item(`h = ${br(h)}`, i < k ? br(f(h), casas) : "?", i === k - 1 ? "atual" : "")) });
          foto(linha, texto, [fila("Erro do plano", (h) => Z(h) - P(h), n, 4), fila("Erro ÷ distância", (h) => (Z(h) - P(h)) / Math.hypot(h, h), m, 3)], []);
        };
        ver(1, "Em (1, 2), a tigela vale 5, e o plano também. E ao lado?", 0, 0);
        ver(2, "Saindo 0,5 em cada letra, o plano erra 0,5.", 1, 0);
        ver(2, "Saindo 0,1, erra 0,02. Saindo 0,01, 0,0002. O erro despenca.", 3, 0);
        ver(3, "Até dividido pela distância, ele vai a 0. É isso que quer dizer encostar.", 3, 3);
      },
    },
    mentem: {
      titulo: "As parciais que mentem",
      codigo: ["5xy ÷ (x² + 4y²), e 0 em 0", "parciais em (0, 0)", "o plano que elas dão", "olhe a diagonal"],
      rodar(foto) {
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -1.9, ate: 1.9, baixo: -1, alto: 1, h: 110 });
          if (n > 0) g.reta(-1.5, 0, 1.5, 0, n === 1 ? "usada" : "");
          if (n > 0) g.reta(0, -0.9, 0, 0.9, n === 1 ? "usada" : "");
          if (n > 2) g.reta(-0.9, -0.9, 0.9, 0.9, "usada");
          foto(linha, texto, [{ nome: "Andando pelos eixos", itens: [item("em x", n > 0 ? "0" : "?"), item("em y", n > 0 ? "0" : "?")] }, { nome: "Pela diagonal", itens: [0.1, 0.001].map((x) => item(`x = ${br(x, 3)}`, n > 2 ? "1" : "?", n > 2 ? "marcado" : "")) }], [conta("O plano diz", n > 1 ? "0" : "…")], g.pronto(`O chão visto de cima${n > 2 ? ", com os dois eixos e a diagonal" : n > 0 ? ", com os dois eixos" : ""}.`));
        };
        ver(0, "Nesta função, as duas parciais existem em (0, 0). Dá para confiar no plano?", 0);
        ver(1, "Pelos eixos, ela é sempre 0. As duas parciais dão 0.", 1);
        ver(2, "O plano que sai delas é deitado, na altura 0.", 2);
        ver(3, "Pela diagonal, ela vale 1, por mais perto que se chegue.", 3);
        ver(undefined, "As parciais só olharam dois caminhos. Não há plano que encoste ali.", 3);
      },
    },
    conta: {
      titulo: "Dois caminhos, somados",
      codigo: ["conta = kWh · preço", "200 kWh, e cai 5", "R$ 0,90, e sobe 0,02", "some os dois caminhos"],
      rodar(foto) {
        const ts = [1, 0.1, 0.01], taxa = (t) => ((200 - 5 * t) * (0.9 + 0.02 * t) - 180) / t;
        const ver = (linha, texto, n, k) => foto(linha, texto, [{ nome: "Os caminhos", itens: [item("pelo gasto", n > 0 ? "−4,50" : "?", n === 1 ? "atual" : ""), item("pelo preço", n > 1 ? "+4,00" : "?", n === 2 ? "atual" : "")] }, { nome: "Medindo com pouco tempo", itens: ts.map((t, i) => item(`${br(t)} mês`, i < k ? br(taxa(t), 3) : "?", i === k - 1 ? "atual" : "")) }], [conta("Taxa da conta", n > 2 ? "−0,50" : "…")]);
        ver(0, "O gasto cai, e o preço sobe. A conta de luz aumenta ou diminui?", 0, 0);
        ver(1, "Pelo gasto que cai: 0,90 vezes −5, ou −4,50 por mês.", 1, 0);
        ver(2, "Pelo preço que sobe: 200 vezes 0,02, ou 4 por mês.", 2, 0);
        ver(3, "Os caminhos se somam: a conta cai 0,50 por mês.", 3, 0);
        ver(undefined, "Confira: em 1 mês dá −0,6. Em 0,01, já dá −0,501. Vai a −0,5.", 3, 3);
      },
    },
  });
})();
