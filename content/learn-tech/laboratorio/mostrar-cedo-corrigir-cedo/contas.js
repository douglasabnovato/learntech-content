// Quantas vezes mostrar, o item que entra, a dívida técnica e o tempo que se paga. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  return motor({
    voltas: {
      titulo: "Quantas vezes mostrar?",
      controle: "Vezes que a pessoa vê, em 12 semanas",
      legenda: "Linha cheia: refazer, 10 horas por semana de espera. Linha tracejada: mostrar, 2 horas por vez.",
      valores: [1, 2, 3, 4, 6, 12],
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "vez" : "vezes"}`,
      foto(v) {
        const semanas = 12 / v;
        const refazer = 10 * semanas;
        return {
          texto: v === 1 ? "Mostrou só no fim: o engano da primeira semana cresceu por doze semanas." : v === 12 ? "Toda semana, o engano dura pouco. Mas mostrar também gasta: a soma ficou maior que a de 6 vezes." : "O engano só aparece quando alguém vê. Mostrando antes, há menos para refazer.",
          conta: [`12 ÷ ${v} = ${semanas} ${semanas === 1 ? "semana" : "semanas"} até alguém ver`, `10 × ${semanas} + 2 × ${v} = ${refazer + 2 * v} horas`].map(inteira),
          barras: [barra("Refazer", refazer, 120, `${refazer} h`), barra("Mostrar", 2 * v, 120, `${2 * v} h`)],
          ys: [refazer, 2 * v],
        };
      },
    },
    entra: {
      titulo: "Se um entra, outro sai",
      controle: "Tamanho do pedido novo, em horas",
      legenda: "Uma volta de 20 horas. Linha cheia: o que estava combinado e fica. Linha tracejada: o pedido novo.",
      valores: faixa(0, 20, 4),
      inicio: 0,
      mostrar: (v) => `${v} ${v === 1 ? "hora" : "horas"}`,
      foto(v) {
        return {
          texto: v === 0 ? "A volta tem 20 horas, todas combinadas. Chega um pedido novo." : v === 20 ? "O pedido novo tomou a volta inteira. Isso é outra volta: ponha-o na lista." : "O prazo não estica. O que saiu volta para a lista, à vista de quem pediu.",
          conta: [`20 − ${v} = ${20 - v} horas para o combinado`].map(inteira),
          barras: [barra("Combinado", 20 - v, 20, `${20 - v} h`), barra("Pedido novo", v, 20, `${v} h`)],
          ys: [20 - v, v],
        };
      },
    },
    divida: {
      titulo: "A dívida cobra juros",
      controle: "Voltas já feitas",
      legenda: "Horas somadas. Linha cheia: sem arrumar, cada volta custa 3 horas a mais. Linha tracejada: 10 de trabalho e 2 de arrumação.",
      valores: faixa(1, 6, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "volta" : "voltas"}`,
      foto(v) {
        const voltas = Array.from({ length: v }, (_, i) => 10 + 3 * i);
        const sem = voltas.reduce((a, b) => a + b, 0);
        const com = 12 * v;
        return {
          texto: v < 3 ? "No começo, não arrumar parece ganhar tempo. A conta ainda não chegou." : v === 3 ? "Na terceira volta, a soma de quem não arrumou já é maior." : "Mexer em código confuso demora mais a cada volta, e a diferença cresce.",
          conta: [v === 1 ? "10 h sem arrumar" : `${voltas.join("+")} = ${sem} h sem arrumar`, `12 × ${v} = ${com} h arrumando`].map(inteira),
          barras: [barra("Sem arrumar", sem, 105, `${sem} h`), barra("Arrumando", com, 105, `${com} h`)],
          ys: [sem, com],
        };
      },
    },
    paga: {
      titulo: "Quando se paga?",
      controle: "Sábados de uso",
      legenda: "Horas. Linha cheia: o que as buscas curtas já economizaram. Linha tracejada: as 18 horas gastas para fazer.",
      valores: faixa(0, 28, 4),
      inicio: 0,
      mostrar: (v) => `${v} sábados`,
      foto(v) {
        const ganho = (54 * v) / 60;
        return {
          texto: v === 0 ? "São 6 buscas por sábado. Cada uma caiu de 10 minutos para 1: são 54 minutos ganhos." : ganho < 18 ? "Ainda não se pagou. Uma volta menor se pagaria antes." : v === 20 ? "Vinte sábados: o tempo ganho iguala o gasto. Daqui em diante, é lucro." : "Já se pagou. O ganho continua enquanto as pessoas usarem.",
          conta: [`54 × ${v} ÷ 60 = ${numero(ganho, Number.isInteger(ganho) ? 0 : 1)} h ganhas`].map(inteira),
          barras: [barra("Ganho", ganho, 25.2, `${numero(ganho, Number.isInteger(ganho) ? 0 : 1)} h`), barra("Gasto", 18, 25.2, "18 h")],
          ys: [ganho, 18],
        };
      },
    },
  });
})();
