// Cortar ao meio, a serra, dois impostos e a caça que dá errado. Sem tela.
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
    metades: {
      titulo: "Cortar ao meio",
      codigo: ["ache o meio", "onde o sinal troca?", "fique com essa metade"],
      rodar(foto) {
        const f = (x) => x ** 3 + x - 5;
        let a = 1, b = 2;
        const ver = (linha, texto, meio) => {
          const g = grafico({ de: 0.8, ate: 2.1, baixo: -4, alto: 7 });
          g.curva(f, "", 0.8, 2.1, 24).curva(f, "usada", a, b, 8);
          foto(linha, texto, [{ nome: "O trecho e o valor em cada ponta", itens: [item(br(a, 4), `dá ${br(f(a))}`, a === meio ? "atual" : ""), item(br(b, 4), `dá ${br(f(b))}`, b === meio ? "atual" : "")] }], [conta("Tamanho do trecho", br(b - a, 4))], g.pronto(`Curva que sobe e corta o zero. O trecho marcado vai de ${br(a, 4)} a ${br(b, 4)}.`));
        };
        ver(undefined, "Onde x³ + x − 5 dá zero? Em 1 é negativo, e em 2, positivo.");
        for (let i = 1; i <= 5; i++) {
          const m = (a + b) / 2, v = f(m);
          if (v > 0) b = m;
          else a = m;
          ver(2, `No meio, ${br(m, 4)}, dá ${v > 0 ? "positivo: fique com a esquerda" : "negativo: fique com a direita"}.`, m);
        }
        ver(undefined, "Cada corte divide o trecho por 2. Com 20 cortes, chega-se a 1,51598.");
      },
    },
    serra: {
      titulo: "As duas caminhadas",
      codigo: ["sábado: sobe", "domingo: desce", "a diferença troca de sinal?"],
      rodar(foto) {
        const horas = [8, 9, 10, 11, 12, 13, 14];
        const sobe = [0, 300, 450, 500, 700, 950, 1200], desce = [1200, 1100, 800, 650, 400, 150, 0];
        const ver = (linha, texto, n, d, dif) => {
          const g = grafico({ de: 8, ate: 14, baixo: 0, alto: 1200 });
          for (let i = 1; i < 7; i++) {
            g.reta(horas[i - 1], sobe[i - 1], horas[i], sobe[i], "usada");
            if (d) g.reta(horas[i - 1], desce[i - 1], horas[i], desce[i]);
          }
          foto(linha, texto, [{ nome: "Quem sobe menos quem desce, em metros", itens: horas.map((h, i) => item(`${h}h`, dif ? br(sobe[i] - desce[i]) : "?", dif && (i === 3 || i === 4) ? "atual" : "")) }], [conta("Encontro", n ? "entre 11h e 12h" : "…")], g.pronto(`Uma linha sobe das 8 às 14 horas${d ? ", e a outra desce no mesmo horário. As duas se cruzam entre 11 e 12 horas" : ""}.`));
        };
        ver(0, "No sábado, você sobe a serra, das 8h às 14h, no ritmo que quiser.", 0, 0, 0);
        ver(1, "No domingo, desce no mesmo horário. As linhas podem não se cruzar?", 0, 1, 0);
        ver(2, "A diferença começa em −1.200 e termina em 1.200.", 0, 1, 1);
        ver(2, "Sem pulos, ela passa pelo zero. Naquela hora, você esteve no mesmo ponto.", 1, 1, 1);
      },
    },
    faixas: {
      titulo: "Dois impostos",
      codigo: ["10% até 1.000", "A: 20% só no que passa", "B: 20% sobre tudo"],
      rodar(foto) {
        const ganhos = [999, 1000, 1001, 1100];
        const A = (g) => (g <= 1000 ? g * 0.1 : 100 + (g - 1000) * 0.2), B = (g) => g * (g <= 1000 ? 0.1 : 0.2);
        const ver = (linha, texto, a, b) => foto(linha, texto, [["Imposto A", A, a], ["Imposto B", B, b]].map(([nome, f, on]) => ({ nome, itens: ganhos.map((g) => item(br(g), on ? br(f(g)) : "?", on && g === 1001 ? (nome === "Imposto B" ? "marcado" : "atual") : "")) })), [conta("O real 1.001 custa, em A", a ? "0,20" : "…"), conta("E em B", b ? "100,20" : "…")]);
        ver(0, "Quem ganha 1.001 reais paga quanto a mais que quem ganha 1.000?", 0, 0);
        ver(1, "Em A, só o real que passou paga 20%. São 20 centavos.", 1, 0);
        ver(2, "Em B, o imposto pula de 100 para 200,20. Ganhar mais dá prejuízo.", 1, 1);
      },
    },
    furada: {
      titulo: "A caça que dá errado",
      codigo: ["ache o meio", "onde o sinal troca?", "fique com essa metade"],
      rodar(foto) {
        const f = (x) => 1 / x;
        let a = -1, b = 1.5;
        const ver = (linha, texto, valor = "…") => {
          const g = grafico({ de: -2, ate: 2, baixo: -5, alto: 5 });
          g.curva(f, "", -2, -0.2, 20).curva(f, "", 0.2, 2, 20);
          foto(linha, texto, [{ nome: "O trecho e o valor em cada ponta", itens: [item(br(a, 3), `dá ${br(f(a), 1)}`), item(br(b, 3), `dá ${br(f(b), 1)}`)] }], [conta("Há um zero?", valor)], g.pronto("Curva de 1 dividido por x, em dois pedaços que fogem perto do zero e nunca o tocam."));
        };
        ver(undefined, "Em 1/x, as pontas −1 e 1,5 têm sinais diferentes. Há um zero no meio?");
        for (let i = 0; i < 6; i++) {
          const m = (a + b) / 2;
          if (f(m) > 0) b = m;
          else a = m;
          if (i === 0) ver(2, "O método corta e escolhe, sem reclamar.");
          if (i === 2) ver(2, "O trecho encolhe em volta do 0, mas os valores crescem.");
        }
        ver(undefined, "A curva foge em 0. Sem continuidade, a troca de sinal não promete nada.", "não");
      },
    },
  });
})();
