// Quantos defeitos ninguém viu: a conta dos comuns, a versão de Chapman e por que ela fica para menos. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  const curto = (n) => numero(n, Math.abs(n - Math.round(n)) < 1e-9 ? 0 : 1);

  return motor({
    comuns: {
      titulo: "Quantos os dois viram?",
      controle: "Defeitos em comum",
      legenda: "Defeitos. Linha cheia: estimativa. Tracejada: já achados.",
      valores: faixa(1, 10, 1),
      inicio: 6,
      mostrar: (n) => (n === 1 ? "1 em comum" : `${n} em comum`),
      foto(n) {
        const total = Math.round((12 * 10) / n);
        const achados = 12 + 10 - n;
        return {
          texto:
            n === 6
              ? "É o caso do capítulo: faltam 4."
              : n === 10
                ? "Beto só viu o que Ana já tinha visto. Ou acabou, ou os dois têm o mesmo ponto cego."
                : n < 6
                  ? "Pouca coincidência: cada um viu um pedaço de algo muito maior."
                  : "Muita coincidência: sobra pouco para achar.",
          conta: [`12 × 10 ÷ ${n} ≈ ${total}`, `achados: 12 + 10 − ${n} = ${achados}`],
          barras: [barra("Estimativa do total", total, 120, String(total)), barra("Já achados", achados, 120, String(achados)), barra("Faltam", total - achados, 120, String(total - achados))],
          ys: [total, achados],
        };
      },
    },
    chapman: {
      titulo: "Quando ninguém coincide",
      controle: "Defeitos em comum",
      legenda: "Defeitos estimados pela versão de Chapman. Ana e Beto acharam 5 cada um.",
      valores: faixa(0, 5, 1),
      inicio: 0,
      mostrar: (n) => (n === 0 ? "Nenhum" : `${n} em comum`),
      foto(n) {
        const c = 36 / (n + 1) - 1;
        return {
          texto: n === 0 ? "A conta comum dividiria por zero. Esta responde, e a resposta assusta." : "Com algum em comum, as duas contas ficam mais próximas.",
          conta: [`(5 + 1) × (5 + 1) ÷ (${n} + 1) − 1 = ${curto(c)}`],
          barras: [barra("Chapman", c, 35, curto(c)), barra("Conta comum", n ? 25 / n : 0, 35, n ? curto(25 / n) : "não dá")],
          ys: [c],
        };
      },
    },
    dificeis: {
      titulo: "Os difíceis de achar",
      controle: "Chance de achar um difícil",
      legenda: "Defeitos, em média. Linha cheia: estimativa. Tracejada: os que existem.",
      valores: faixa(10, 90, 10),
      inicio: 90,
      mostrar: (n) => `${n}%`,
      foto(n) {
        // Dez fáceis, que cada um acha 9 vezes em 10, e dez difíceis.
        const cada = 9 + n / 10;
        const comuns = 8.1 + 10 * (n / 100) ** 2;
        const estimativa = cada ** 2 / comuns;
        return {
          texto:
            n === 90
              ? "Todos igualmente fáceis: a conta acerta."
              : n > 50
                ? "Os difíceis escapam um pouco mais, e a conta já fica para menos."
                : "Os óbvios os dois veem, e os difíceis somem da conta. O total real é maior.",
          conta: [`cada um acha ${curto(cada)}; em comum, ${curto(comuns)}`],
          barras: [barra("Estimativa", estimativa, 20, curto(estimativa)), barra("Existem", 20, 20, "20")],
          ys: [estimativa, 20],
        };
      },
    },
    leitores: {
      titulo: "Mais um leitor",
      controle: "Leitores",
      legenda: "Defeitos que escapam, em média, de 20. Cada leitor acha 6 em 10.",
      valores: faixa(1, 6, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 leitor" : `${n} leitores`),
      foto(n) {
        const escapam = 20 * 0.4 ** n;
        return {
          texto: n === 1 ? "Sozinho, deixa passar 8." : n === 2 ? "O segundo leitor é o que mais ajuda." : "Cada leitor a mais ajuda menos que o anterior.",
          conta: [`20 × 0,4 multiplicado ${n === 1 ? "1 vez" : `${n} vezes`}`],
          barras: [barra("Escapam", escapam, 20, numero(escapam, n < 3 ? 1 : 2))],
          ys: [escapam],
        };
      },
    },
  });
})();
