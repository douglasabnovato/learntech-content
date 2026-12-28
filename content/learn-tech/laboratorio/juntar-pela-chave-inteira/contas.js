// Dez reservas e oito voos: quantas linhas saem da junção? Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // Número, dia e hora. A ordem das reservas é a dos voos no tempo.
  const voos = ["10|1|08", "20|1|10", "10|1|18", "10|2|08", "30|2|21", "10|3|08", "50|4|23", "40|5|09"].map((v) => v.split("|"));
  const reservas = ["10|1|08", "10|1|08", "10|1|08", "20|1|10", "10|1|18", "10|2|08", "30|2|21", "30|2|21", "10|3|08", "40|5|09"].map((r) => r.split("|"));
  const pares = (r, colunas) => voos.filter((v) => r.slice(0, colunas).every((x, i) => x === v[i])).length;
  const linhas = (colunas, ate = reservas.length) => reservas.slice(0, ate).reduce((t, r) => t + pares(r, colunas), 0);

  const condicoes = [
    ["Nenhuma", 0, "Sem condição, cada reserva casa com todos os voos: 10 × 8."],
    ["Só o número", 1, "As seis reservas do voo 10 casam, cada uma, com os quatro voos 10."],
    ["Número e dia", 2, "Quase. No dia 1º há dois voos 10, e quatro reservas saem dobradas."],
    ["Mais a hora", 3, "A chave inteira: uma linha para cada reserva, como se esperava."],
  ].map(([nome, colunas, texto]) => ({ nome, colunas, texto, n: linhas(colunas) }));

  return motor({
    condicao: {
      titulo: "A condição que falta",
      controle: "Condição da junção",
      legenda: "Uma barra por condição, com o número de linhas. Linha tracejada: as 10 que se esperam.",
      valores: faixa(0, condicoes.length - 1, 1),
      inicio: 0,
      mostrar: (v) => condicoes[v].nome,
      foto(v) {
        const c = condicoes[v];
        return {
          texto: c.texto,
          conta: [c.colunas ? `ON ${["numero", "dia", "hora"].slice(0, c.colunas).join(", ")}` : "sem ON", `${c.n} − 10 = ${c.n - 10} linhas a mais`],
          barras: [barra("Linhas", c.n, 80, String(c.n)), barra("Esperadas", 10, 80, "10")],
          lista: { itens: condicoes.map(({ nome, n }) => ({ rotulo: nome, n })), maximo: 80, corte: 10 },
        };
      },
    },
    reservas: {
      titulo: "De onde vêm as 28 linhas",
      controle: "Reservas já juntadas",
      legenda: "Linha cheia: juntando só pelo número. Linha tracejada: pela chave inteira.",
      valores: faixa(0, reservas.length, 1),
      inicio: 0,
      mostrar: (n) => (n === 1 ? "1 reserva" : `${n} reservas`),
      foto(n) {
        const r = reservas[n - 1];
        const p = r ? pares(r, 1) : 0;
        return {
          texto: !r ? "Ainda não há nenhuma linha." : p > 1 ? "Esta é de um voo 10, e há quatro voos 10 na semana. Saem 4 linhas." : `Só há um voo ${r[0]}. Sai 1 linha, e por sorte está certo.`,
          conta: [r ? `esta reserva: voo ${r[0]}, dia ${r[1]}` : "nenhuma reserva ainda", `só pelo número: ${linhas(1, n)} linhas`],
          barras: [barra("Só o número", linhas(1, n), 28, String(linhas(1, n))), barra("Chave inteira", linhas(3, n), 28, String(linhas(3, n)))],
          ys: [linhas(1, n), linhas(3, n)],
        };
      },
    },
    lugares: {
      titulo: "O avião de 4 lugares que virou 16",
      controle: "Reservas no voo",
      legenda: "Linha cheia: a soma dos lugares depois da junção. Linha tracejada: os lugares do avião.",
      valores: faixa(1, 4, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 reserva" : `${n} reservas`),
      foto(n) {
        return {
          texto: n === 1 ? "Uma reserva, uma linha: a soma acerta, e ninguém desconfia." : `Os 4 lugares se repetem em cada reserva. A soma diz ${4 * n}.`,
          conta: [`SUM(lugares) = ${n} × 4 = ${4 * n}`, "MAX(lugares) = 4"],
          barras: [barra("Somando", 4 * n, 16, String(4 * n)), barra("De verdade", 4, 16, "4")],
          ys: [4 * n, 4],
        };
      },
    },
    juntos: {
      titulo: "Quem viajou com quem",
      controle: "Passageiros no voo",
      legenda: "Linha cheia: a tabela com ela mesma, sem cuidado. Linha tracejada: com a.id < b.id.",
      valores: faixa(1, 20, 1),
      inicio: 3,
      mostrar: (n) => (n === 1 ? "1 passageiro" : `${n} passageiros`),
      foto(n) {
        const par = (n * (n - 1)) / 2;
        return {
          texto: n === 1 ? "Sozinho, ainda sai uma linha: a pessoa com ela mesma." : `Sem o sinal de menor, ${n} linhas são a pessoa com ela mesma, e cada par sai duas vezes.`,
          conta: [`sem cuidado: ${n} × ${n} = ${n * n}`, `pares: ${n} × ${n - 1} ÷ 2 = ${par}`],
          barras: [barra("Sem cuidado", n * n, 400, numero(n * n)), barra("Pares", par, 400, numero(par))],
          ys: [n * n, par],
        };
      },
    },
  });
})();
