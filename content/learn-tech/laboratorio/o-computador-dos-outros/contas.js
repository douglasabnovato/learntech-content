// Comprar ou alugar: pelas horas, pelos meses e pelo dia da estreia. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const reais = (n) => `R$ ${numero(n)}`;
  return motor({
    horas: {
      titulo: "Quantas horas por mês?",
      controle: "Horas ligada em cada mês",
      legenda: "Reais em 36 meses. Cheia: comprar. Tracejada: alugar.",
      valores: [60, 100, 200, 300, 400, 500, 600, 730],
      inicio: 60,
      mostrar: (v) => `${v} horas`,
      foto(v) {
        const [compra, aluga] = [9000 + 250 * 36, 36 * v];
        return {
          texto: v <= 200 ? "Uso curto ou irregular: alugar custa bem menos." : aluga < compra ? "Alugar ainda custa menos, mas a diferença encolhe a cada hora." : aluga === compra ? "Aqui os dois jeitos empatam. Quem promete ficar ganha desconto, e o empate muda." : "Ligada quase sempre, por anos: a este preço, comprar custa menos.",
          conta: [`comprar: 9.000 + 250 × 36 = ${numero(compra)}`, `alugar: ${v} horas × 36 meses = ${numero(aluga)}`].map(inteira),
          barras: [barra("Comprar", compra, 26280, reais(compra)), barra("Alugar", aluga, 26280, reais(aluga))],
          ys: [compra, aluga],
        };
      },
    },
    meses: {
      titulo: "Por quanto tempo?",
      controle: "Meses, com a máquina sempre ligada",
      legenda: "Reais gastos até ali. Cheia: comprar. Tracejada: alugar.",
      valores: faixa(1, 36, 1),
      inicio: 6,
      mostrar: (v) => `${v} ${v === 1 ? "mês" : "meses"}`,
      foto(v) {
        const [compra, aluga] = [9000 + 250 * v, 730 * v];
        return {
          texto: aluga < compra ? "Quem comprou ainda não recuperou os 9.000 da entrada." : "Daqui em diante, comprar já saiu mais barato. Mas quem acertou esse prazo de antemão?",
          conta: [`comprar: 9.000 + 250 × ${v} = ${numero(compra)}`, `alugar: 730 × ${v} = ${numero(aluga)}`].map(inteira),
          barras: [barra("Comprar", compra, 26280, reais(compra)), barra("Alugar", aluga, 26280, reais(aluga))],
          ys: [compra, aluga],
        };
      },
    },
    estreia: {
      titulo: "O dia da estreia",
      controle: "Máquinas no dia mais cheio",
      legenda: "Reais por mês. Cheia: comprar para o dia cheio. Tracejada: alugar uma sempre e o resto por 3 horas.",
      valores: faixa(1, 10, 1),
      inicio: 3,
      mostrar: (v) => `${v} ${v === 1 ? "máquina" : "máquinas"}`,
      foto(v) {
        const [compra, aluga] = [500 * v, 730 + 3 * (v - 1)];
        return {
          texto: v === 1 ? "Sem dia cheio, a elasticidade não ajuda, e comprar custa menos." : "Quem compra para o dia cheio paga por ele o mês todo. Quem aluga devolve o resto no mesmo dia.",
          conta: [`comprar: 500 × ${v} = ${numero(compra)}`, `alugar: 730 + 3 horas × ${v - 1} = ${numero(aluga)}`].map(inteira),
          barras: [barra("Comprar", compra, 5000, reais(compra)), barra("Alugar", aluga, 5000, reais(aluga))],
          ys: [compra, aluga],
        };
      },
    },
  });
})();
