// Um padrão vale quando ganha do comum e do acaso. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const pct = (n) => `${numero(n)}%`;

  // Sorteio que dá sempre os mesmos números para a mesma semente.
  function sorteador(semente) {
    let a = semente >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ligacao(x, y) {
    const media = (v) => v.reduce((s, n) => s + n) / v.length;
    const [a, b] = [media(x), media(y)];
    let [s, p, q] = [0, 0, 0];
    x.forEach((v, i) => {
      s += (v - a) * (y[i] - b);
      p += (v - a) ** 2;
      q += (y[i] - b) ** 2;
    });
    return s / Math.sqrt(p * q);
  }
  // Colunas de puro sorteio: quantos pares parecem ligados?
  function pescar(colunas, linhas) {
    const sorteio = sorteador(1);
    const c = Array.from({ length: colunas }, () =>
      Array.from({ length: linhas }, sorteio),
    );
    const r = { pares: 0, achou: 0, maior: 0 };
    for (let i = 0; i < colunas; i++)
      for (let j = i + 1; j < colunas; j++) {
        const forca = Math.abs(ligacao(c[i], c[j]));
        r.pares++;
        if (forca > 0.7) r.achou++;
        r.maior = Math.max(r.maior, forca);
      }
    return r;
  }
  const parecem = (n) =>
    n === 0
      ? "Nenhum par parece ligado"
      : n === 1
        ? "1 par parece ligado"
        : `${n} pares parecem ligados`;

  return motor({
    comum: {
      titulo: "Comparado com o quê?",
      controle: "Compras com pão, em 10",
      legenda:
        "Em %. Linha cheia: pão entre quem leva leite. Linha tracejada: pão entre todos.",
      valores: faixa(5, 8, 1),
      inicio: 8,
      mostrar: (p) => `Pão em ${p} de 10`,
      foto(p) {
        const [comLeite, todos] = [500 / 7, 10 * p];
        const ganho = comLeite / todos;
        return {
          texto:
            ganho > 1.1
              ? "Quem leva leite leva pão mais que os outros."
              : ganho > 1
                ? "Quase igual ao comum. Não diz nada."
                : "71% parece muito. Mas é menos que o comum.",
          conta: [
            "5 ÷ 7 = 71%",
            `ganho: 71% ÷ ${todos}% = ${numero(ganho, 2)}`,
          ],
          barras: [
            barra("Com leite", comLeite, 100, pct(comLeite)),
            barra("Todos", todos, 100, pct(todos)),
          ],
          ys: [comLeite, todos],
        };
      },
    },
    linhas: {
      titulo: "Pescar no acaso: mais linhas",
      controle: "Linhas por coluna",
      legenda:
        "A ligação mais forte entre 40 colunas sorteadas, sem relação nenhuma. O máximo é 1.",
      valores: faixa(10, 200, 10),
      inicio: 10,
      mostrar: (n) => `${n} linhas`,
      foto(n) {
        const { achou, maior } = pescar(40, n);
        return {
          texto: `${parecem(achou)}. ${achou ? "É tudo sorteio." : "Com mais linhas, a coincidência não se sustenta."}`,
          conta: ["40 × 39 ÷ 2 = 780 pares", `acima de 0,7: ${achou}`],
          barras: [barra("A mais forte", maior, 1, numero(maior, 2))],
          ys: [maior],
        };
      },
    },
    colunas: {
      titulo: "Pescar no acaso: mais colunas",
      controle: "Colunas sorteadas",
      legenda:
        "Quantos pares passam de 0,7, com 10 linhas cada. Nenhuma coluna tem relação com outra.",
      valores: faixa(10, 60, 10),
      inicio: 10,
      mostrar: (c) => `${c} colunas`,
      foto(c) {
        const { pares, achou } = pescar(c, 10);
        return {
          texto: `${parecem(achou)}. Pergunte sempre quantos foram testados.`,
          conta: [`${c} × ${c - 1} ÷ 2 = ${numero(pares)}`],
          barras: [
            barra("Pares", pares, 1800, numero(pares)),
            barra("Achados", achou, 1800, numero(achou)),
          ],
          ys: [achou],
        };
      },
    },
    chute: {
      titulo: "Acertar 95% é bom?",
      controle: "Mensagens boas, em 100",
      legenda:
        "Acertos em %. Linha cheia: o modelo. Linha tracejada: dizer boa para todas.",
      valores: faixa(50, 100, 5),
      inicio: 50,
      mostrar: (b) => `${b} boas em 100`,
      foto(b) {
        return {
          texto:
            b < 90
              ? "O modelo ganha com folga de quem só chuta."
              : b < 95
                ? "A folga ficou pequena."
                : b === 95
                  ? "O chute acerta igual, e deixa passar todos os golpes."
                  : "Sem golpe nenhum, o chute acerta tudo.",
          conta: [`modelo − chute: 95 − ${b} = ${numero(95 - b)}`],
          barras: [
            barra("Modelo", 95, 100, "95%"),
            barra("Só chutar", b, 100, pct(b)),
          ],
          ys: [95, b],
        };
      },
    },
  });
})();
