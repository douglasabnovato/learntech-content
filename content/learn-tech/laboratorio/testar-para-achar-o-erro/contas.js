// A beirada: a conta da guarda, o teto, o dia cheio e o contador que enche. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const certa = (d) => (d >= 8 ? d - 7 : 0);
  const errada = (d) => (d > 8 ? d - 7 : 0);
  const reais = (n) => `R$ ${n}`;
  const dias = (v) => `${v} ${v === 1 ? "dia" : "dias"}`;
  return motor({
    beirada: {
      titulo: "O oitavo dia",
      controle: "Dias de guarda",
      legenda: "Cobrança em reais. Linha cheia: a regra certa. Tracejada: o programa com erro.",
      valores: faixa(0, 14, 1),
      inicio: 3,
      mostrar: dias,
      foto(v) {
        return { texto: v === 0 ? "O começo: nenhum dia de guarda. As duas contas concordam." : v < 7 ? "As duas contas concordam. Mais um caso comum, e nenhum erro à vista." : v === 7 ? "O último dia de graça. As duas ainda concordam." : v === 8 ? "Aqui! A regra cobra R$ 1, e o programa não cobra nada." : "Voltaram a concordar. Quem testou só daqui para a frente não viu o erro.", conta: [`certa, com >= 8: ${v >= 8 ? "cobra" : "de graça"}`, `com erro, com > 8: ${v > 8 ? "cobra" : "de graça"}`], barras: [barra("Certo", certa(v), 7, reais(certa(v))), barra("Saiu", errada(v), 7, reais(errada(v)))], ys: [certa(v), errada(v)] };
      },
    },
    teto: {
      titulo: "O teto de R$ 20",
      controle: "Dias de guarda",
      legenda: "Cobrança em reais. Linha cheia: com teto. Tracejada: sem teto.",
      valores: faixa(22, 36, 1),
      inicio: 24,
      mostrar: dias,
      foto(v) {
        const c = Math.min(certa(v), 20);
        return { texto: v < 27 ? "Abaixo do teto, ele não aparece. Este caso não testa nada de novo." : v === 27 ? "O primeiro dia em que a conta chega a R$ 20. Com ou sem teto, dá igual." : v === 28 ? "O primeiro dia em que o teto segura a conta. É este que prova que ele existe." : "O teto segue segurando. Depois do 28, os casos dizem a mesma coisa.", conta: [`${v} − 7 = ${certa(v)}`, `o menor entre ${certa(v)} e 20: ${c}`].map(inteira), barras: [barra("Com teto", c, 29, reais(c)), barra("Sem teto", certa(v), 29, reais(certa(v)))], ys: [c, certa(v)] };
      },
    },
    vagas: {
      titulo: "O quinto do dia",
      controle: "Pessoas que tentam marcar no dia",
      legenda: "Consertos aceitos. Linha cheia: o limite certo, 4. Tracejada: o programa com erro.",
      valores: faixa(0, 8, 1),
      inicio: 2,
      mostrar: (v) => `${v} ${v === 1 ? "tentativa" : "tentativas"}`,
      foto(v) {
        const [a, b] = [Math.min(v, 4), Math.min(v, 5)];
        return { texto: v === 0 ? "Ninguém tentou ainda." : v < 4 ? "Ainda cabe. As duas versões aceitam todo mundo." : v === 4 ? "O último que cabe. As duas ainda concordam." : v === 5 ? "O quinto entrou, e não podia. É a partir daqui que o erro aparece." : "O erro continua lá: o dia ficou com cinco, e o limite é quatro.", conta: ["certo: recusa se já há 4", "com erro: recusa se já há mais de 4"], barras: [barra("Certo", a, 5, String(a)), barra("Saiu", b, 5, String(b))], ys: [a, b] };
      },
    },
    contador: {
      titulo: "O contador que enche",
      controle: "Tamanho do contador, em bits",
      legenda: "Dias até encher, contando centésimos de segundo, com um bit guardado para o sinal.",
      valores: faixa(24, 32, 1),
      inicio: 24,
      mostrar: (v) => `${v} bits`,
      foto(v) {
        const d = 2 ** (v - 1) / 100 / 86400;
        return { texto: v < 32 ? "Cada bit a mais dobra o tempo. Um teste de uma tarde não chega na beirada." : "Dá 248 dias e meio, quase igual ao aviso do avião. O documento não diz o tamanho.", conta: [`2^${v - 1} ÷ 100 = ${numero(2 ** (v - 1) / 100, 2)} segundos`, `÷ 86.400 ≈ ${numero(d, 2)} dias`], barras: [barra("Até encher", d, 249, numero(d, 1))], ys: [d] };
      },
    },
  });
})();
