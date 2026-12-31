// Muitas moedas, dez dados e uma pesquisa. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  // Distância média até a metade, em n moedas (n par): n/2 vezes a chance de dar exatamente metade.
  const distancia = (n) => {
    let meio = 1;
    for (let i = 1; i <= n / 2; i++) meio *= (2 * i - 1) / (2 * i);
    return (n / 2) * meio;
  };
  // Chance exata de cada soma de dez dados.
  let dez = { 0: 1 };
  for (let i = 0; i < 10; i++) {
    const nova = {};
    for (const [s, p] of Object.entries(dez)) for (const f of faixa(1, 6, 1)) nova[Number(s) + f] = (nova[Number(s) + f] ?? 0) + p / 6;
    dez = nova;
  }
  const VARIANCIA = (10 * 35) / 12;
  // Perto de zero, o arredondamento esconderia que a chance existe.
  const pouco = (p) => (p < 0.0001 ? "menos de 0,01%" : parte(p, 2));
  const curva = (s) => Math.exp(-((s - 35) ** 2) / (2 * VARIANCIA)) / Math.sqrt(2 * Math.PI * VARIANCIA);

  return motor({
    moedas: {
      titulo: "A conta e a parte",
      controle: "Moedas jogadas",
      legenda: "Distância até a metade. Linha cheia: em caras. Tracejada: em % do total.",
      valores: faixa(100, 5000, 100),
      inicio: 100,
      mostrar: (n) => `${numero(n)} moedas`,
      foto(n) {
        const d = distancia(n);
        return {
          texto: n === 100 ? "É a distância média, e não a de uma vez só." : "Em caras, a distância cresce. Em parte do total, encolhe. Ninguém compensou nada.",
          conta: [`metade: ${numero(n / 2)} caras`, `distância média: ${numero(d, 1)} caras`, `em parte: ${parte(d / n, 2)}`],
          barras: [barra("Em caras", d, 30, numero(d, 1)), barra("Em parte", (100 * d) / n, 30, parte(d / n, 2))],
          ys: [d, (100 * d) / n],
        };
      },
    },
    dados: {
      titulo: "A soma de dez dados",
      controle: "Soma",
      legenda: "Linha cheia: chance exata. Linha tracejada: a curva normal.",
      valores: faixa(10, 60, 1),
      inicio: 20,
      mostrar: (s) => `Soma ${s}`,
      foto(s) {
        const p = dez[s];
        return {
          texto: s === 35 ? "O meio é o mais comum, e a curva quase encosta." : Math.abs(s - 35) > 15 ? "Nas pontas, quase nunca. São poucos os jeitos de somar isso." : "Um dado é achatado. A soma de dez já desenha um sino.",
          conta: [`exata: ${pouco(p)}`, `pela curva: ${pouco(curva(s))}`],
          barras: [barra("Exata", p, 0.1, pouco(p).replace("menos de", "<")), barra("Pela curva", curva(s), 0.1, pouco(curva(s)).replace("menos de", "<"))],
          ys: [100 * p, 100 * curva(s)],
        };
      },
    },
    pesquisa: {
      titulo: "52% disseram sim",
      controle: "Pessoas sorteadas",
      legenda: "Linha cheia: o começo do intervalo. Linha tracejada: metade, ou 50%.",
      valores: faixa(100, 4000, 100),
      inicio: 100,
      mostrar: (n) => `${numero(n)} pessoas`,
      foto(n) {
        const m = 98 / Math.sqrt(n);
        const acima = 52 - m > 50;
        return {
          texto: n === 2400 ? "Por um triz: o começo do intervalo encosta em 50%, sem passar." : acima ? "O intervalo inteiro passa de 50%. É um bom sinal de maioria." : "Cabe menos de 50% no intervalo. Ainda não dá para dizer maioria.",
          conta: [`margem: ${numero(m, 1)} pontos`, `de ${numero(52 - m, 1)}% a ${numero(52 + m, 1)}%`],
          barras: [barra("Margem", m, 10, numero(m, 1)), barra("Acima de 50%", acima ? 1 : 0, 1, acima ? "sim" : "não")],
          ys: [52 - m, 50],
        };
      },
    },
  });
})();
