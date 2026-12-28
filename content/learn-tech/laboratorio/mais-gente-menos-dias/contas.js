// As contas das costureiras: relação direta, inversa, nenhuma e o limite das máquinas. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const curto = (n) => numero(n, Math.abs(n - Math.round(n)) < 1e-9 ? 0 : 1);
  const emDias = (n) => `${curto(n)} ${n === 1 ? "dia" : "dias"}`;
  const costureiras = (v) => `${v} ${v === 1 ? "costureira" : "costureiras"}`;
  return motor({
    inversa: {
      titulo: "Inversa: gente e dias",
      controle: "Costureiras",
      legenda: "Linha cheia: dias, que caem depressa e depois devagar.",
      valores: faixa(1, 20, 1),
      inicio: 6,
      mostrar: costureiras,
      foto(v) {
        const dias = 60 / v;
        const texto = v === 1 ? "Sozinha, leva 60 dias. A segunda costureira corta esse prazo pela metade." : `A última que chegou poupou ${emDias(60 / (v - 1) - dias)}. Cada nova ajuda menos que a anterior.`;
        return {
          texto,
          conta: ["costureiras × dias = 60", `${v} × ${curto(dias)} ${Number.isInteger(dias * 10) ? "=" : "≈"} 60`],
          barras: [barra("Dias", dias, 60, emDias(dias))],
          ys: [dias],
        };
      },
    },
    direta: {
      titulo: "Direta: peças e tecido",
      controle: "Uniformes",
      legenda: "Linha cheia: metros de tecido.",
      valores: faixa(10, 120, 10),
      inicio: 60,
      mostrar: (v) => `${v} uniformes`,
      foto(v) {
        const metros = 1.5 * v;
        return {
          texto: `São ${numero(metros)} metros. Cada 10 uniformes a mais pedem sempre os mesmos 15 metros.`,
          conta: ["metros ÷ uniformes = 1,5", `${numero(metros)} ÷ ${v} = 1,5`],
          barras: [barra("Tecido", metros, 180, `${numero(metros)} metros`)],
          ys: [metros],
        };
      },
    },
    nenhuma: {
      titulo: "Nenhuma: músicos e valsa",
      controle: "Músicos",
      legenda: "Linha cheia: duração da valsa.",
      valores: faixa(10, 60, 5),
      inicio: 10,
      mostrar: (v) => `${v} músicos`,
      foto: (v) => ({
        texto: `Com ${v} músicos, a valsa dura os mesmos 4 minutos. Aqui não há regra de três.`,
        conta: ["duração = 4 minutos", "o número de músicos não entra na conta"],
        barras: [barra("Duração", 4, 8, "4 minutos")],
        ys: [4],
      }),
    },
    maquinas: {
      titulo: "O limite: só 6 máquinas",
      controle: "Costureiras",
      legenda: "Linha cheia: dias com 6 máquinas. Linha tracejada: dias que a regra promete.",
      valores: faixa(1, 20, 1),
      inicio: 4,
      mostrar: costureiras,
      foto(v) {
        const regra = 60 / v;
        const real = 60 / Math.min(v, 6);
        const parada = v - 6;
        return {
          texto: v < 6 ? "Há máquina para todas: a regra acerta." : v === 6 ? "Todas as máquinas estão ocupadas. É o último ponto em que a regra acerta." : `${parada === 1 ? "1 costureira espera" : `${parada} costureiras esperam`} máquina. O prazo não sai dos 10 dias.`,
          conta: [`a regra: 60 ÷ ${v} ${Number.isInteger(regra * 10) ? "=" : "≈"} ${curto(regra)}`, `com 6 máquinas: 60 ÷ ${Math.min(v, 6)} = ${curto(real)}`],
          barras: [barra("A regra promete", regra, 60, emDias(regra)), barra("Com 6 máquinas", real, 60, emDias(real))],
          ys: [real, regra],
        };
      },
    },
  });
})();
