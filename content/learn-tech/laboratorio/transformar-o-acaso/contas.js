// Área de um quadrado sorteado, fábrica de esperas e o maior de dois dados. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  return motor({
    area: {
      titulo: "O lado e a área",
      controle: "Lado",
      legenda: "Linha cheia: a área. Linha tracejada: o lado.",
      valores: faixa(0, 1, 0.05),
      inicio: 0,
      mostrar: (x) => `Lado ${numero(x, 2)}`,
      foto: (x) => ({
        texto: x === 0.5 ? "Metade dos lados cai até aqui, e a área ainda é 1/4." : x < 0.5 ? "Lados pequenos dão áreas ainda menores. Elas se amontoam perto do zero." : "Os lados maiores se espalham pelas áreas que sobram.",
        conta: [`área: ${numero(x * x, 4)}`, `sorteios até aqui: ${parte(x, 0)}`],
        barras: [barra("Sorteios", x, 1, parte(x, 0)), barra("Área", x * x, 1, numero(x * x, 4))],
        ys: [x * x, x],
      }),
    },
    fabrica: {
      titulo: "Fabricar uma espera",
      controle: "Número sorteado",
      legenda: "A espera que sai de cada número sorteado, com média de 10 minutos.",
      valores: faixa(0, 0.95, 0.05),
      inicio: 0,
      mostrar: (u) => `Sorteio ${numero(u, 2)}`,
      foto(u) {
        const espera = -10 * Math.log(1 - u);
        return {
          texto: u < 0.5 ? "Metade dos sorteios vira espera de menos de 7 minutos." : u < 0.9 ? "A curva começa a subir depressa." : "Poucos sorteios viram as esperas longas.",
          conta: [`−10 × ln(${numero(1 - u, 2)})`, `espera: ${numero(espera, 1)} min`],
          barras: [barra("Sorteio", u, 1, numero(u, 2)), barra("Espera", espera, 30, `${numero(espera, 1)} min`)],
          ys: [espera],
        };
      },
    },
    maior: {
      titulo: "O maior de dois dados",
      controle: "Maior valor",
      legenda: "Quantos dos 36 pares têm cada valor como o maior.",
      valores: faixa(1, 6, 1),
      inicio: 1,
      mostrar: (m) => `Maior é ${m}`,
      foto: (m) => ({
        texto: m === 1 ? "Só se os dois forem 1." : m === 6 ? "O 6 é o mais comum, embora cada dado seja justo." : `Os dois até ${m}, menos os dois até ${m - 1}.`,
        conta: [`${m * m} − ${(m - 1) ** 2} = ${2 * m - 1}`, `${2 * m - 1} em 36 = ${parte((2 * m - 1) / 36)}`],
        barras: [barra("Pares", 2 * m - 1, 36, `${2 * m - 1} de 36`), barra("Até este valor", m * m, 36, `${m * m} de 36`)],
        ys: [2 * m - 1],
      }),
    },
  });
})();
