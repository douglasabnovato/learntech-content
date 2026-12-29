// O desvio: linhas de ônibus, tarefas somadas e o pior caso. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  // Área da curva normal além de z desvios, dos dois lados, somando fatias.
  const fora = (z) => {
    const n = 400;
    const h = z / n;
    const f = (x) => Math.exp((-x * x) / 2);
    const soma = faixa(1, n - 1, 1).reduce((s, i) => s + (i % 2 ? 4 : 2) * f(i * h), f(0) + f(z));
    return 1 - (2 * soma * h) / 3 / Math.sqrt(2 * Math.PI);
  };
  const casas = (p) => (p < 0.001 ? 4 : p < 0.1 ? 2 : 1);

  return motor({
    onibus: {
      titulo: "A média é 10, e o resto?",
      controle: "Balanço da linha",
      legenda: "Linha cheia: com quanto tempo sair. Linha tracejada: a média, que não muda.",
      valores: faixa(0, 10, 1),
      inicio: 0,
      mostrar: (d) => (d === 0 ? "Sempre 10 min" : `${10 - d} ou ${10 + d} min`),
      foto: (d) => ({
        texto: d === 0 ? "Sem balanço, a média diz tudo." : "Meio a meio. A média é a mesma, e a folga cresce com o balanço.",
        conta: [`média: 10 min`, `variância: ${d * d}`, `desvio: ${d} min`],
        barras: [barra("Média", 10, 20, "10 min"), barra("Desvio", d, 20, `${d} min`), barra("Sair antes", 10 + d, 20, `${10 + d} min`)],
        ys: [10 + d, 10],
      }),
    },
    tarefas: {
      titulo: "Somar tarefas",
      controle: "Tarefas",
      legenda: "Linha cheia: desvio se são independentes. Linha tracejada: se atrasam juntas.",
      valores: faixa(1, 100, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 tarefa" : `${n} tarefas`),
      foto: (n) => ({
        texto: n === 1 ? "Uma tarefa, com desvio de 1 hora." : "Independentes, uns atrasos compensam outros. Juntas, nada compensa.",
        conta: [`independentes: √${n} = ${numero(Math.sqrt(n), 1)} h`, `juntas: ${n} h`],
        barras: [barra("Independentes", Math.sqrt(n), 100, `${numero(Math.sqrt(n), 1)} h`), barra("Atrasam juntas", n, 100, `${n} h`)],
        ys: [Math.sqrt(n), n],
      }),
    },
    longe: {
      titulo: "Longe da média",
      controle: "Desvios",
      legenda: "Linha cheia: o máximo possível. Linha tracejada: na curva normal.",
      valores: faixa(1, 5, 0.5),
      inicio: 1,
      mostrar: (k) => (k === 1 ? "1 desvio ou mais" : `${numero(k, k % 1 ? 1 : 0)} desvios ou mais`),
      foto(k) {
        const teto = 1 / (k * k);
        const p = fora(k);
        return {
          texto: k === 1 ? "Com 1 desvio, a garantia não diz nada: o máximo é tudo." : "O máximo vale para qualquer formato. A normal fica bem abaixo dele.",
          conta: [`máximo: ${parte(teto)}`, `na normal: ${parte(p, casas(p))}`],
          barras: [barra("No máximo", teto, 1, parte(teto)), barra("Na normal", p, 1, parte(p, casas(p)))],
          ys: [100 * teto, 100 * p],
        };
      },
    },
  });
})();
