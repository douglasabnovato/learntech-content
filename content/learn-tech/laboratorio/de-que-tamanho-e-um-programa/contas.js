// De pontos a horas, o pedido que cresce e o esforço pela fórmula de 1981. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  const PONTOS = 54;
  // Peso e expoente do esforço; peso e expoente do prazo.
  const TIPOS = { Simples: [2.4, 1.05, 2.5, 0.38], Médio: [3, 1.12, 2.5, 0.35], Preso: [3.6, 1.2, 2.5, 0.32] };
  const esforco = (mil, tipo) => TIPOS[tipo][0] * mil ** TIPOS[tipo][1];
  const meses = (mil, tipo) => TIPOS[tipo][2] * esforco(mil, tipo) ** TIPOS[tipo][3];
  const MIL = faixa(2, 40, 2);
  const linhas = (n) => `${n} mil linhas`;

  return motor({
    horas: {
      titulo: "De pontos a horas",
      controle: "Horas por ponto",
      legenda: "Horas. Linha cheia: 54 pontos. Tracejada: 61, com mais um relatório.",
      valores: faixa(6, 14, 1),
      inicio: 10,
      mostrar: (n) => `${n} horas`,
      foto: (n) => ({
        texto:
          { 8: "É o projeto mais rápido do histórico.", 10: "É o projeto do meio do histórico.", 12: "É o projeto mais lento do histórico." }[n] ??
          (n < 8 || n > 12 ? "Nenhum projeto do histórico foi assim. De onde veio este número?" : "Fica dentro da faixa do histórico."),
        conta: [`${PONTOS} × ${n} = ${numero(PONTOS * n)}`, `61 × ${n} = ${numero(61 * n)}`],
        barras: [barra("Como está", PONTOS * n, 61 * 14, `${numero(PONTOS * n)} h`), barra("Com o relatório", 61 * n, 61 * 14, `${numero(61 * n)} h`)],
        ys: [PONTOS * n, 61 * n],
      }),
    },
    crescer: {
      titulo: "Só mais um relatório",
      controle: "Relatórios a mais",
      legenda: "Horas, com 8 por ponto (cheia) e com 12 (tracejada). Cada relatório vale 5 pontos.",
      valores: faixa(0, 8, 1),
      inicio: 0,
      mostrar: (n) => (n === 0 ? "Nenhum" : n === 1 ? "1 relatório" : `${n} relatórios`),
      foto(n) {
        const p = PONTOS + 5 * n;
        return {
          texto: n === 0 ? "É o que foi combinado." : n === 1 ? "Um só custa de 40 a 60 horas." : "Cada pedido parece pequeno. A soma, não.",
          conta: [`54 + 5 × ${n} = ${p} pontos`],
          barras: [barra("Se render bem", 8 * p, 12 * 94, `${numero(8 * p)} h`), barra("Se render mal", 12 * p, 12 * 94, `${numero(12 * p)} h`)],
          ys: [8 * p, 12 * p],
        };
      },
    },
    formula: {
      titulo: "O esforço pela fórmula",
      controle: "Tamanho",
      legenda: "Pessoas-mês. Linha cheia: tipo simples. Tracejada: tipo preso.",
      valores: MIL,
      inicio: 10,
      mostrar: linhas,
      foto(n) {
        const e = Object.keys(TIPOS).map((t) => esforco(n, t));
        return {
          texto:
            n === 10
              ? "São os números do capítulo. Agora dobre o tamanho."
              : n === 20
                ? "O dobro de linhas. No tipo preso, são 2,3 vezes o esforço."
                : "O esforço cresce mais depressa que o tamanho.",
          conta: [`preso: 3,6 × ${n} elevado a 1,2 = ${numero(e[2], 1)}`],
          barras: Object.keys(TIPOS).map((t, i) => barra(t, e[i], esforco(40, "Preso"), numero(e[i], 1))),
          ys: [e[0], e[2]],
        };
      },
    },
    prazo: {
      titulo: "O prazo não cresce igual",
      controle: "Tamanho",
      legenda: "Tipo médio. Linha cheia: meses. Tracejada: pessoas.",
      valores: MIL,
      inicio: 10,
      mostrar: linhas,
      foto(n) {
        const e = esforco(n, "Médio");
        const m = meses(n, "Médio");
        return {
          texto: n <= 10 ? "A fórmula calcula o prazo, e não pergunta quantos você tem." : "O esforço vira mais gente. Os meses crescem devagar.",
          conta: [`${numero(e, 1)} pessoas-mês ÷ ${numero(m, 1)} meses`],
          barras: [barra("Meses", m, 16, numero(m, 1)), barra("Pessoas", e / m, 16, numero(e / m, 1))],
          ys: [m, e / m],
        };
      },
    },
  });
})();
