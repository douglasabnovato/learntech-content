// O acordo além da sorte, a nota com "não se aplica" e o tempo da lista. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // Quadro de duas pessoas: as duas sim, só A, só B, as duas não.
  const acordo = (sim, soA, soB, nao) => {
    const n = sim + soA + soB + nao;
    const [a, b] = [(sim + soA) / n, (sim + soB) / n];
    const [visto, sorte] = [(sim + nao) / n, a * b + (1 - a) * (1 - b)];
    return { visto, sorte, kappa: (visto - sorte) / (1 - sorte) };
  };
  return motor({
    discordar: {
      titulo: "Consertar as perguntas",
      controle: "Perguntas em que as duas discordam",
      legenda: "De 0 a 1. Linha cheia: o kappa. Tracejada: o acordo, sem descontar a sorte.",
      valores: faixa(0, 6, 1),
      inicio: 6,
      mostrar: (v) => `${v} de 20`,
      foto(v) {
        const r = acordo(12, v - Math.floor(v / 4), Math.floor(v / 4), 8 - v);
        return { texto: v === 0 ? "Acordo total. Confira se elas responderam mesmo separadas." : r.kappa >= 0.75 ? "Poucas discordâncias: a lista já funciona na mão de outra pessoa." : r.kappa >= 0.4 ? "O acordo parece alto, mas uma boa parte dele viria até no acaso." : `Concordam em ${20 - v} de 20, e boa parte disso a sorte já daria.`, conta: [`acordo ${numero(r.visto, 2)}, sorte ${numero(r.sorte, 2)}`, `(${numero(r.visto, 3)} − ${numero(r.sorte, 3)}) ÷ ${numero(1 - r.sorte, 3)} ≈ ${numero(r.kappa, 2)}`].map(inteira), barras: [barra("Kappa", r.kappa, 1, numero(r.kappa, 2)), barra("Acordo", r.visto, 1, numero(r.visto, 2))], ys: [r.kappa, r.visto] };
      },
    },
    sorte: {
      titulo: "Quando quase tudo é sim",
      controle: "Respostas “sim” de cada pessoa",
      legenda: "Em %. Linha cheia: o que a sorte daria. Tracejada: o acordo, sempre 90.",
      valores: faixa(50, 95, 5),
      inicio: 50,
      mostrar: (v) => `${v}%`,
      foto(v) {
        const s = (v * v + (100 - v) * (100 - v)) / 100;
        const k = (90 - s) / (100 - s);
        return { texto: v < 75 ? "A sorte daria perto da metade. Os 90% de acordo ainda dizem alguma coisa." : v < 95 ? "Quanto mais “sim”, mais a sorte concorda sozinha. O mesmo 90% vale menos." : "A sorte já daria mais que 90%. O número não informa: olhe as discordâncias.", conta: [`sorte ≈ ${numero(s, 1)}%`, `kappa: (90 − ${numero(s, 1)}) ÷ ${numero(100 - s, 1)} ≈ ${k < 0 ? "−" : ""}${numero(Math.abs(k), 2)}`].map(inteira), barras: [barra("Sorte", s, 100, `${numero(s, 1)}%`), barra("Acordo", 90, 100, "90%")], ys: [s, 90] };
      },
    },
    nota: {
      titulo: "O que não se aplica",
      controle: "Perguntas que não se aplicam",
      legenda: "Nota da tela, em %. Linha cheia: a conta certa. Tracejada: dividindo por todas.",
      valores: faixa(0, 10, 1),
      inicio: 0,
      mostrar: (v) => `${v} ${v === 1 ? "pergunta" : "perguntas"}`,
      foto(v) {
        const [certa, errada] = [1400 / 17, 1400 / (17 + v)];
        return { texto: v === 0 ? "Todas se aplicam: as duas contas dão a mesma nota." : v < 6 ? "Dividir por todas castiga a tela por não ter o que ela não precisa." : "A mesma tela, com os mesmos três defeitos, parece bem pior.", conta: [`certa: 14 ÷ 17 ≈ ${numero(certa, 0)}%`, `errada: 14 ÷ ${17 + v} ≈ ${numero(errada, 0)}%`].map(inteira), barras: [barra("Certa", certa, 100, `${numero(certa, 0)}%`), barra("Errada", errada, 100, `${numero(errada, 0)}%`)], ys: [certa, errada] };
      },
    },
    lista: {
      titulo: "Que tamanho de lista?",
      controle: "Perguntas na lista",
      legenda: "Horas de uma pessoa para 60 telas. Tracejada: uma semana de trabalho, 40 horas.",
      valores: faixa(5, 100, 5),
      inicio: 15,
      mostrar: (v) => `${v} perguntas`,
      foto(v) {
        const horas = v / 2;
        return { texto: v <= 30 ? "Cabe em dois dias, e sobra tempo para testar com gente." : v < 60 ? "Ainda cabe, mas toma uma boa parte da semana." : v < 80 ? "Ainda cabe, e toma quase todo o tempo do teste com gente." : v === 80 ? "Ocupa a semana inteira. Não sobra tempo para mais nada." : "Já não cabe. E ninguém lê com cuidado a pergunta de número setenta.", conta: [`60 telas × ${v} × meio minuto = ${numero(horas, 1)} h`].map(inteira), barras: [barra("Lista", horas, 50, `${numero(horas, 1)} h`), barra("Semana", 40, 50, "40 h")], ys: [horas, 40] };
      },
    },
  });
})();
