// Um concurso inventado, com duas regras: metade dos pontos e nenhuma matéria zerada. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const pontos = (n) => `${numero(n)} ${n === 1 ? "ponto" : "pontos"}`;
  return motor({
    zero: {
      titulo: "A matéria esquecida",
      controle: "Acertos em Legislação, de 5",
      legenda: "Linha cheia: pontos da Íris. Tracejada: o mínimo de 30. A queda por zerar não aparece na linha: está na regra.",
      valores: faixa(0, 5, 1), inicio: 0,
      mostrar: (n) => `${n} de 5`,
      foto(n) { const t = 45 + 2 * n; return { texto: n === 0 ? "Tem 45 pontos, 15 acima do mínimo. E está fora: zerou uma matéria." : n === 1 ? "Um acerto muda tudo: 47 pontos, nenhuma matéria zerada. Segue no concurso." : `${pontos(t)}. Segue, como já seguia com um acerto só.`, conta: ["as outras três matérias = 45", `Legislação: ${n} × 2 = ${2 * n}`, `total: 45 + ${2 * n} = ${t}`], barras: [barra("Pontos da Íris", t, 60, `${t} de 60`), barra("Mínimo", 30, 60, "30 de 60")], ys: [t, 30] }; },
    },
    metade: {
      titulo: "A metade dos pontos",
      controle: "Acertos em Informática, de 15",
      legenda: "Linha cheia: pontos do Caio. Tracejada: o mínimo de 30. As outras matérias somam 9, e nenhuma está zerada.",
      valores: faixa(0, 15, 1), inicio: 6,
      mostrar: (n) => `${n} de 15`,
      foto(n) { const t = 9 + 2 * n; return { texto: n === 0 ? "Fora pelas duas regras: zerou Informática e não chegou a 30." : t < 30 ? `Nenhuma matéria zerada, mas ${30 - t === 1 ? "falta 1 ponto" : `faltam ${30 - t} pontos`} para a metade.` : `Passou da metade e não zerou nada. Segue no concurso.`, conta: ["as outras três matérias = 9", `Informática: ${n} × 2 = ${2 * n}`, `total: 9 + ${2 * n} = ${t}`], barras: [barra("Pontos do Caio", t, 60, `${t} de 60`), barra("Mínimo", 30, 60, "30 de 60")], ys: [t, 30] }; },
    },
    peso: {
      titulo: "O peso mudou",
      controle: "Peso de Informática",
      legenda: "Em outro treino, a Íris acertou 12 de Informática, e o Caio, 8. Linha cheia: Íris. Tracejada: Caio. Uma correção do edital pode mudar o peso.",
      valores: [1, 2, 3, 4], inicio: 2,
      mostrar: (p) => `peso ${p}`,
      foto(p) { const a = 14 + 12 * p, b = 24 + 8 * p; return { texto: a > b ? `A Íris fica ${a - b} pontos à frente. As respostas são as mesmas: mudou a regra.` : `O Caio fica ${b - a} pontos à frente, por causa das outras matérias.`, conta: [`Íris: 14 + 12 × ${p} = ${a}`, `Caio: 24 + 8 × ${p} = ${b}`], barras: [barra("Íris", a, 65, pontos(a)), barra("Caio", b, 65, pontos(b))], ys: [a, b] }; },
    },
  });
})();
