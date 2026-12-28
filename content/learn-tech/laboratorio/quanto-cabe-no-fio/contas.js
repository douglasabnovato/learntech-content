// O limite do fio, a força que rende pouco, os decibéis e a conta do contrato. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const limite = (milHertz, vezes) => milHertz * Math.log2(1 + vezes);
  const mil = (n) => `${numero(n, 1)} mil`;
  return motor({
    faixa: {
      titulo: "A faixa do meio",
      controle: "Largura de banda, em mil hertz",
      legenda: "Limite, em mil bits por segundo. Cheia: sinal 100 vezes o ruído. Tracejada: 10 vezes.",
      valores: faixa(1, 8, 1),
      inicio: 4,
      mostrar: (v) => `${v} mil hertz`,
      foto(v) {
        const [limpo, sujo] = [limite(v, 100), limite(v, 10)];
        return {
          texto: v === 4 ? "É o telefone antigo do capítulo. Dobre a faixa e veja o limite." : v === 8 ? "O dobro de 4 mil hertz deu o dobro do limite, se o ruído não crescer junto." : "O limite anda junto com a faixa. Com dez vezes mais ruído, sobra perto da metade.",
          conta: [`pouco ruído: ${v} × log₂(101) ≈ ${numero(limpo, 1)}`, `muito ruído: ${v} × log₂(11) ≈ ${numero(sujo, 1)}`].map(inteira),
          barras: [barra("Pouco ruído", limpo, 54, mil(limpo)), barra("Muito ruído", sujo, 54, mil(sujo))],
          ys: [limpo, sujo],
        };
      },
    },
    forca: {
      titulo: "Gritar ajuda pouco",
      controle: "Quantas vezes o sinal é maior que o ruído",
      legenda: "Com 4 mil hertz. Cheia: limite, em mil bits por segundo. Tracejada: sinal sobre o ruído.",
      valores: [1, 3, 7, 15, 31, 63, 127],
      inicio: 15,
      mostrar: (v) => `${v} ${v === 1 ? "vez" : "vezes"}`,
      foto(v) {
        const bits = Math.log2(1 + v);
        return {
          texto: v === 1 ? "Sinal e ruído iguais, e ainda passa alguma coisa." : "A cada ponto, o sinal mais que dobra, e o limite só ganha 4 mil bits.",
          conta: [`log₂(1 + ${v}) = ${bits}`, `4 × ${bits} = ${4 * bits} mil`].map(inteira),
          barras: [barra("Limite", 4 * bits, 28, `${4 * bits} mil`), barra("Sinal", v, 127, `${v} ×`)],
          ys: [4 * bits, v],
        };
      },
    },
    decibeis: {
      titulo: "Decibéis se somam",
      controle: "Perda no caminho",
      legenda: "Em porcentagem da potência. Cheia: o que sobra. Tracejada: o que se perdeu.",
      valores: [0, 3, 6, 10, 13, 20, 23],
      inicio: 0,
      mostrar: (v) => `${v} dB`,
      foto(v) {
        const sobra = 100 * 10 ** (-v / 10);
        const FRASES = { 0: "Nada se perdeu. Mova a régua e veja a potência sumir.", 3: "A cada 3 decibéis, cai mais ou menos à metade.", 6: "Seis são três mais três: metade da metade.", 10: "Uma parede tirou 10. Sobra um décimo.", 13: "Dez mais três: um décimo, e depois a metade.", 20: "Dez mais dez: um décimo de um décimo.", 23: "Uma parede tira 10, a distância tira 13. Somando: 23. E o rádio ainda pode funcionar." };
        return {
          texto: FRASES[v],
          conta: [`100% ÷ 10^(${v} ÷ 10) ${v % 10 ? "≈" : "="} ${numero(sobra, 1)}%`].map(inteira),
          barras: [barra("Sobra", sobra, 100, `${numero(sobra, 1)}%`), barra("Perdeu", 100 - sobra, 100, `${numero(100 - sobra, 1)}%`)],
          ys: [sobra, 100 - sobra],
        };
      },
    },
    contrato: {
      titulo: "Megabit não é megabyte",
      controle: "Velocidade do contrato, em megabits por segundo",
      legenda: "Tempo, em segundos, para um arquivo de 250 megabytes. Cheia: o certo. Tracejada: para quem esquece o 8.",
      valores: [40, 100, 200, 500],
      inicio: 100,
      mostrar: (v) => `${v} megabits`,
      foto(v) {
        const [certo, errado] = [2000 / v, 250 / v];
        return {
          texto: `São ${numero(v / 8, 1)} megabytes por segundo, no melhor caso. Quem esquece o 8 conta com um tempo oito vezes menor.`,
          conta: [`250 megabytes × 8 = 2.000 megabits`, `2.000 ÷ ${v} = ${numero(certo, 1)} segundos`].map(inteira),
          barras: [barra("O certo", certo, 50, `${numero(certo, 1)} s`), barra("Sem o 8", errado, 50, `${numero(errado, 2)} s`)],
          ys: [certo, errado],
        };
      },
    },
  });
})();
