// O preço do pastel, o custo que muda, a folga em volta do melhor preço e o eixo que engana. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const casas = (n) => (Number.isInteger(n) ? 0 : 2);
  const reais = (n) => `${n < 0 ? "−" : ""}R$ ${numero(Math.abs(n), casas(n))}`;
  const lucro = (p, custo = 2) => (p - custo) * (100 - 10 * p);
  return motor({
    preco: {
      titulo: "A que preço vender?",
      controle: "Preço do pastel, que custa R$ 2",
      legenda: "Lucro em reais. Tracejada: o zero, onde ficam as raízes.",
      valores: faixa(1, 11, 0.5),
      inicio: 3,
      mostrar: (v) => reais(v),
      foto(v) {
        const l = lucro(v), vendas = 100 - 10 * v;
        return {
          texto: v < 2 ? "Vende abaixo do custo: quanto mais vende, mais perde." : v === 2 ? "Raiz: cada pastel só paga o próprio custo." : v < 6 ? "A linha sobe: um pouco mais caro ainda ajuda." : v === 6 ? "Máximo: o melhor preço é R$ 6, e o lucro, R$ 160." : v < 10 ? "A linha desce: o preço espanta mais do que rende." : v === 10 ? "Outra raiz: ninguém compra." : "A fórmula vende pastéis negativos. Ela já saiu do mundo real.",
          conta: [`(${numero(v, casas(v))} − 2) × ${numero(vendas)} = ${numero(l, casas(l))}`].map(inteira),
          barras: [barra("Vendas", vendas, 100, numero(vendas)), barra("Lucro", l, 160, reais(l))],
          ys: [l, 0],
        };
      },
    },
    custo: {
      titulo: "O recheio subiu",
      controle: "Quanto custa fazer um pastel",
      legenda: "Maior lucro possível, em reais, com aquele custo.",
      valores: faixa(0, 10, 1),
      inicio: 2,
      mostrar: (v) => `Custo de ${reais(v)}`,
      foto(v) {
        const melhor = (v + 10) / 2, l = lucro(melhor, v);
        return {
          texto: v === 10 ? "As duas raízes se juntaram: não há preço que dê lucro." : v === 0 ? "Sem custo, as raízes são 0 e 10, e o melhor preço é R$ 5." : `Raízes: ${v} e 10. O melhor preço fica no meio delas.`,
          conta: [`melhor preço: (${v} + 10) ÷ 2 = ${numero(melhor, casas(melhor))}`].map(inteira),
          barras: [barra("Melhor preço", melhor, 10, reais(melhor)), barra("Lucro nele", l, 250, reais(l))],
          ys: [l],
        };
      },
    },
    folga: {
      titulo: "Perto do ideal",
      controle: "Distância máxima até o preço de R$ 6",
      legenda: "O menor lucro dentro do intervalo, em reais.",
      valores: faixa(0, 4, 0.5),
      inicio: 1,
      mostrar: (v) => `Até ${reais(v)} de distância`,
      foto(v) {
        const pior = lucro(6 + v);
        return {
          texto: v === 0 ? "Distância zero: só o próprio R$ 6 serve." : v === 4 ? "O intervalo chegou às raízes. Nas pontas, o lucro é zero." : `Todo preço de ${numero(6 - v, casas(v))} a ${numero(6 + v, casas(v))} serve, com as pontas.`,
          conta: [v === 0 ? "|p − 6| ≤ 0" : `|p − 6| ≤ ${numero(v, casas(v))}`, v === 0 ? "p = 6" : `[${numero(6 - v, casas(v))}; ${numero(6 + v, casas(v))}]`],
          barras: [barra("Tamanho", 2 * v, 8, numero(2 * v)), barra("Menor lucro", pior, 160, reais(pior))],
          ys: [pior],
        };
      },
    },
    eixo: {
      titulo: "O eixo que engana",
      controle: "Número em que o eixo começa",
      legenda: "Tamanho da barra de sábado para cada 100 da barra de domingo. As vendas não mudam.",
      valores: faixa(0, 80, 10),
      inicio: 0,
      mostrar: (v) => `Eixo começa em ${v}`,
      foto(v) {
        const s = (100 * (90 - v)) / (100 - v);
        return {
          texto: v === 0 ? "Sábado vendeu 90, e domingo, 100. As barras dizem o mesmo que os números." : v === 80 ? "Sábado parece a metade de domingo. A diferença continua sendo de 10 pastéis." : "As mesmas vendas, e a barra de sábado encolhe diante da outra.",
          conta: [`(90 − ${v}) ÷ (100 − ${v}) ${Number.isInteger(Math.round(s * 1e6) / 1e6) ? "=" : "≈"} ${numero(s)}%`].map(inteira),
          barras: [barra("Sábado: 90", 90 - v, 100 - v, `${numero(s)}%`), barra("Domingo: 100", 1, 1, "100%")],
          ys: [s],
        };
      },
    },
  });
})();
