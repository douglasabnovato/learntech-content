// A média que esconde, as decisões de uma função, defeitos por tamanho e a medida que vira prêmio. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  return motor({
    media: {
      titulo: "A média que esconde",
      controle: "Dias do quinto conserto",
      legenda: "Dias por conserto. Linha cheia: a média. Tracejada: a mediana, que fica em 1.",
      valores: faixa(1, 31, 3),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "dia" : "dias"}`,
      foto(v) {
        const m = (4 + v) / 5;
        return { texto: v === 1 ? "Os cinco levaram 1 dia. A média descreve todos eles." : "Quatro saíram em 1 dia. Um só puxa a média, e ela não descreve nenhum dos cinco.", conta: [`(1 + 1 + 1 + 1 + ${v}) ÷ 5 = ${numero(m, 1)}`, "a do meio, em ordem: 1"].map(inteira), barras: [barra("Média", m, 31, numero(m, 1)), barra("Mediana", 1, 31, "1"), barra("Pior", v, 31, String(v))], ys: [m, 1] };
      },
    },
    decisoes: {
      titulo: "Contar os caminhos",
      controle: "Decisões dentro da função",
      legenda: "Complexidade da função. Tracejada: o limite sugerido, 10.",
      valores: faixa(0, 20, 1),
      inicio: 6,
      mostrar: (v) => `${v} ${v === 1 ? "decisão" : "decisões"}`,
      foto(v) {
        const c = v + 1;
        return { texto: c === 1 ? "Um caminho só: entra, faz e sai." : c <= 10 ? "Dentro do limite sugerido. O número também diz quantos testes planejar." : c <= 15 ? "Passou de 10. Já funcionou com equipe experiente e disposta a testar mais." : "Muitos caminhos para testar. Divida por assunto, e não só para baixar o número.", conta: [`${v} + 1 = ${c}`].map(inteira), barras: [barra("Função", c, 21, String(c)), barra("Limite", 10, 21, "10")], ys: [c, 10] };
      },
    },
    tamanho: {
      titulo: "Quem tem mais defeito?",
      controle: "Linhas do programa da equipe B",
      legenda: "Defeitos por mil linhas. Linha cheia: equipe B. Tracejada: equipe A, sempre 30.",
      valores: [100, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000],
      inicio: 1000,
      mostrar: (v) => `${numero(v)} linhas`,
      foto(v) {
        const b = (6 * 1000) / v;
        return { texto: b > 30 ? "O programa da B é pequeno para seis defeitos: ela tem o dobro da A." : b === 30 ? "Empate por tamanho: seis em 200 é o mesmo que três em 100." : "A B tem mais defeitos no total e menos por tamanho. Ainda assim, são tarefas diferentes.", conta: ["A: 3 ÷ 100 × 1.000 = 30", `B: 6 ÷ ${numero(v)} × 1.000 = ${numero(b, 1)}`].map(inteira), barras: [barra("B", b, 60, numero(b, 1)), barra("A", 30, 60, "30")], ys: [b, 30] };
      },
    },
    premio: {
      titulo: "O prêmio do mês",
      controle: "Consertos fechados no mês",
      legenda: "Consertos. Linha cheia: os fechados. Tracejada: os que não voltaram.",
      valores: faixa(10, 40, 2),
      inicio: 16,
      mostrar: (v) => `${v} fechados`,
      foto(v) {
        const bons = Math.min(v, 20);
        return { texto: v <= 20 ? "Neste ritmo há tempo de fazer direito: nenhum volta." : "O número do prêmio sobe, e os bem feitos não. A segunda medida denuncia.", conta: [`${v} fechados − ${v - bons} que voltaram = ${bons}`].map(inteira), barras: [barra("Fechados", v, 40, String(v)), barra("Não voltaram", bons, 40, String(bons))], ys: [v, bons] };
      },
    },
  });
})();
