// A média de marcar uma resposta, conforme a certeza e o desconto por erro. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const n2 = (n) => numero(n, 2);
  // Cada regra usa as casas em que a conta fecha: duas quando o erro tira 1, três quando tira 0,25.
  const foto = (c, desconto) => {
    const n = (x) => numero(x, desconto === 1 ? 2 : 3), ganho = c, perda = (1 - c) * desconto, m = ganho - perda, zero = Math.abs(m) < 1e-9;
    return { texto: zero ? "Em média, marcar dá o mesmo que deixar em branco: zero." : m > 0 ? `Em média, marcar ganha ${n(m)} ponto. Em branco, zero.` : `Em média, marcar perde ${n(-m)} ponto. Em branco, zero.`,
      conta: [`ganho: ${n2(c)} × 1 = ${n(ganho)}`, `perda: ${n2(1 - c)} × ${numero(desconto, desconto % 1 ? 2 : 0)} = ${n(perda)}`, `média: ${n(ganho)} − ${n(perda)} = ${zero ? "0" : n(m)}`],
      barras: [barra("Ganho esperado", ganho, 1, n(ganho)), barra("Perda esperada", perda, 1, n(perda))], ys: [zero ? 0 : m, 0] };
  };
  return motor({
    inteiro: {
      titulo: "O erro tira 1 ponto",
      controle: "Quanta certeza você tem",
      legenda: "Linha cheia: a média de marcar. Tracejada: em branco, zero. O acerto vale 1, e o erro tira 1.",
      valores: faixa(0, 100, 10), inicio: 30,
      mostrar: (p) => `${p}%`,
      foto: (p) => foto(p / 100, 1),
    },
    quarto: {
      titulo: "O erro tira um quarto",
      controle: "Quanta certeza você tem",
      legenda: "Linha cheia: a média de marcar. Tracejada: em branco, zero. O acerto vale 1, e o erro tira 0,25.",
      valores: faixa(0, 100, 10), inicio: 30,
      mostrar: (p) => `${p}%`,
      foto: (p) => foto(p / 100, 0.25),
    },
    eliminar: {
      titulo: "Eliminar já ajuda?",
      controle: "Opções eliminadas, de cinco",
      legenda: "Cinco opções, uma certa, e o erro tira 0,25. Você chuta entre as que sobram. Linha cheia: a média. Tracejada: em branco.",
      valores: [0, 1, 2, 3, 4], inicio: 0,
      mostrar: (k) => (k === 1 ? "1 eliminada" : `${k} eliminadas`),
      foto(k) {
        const f = foto(1 / (5 - k), 0.25), fala = ["No escuro, a média é zero: nem ganha, nem perde.", "Uma opção a menos, e o chute já passa de zero.", "Restam três. Saber só o que está errado também vale ponto.", "Entre duas, a média sobe bastante. Ainda se erra metade das vezes.", "Sobrou uma. Se as quatro saíram com razão, não é mais chute."][k];
        // Em frações, a conta fecha sem arredondar no meio.
        const conta = [["chance de acerto: 1/5", "perda: 4/5 × 1/4 = 1/5", "média: 1/5 − 1/5 = 0"], ["chance de acerto: 1/4", "perda: 3/4 × 1/4 = 3/16", "média: 1/4 − 3/16 = 1/16 ≈ 0,06"], ["chance de acerto: 1/3", "perda: 2/3 × 1/4 = 1/6", "média: 1/3 − 1/6 = 1/6 ≈ 0,17"], ["chance de acerto: 1/2", "perda: 1/2 × 1/4 = 1/8", "média: 1/2 − 1/8 = 3/8 ≈ 0,38"], ["chance de acerto: 1", "perda: 0 × 1/4 = 0", "média: 1 − 0 = 1"]][k];
        const c = 1 / (5 - k), perda = (1 - c) / 4, mostra = (x) => `${Math.abs(x * 100 - Math.round(x * 100)) < 1e-9 ? "" : "≈ "}${n2(x)}`;
        return { ...f, texto: fala, conta, barras: [barra("Ganho esperado", c, 1, mostra(c)), barra("Perda esperada", perda, 1, mostra(perda))] };
      },
    },
  });
})();
