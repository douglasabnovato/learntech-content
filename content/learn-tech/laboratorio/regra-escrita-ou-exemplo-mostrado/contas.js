// O corte que sai dos exemplos, a garrafa cheia e dois cortes que discordam. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const EXEMPLOS = [[24, "plástico"], [31, "plástico"], [45, "plástico"], [88, "plástico"], [120, "vidro"], [190, "vidro"], [230, "vidro"], [410, "vidro"]];
  const diz = (peso, corte) => (peso > corte ? "vidro" : "plástico");
  return motor({
    corte: {
      titulo: "Ache o corte",
      controle: "Corte: acima dele, o programa diz vidro",
      legenda: "Erros nos oito exemplos da Ivone. O fundo da curva é uma faixa, e não um ponto.",
      valores: [0, 24, 31, 45, 60, 88, 104, 119, 120, 150, 190, 230, 300, 410],
      inicio: 150,
      mostrar: (v) => `Corte em ${v} g`,
      foto(v) {
        const errados = EXEMPLOS.filter(([p, certo]) => diz(p, v) !== certo);
        const n = errados.length;
        const quem = errados[0]?.[1];
        return {
          texto: n === 0 ? "Acerta os oito. Qualquer corte de 88 a 119 faz o mesmo." : `${n === 1 ? `Erra 1: um item de ${quem}, de ${errados[0][0]} g.` : `Erra ${n}, todos de ${quem}.`} Tente um corte ${quem === "vidro" ? "menor" : "maior"}.`,
          conta: [`8 exemplos − ${n} erros = ${8 - n} acertos`].map((l) => inteira(l.replace("1 erros", "1 erro").replace("= 1 acertos", "= 1 acerto"))),
          barras: [barra("Acertos", 8 - n, 8, `${8 - n} de 8`), barra("Erros", n, 8, `${n} de 8`)],
          ys: [n],
        };
      },
    },
    garrafa: {
      titulo: "A garrafa que enche",
      controle: "Água dentro da garrafa de plástico, em gramas",
      legenda: "O peso sobe com a água. Tracejada: o corte de 150 g da regra escrita.",
      valores: faixa(0, 500, 20),
      inicio: 0,
      mostrar: (v) => `${v} g de água`,
      foto(v) {
        const peso = 40 + v;
        const errou = diz(peso, 150) === "vidro";
        return {
          texto: errou ? "A regra diz vidro, e a garrafa continua de plástico. Nenhum corte de peso resolve isto." : "A regra acerta: é leve e transparente. Ponha água e veja até quando.",
          conta: [`40 + ${v} = ${peso} g`, `${peso} g ${errou ? "passa de" : "não passa de"} 150 g`].map(inteira),
          barras: [barra("Peso medido", peso, 540, `${peso} g`), barra("Corte da regra", 150, 540, "150 g")],
          ys: [peso, 150],
        };
      },
    },
    novo: {
      titulo: "Dois cortes, um item novo",
      controle: "Peso de um item de plástico que ninguém tinha visto",
      legenda: "O peso do item novo. Tracejada: o corte do meio, 104 g.",
      valores: faixa(60, 128, 4),
      inicio: 80,
      mostrar: (v) => `Item de ${v} g`,
      foto(v) {
        const a = diz(v, 88), b = diz(v, 104);
        return {
          texto: a !== b ? "Os cortes discordam. O de 88 erra; o do meio, 104, tinha folga." : a === "plástico" ? "Os dois dizem plástico, e acertam. Aumente o peso." : "Os dois dizem vidro, e erram: a folga também acaba.",
          conta: [`corte 88: ${a}`, `corte 104: ${b}`],
          barras: [barra("Item novo", v, 128, `${v} g`), barra("Corte achado", 88, 128, "88 g"), barra("Corte do meio", 104, 128, "104 g")],
          ys: [v, 104],
        };
      },
    },
  });
})();
