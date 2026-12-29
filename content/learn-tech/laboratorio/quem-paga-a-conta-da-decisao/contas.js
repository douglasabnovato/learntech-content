// A tinta barata com o custo inteiro, e um aplicativo que passa o trabalho para o cliente. Sem tela.
globalThis.Contas = (() => {
  const { numero, barra, motor } = Regua;
  const reais = (n) => `R$ ${numero(Math.round(n * 100) / 100, Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2)}`;
  const compara = (b) => (b === 640 ? "Empate: as duas custam o mesmo por mês." : b < 640 ? `A barata custa menos, por ${reais(640 - b)} por mês.` : `A barata custa mais, por ${reais(b - 640)} por mês.`);
  const duas = (b, max) => [barra("Tinta barata", b, max, reais(b)), barra("Tinta atual", 640, max, "R$ 640")];
  return motor({
    meses: {
      titulo: "Em quanto tempo se paga?",
      controle: "Meses para dividir o exaustor",
      legenda: "A tinta barata tem cheiro forte e pede um exaustor de R$ 2.400. Linha cheia: barata. Tracejada: atual. Valores inventados.",
      valores: [6, 8, 10, 12, 15, 20, 24, 30], inicio: 24,
      mostrar: (m) => `${m} meses`,
      foto(m) { const b = 480 + 2400 / m; return { texto: compara(b), conta: [`exaustor: 2.400 ÷ ${m} = ${numero(2400 / m)}`, `tinta 300 + descarte 180 + exaustor ${numero(2400 / m)} = ${numero(b)}`], barras: duas(b, 880), ys: [b, 640] }; },
    },
    descarte: {
      titulo: "E se o descarte subir?",
      controle: "Descarte da tinta barata, por mês",
      legenda: "O exaustor foi dividido em 24 meses. Linha cheia: tinta barata. Tracejada: atual. Valores inventados.",
      valores: [120, 140, 160, 180, 200, 220, 240, 260, 280, 300], inicio: 180,
      mostrar: reais,
      foto(d) { const b = 400 + d; return { texto: compara(b), conta: [`barata: tinta 300 + descarte ${d} + exaustor 100 = ${b}`, "atual: tinta 600 + descarte 40 = 640"], barras: duas(b, 700), ys: [b, 640] }; },
    },
    quem: {
      titulo: "Quem poupa e quem paga",
      controle: "Minutos a mais para cada cliente",
      legenda: "Um aplicativo troca 100 atendimentos de 5 minutos por um formulário. Linha cheia: o tempo dos clientes. Tracejada: o da empresa. Tudo inventado.",
      valores: [0, 1, 2, 3, 4, 5, 6, 8, 10], inicio: 2,
      mostrar: (m) => `${m} min`,
      foto(m) { const c = 100 * m; return { texto: c === 0 ? "A empresa poupa 500 minutos, e ninguém paga por isso." : c < 500 ? `Somando todos, ainda se poupa. Mas quem ganha é a empresa, e quem paga é o cliente.` : c === 500 ? "Ninguém poupou nada: o trabalho só mudou de mãos." : `Somando todos, gasta-se mais que antes. No relatório da empresa, aparece só a economia.`, conta: ["empresa: 100 atendimentos × 5 = 500", `clientes: 100 × ${m} = ${numero(c)}`], barras: [barra("A empresa poupa", 500, 1000, "500 min"), barra("Os clientes gastam", c, 1000, `${numero(c)} min`)], ys: [c, 500] }; },
    },
  });
})();
