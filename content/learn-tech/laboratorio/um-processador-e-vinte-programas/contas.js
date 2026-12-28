// Três programas e um processador: o revezamento é feito instante a instante. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const nomes = ["A", "B", "C"];
  const precisa = { A: 5, B: 2, C: 3 };

  // Quem roda em cada instante, e quando cada um começa e termina.
  function revezar(ordem, fatia) {
    const fila = ordem.map((nome) => ({ nome, falta: precisa[nome] }));
    const quem = [];
    const [comeco, fim] = [{}, {}];
    while (fila.length) {
      const p = fila.shift();
      comeco[p.nome] ??= quem.length;
      for (let i = 0; i < fatia && p.falta > 0; i++, p.falta--) quem.push(p.nome);
      if (p.falta > 0) fila.push(p);
      else fim[p.nome] = quem.length;
    }
    return { quem, comeco, fim };
  }
  const ms = (f) => numero(f, Number.isInteger(f) ? 0 : 1);
  const soma = (o) => nomes.reduce((s, n) => s + o[n], 0);
  const dois = revezar(nomes, 2);
  const ordens = ["BCA", "CBA", "BAC", "CAB", "ABC", "ACB"].map((o) => ({ nome: [...o].join(", "), ...revezar([...o], 5) }));

  return motor({
    vez: {
      titulo: "De quem é a vez?",
      controle: "Instante",
      legenda: "1 é quem está com o processador. Uma casa por instante, com fatias de 2.",
      valores: faixa(1, 10, 1),
      inicio: 1,
      mostrar: (t) => `Instante ${t}`,
      foto(t) {
        const agora = dois.quem[t - 1];
        const feito = dois.quem.slice(0, t).filter((n) => n === agora).length;
        const falta = precisa[agora] - feito;
        return {
          texto: falta === 0 ? `${agora} termina aqui.` : `É a vez de ${agora}. ${falta === 1 ? "Falta 1" : `Faltam ${falta}`} para terminar.`,
          conta: [`${agora}: feitos ${feito} de ${precisa[agora]}`],
          barras: nomes.map((n) => barra(n, n === agora ? 1 : 0, 1, n === agora ? "sim" : "não")),
          grade: {
            regras: nomes.map((rotulo) => ({ rotulo, casas: dois.quem.map((q) => Number(q === rotulo)) })),
            separa: dois.quem.map(() => false),
          },
        };
      },
    },
    fatia: {
      titulo: "O tamanho da fatia",
      controle: "Fatia de cada vez",
      legenda: "Linha cheia: quanto C espera para começar. Linha tracejada: média de quando os três terminam.",
      valores: faixa(1, 5, 1),
      inicio: 2,
      mostrar: (f) => `Fatia de ${f}`,
      foto(f) {
        const r = revezar(nomes, f);
        const media = soma(r.fim) / 3;
        return {
          texto: f === 5 ? "Todos cabem na primeira fatia. É o mesmo que um de cada vez." : f === 1 ? "C responde logo. Mas são muitas trocas, e cada uma custa." : `C começa depois de ${r.comeco.C}. O trabalho total continua sendo 10.`,
          conta: [`C começa em ${r.comeco.C}`, `(${nomes.map((n) => r.fim[n]).join(" + ")}) ÷ 3 = ${numero(media, 2)}`],
          barras: [barra("C espera", r.comeco.C, 10, String(r.comeco.C)), barra("Média do fim", media, 10, numero(media, 2))],
          ys: [r.comeco.C, media],
        };
      },
    },
    troca: {
      titulo: "O preço de trocar",
      controle: "Tamanho da fatia, em ms",
      legenda: "Parte do tempo em que o processador trabalha de verdade. A troca de 0,2 ms é inventada.",
      valores: [0.2, 0.4, 0.6, 0.8, 1, 2, 3, 4, 5, 6, 8, 10],
      inicio: 1,
      mostrar: (f) => `${ms(f)} ms`,
      foto(f) {
        const util = (100 * f) / (f + 0.2);
        return {
          texto: f === 0.2 ? "Metade do tempo vai embora trocando." : util < 90 ? "Fatia pequena demais: a troca pesa." : "A troca quase não pesa. Fatia maior já ganha pouco.",
          conta: [`${ms(f)} ÷ (${ms(f)} + 0,2)`],
          barras: [barra("Trabalhando", util, 100, `${Math.round(util)}%`), barra("Trocando", 100 - util, 100, `${100 - Math.round(util)}%`)],
          ys: [util],
        };
      },
    },
    ordem: {
      titulo: "Quem vai primeiro?",
      controle: "Ordem, sem revezar",
      legenda: "Soma dos três términos. A linha tracejada marca a menor, 17. A leva 5, B leva 2, C leva 3.",
      valores: faixa(0, 5, 1),
      inicio: 4,
      mostrar: (i) => ordens[i].nome,
      foto(i) {
        const { nome, fim } = ordens[i];
        const total = soma(fim);
        const partes = nome.split(", ").map((n) => fim[n]);
        return {
          texto: i === 0 ? "Do mais curto para o mais longo: é a menor espera." : nome.startsWith("A") ? "O mais longo na frente faz os outros dois esperarem." : "O trabalho é o mesmo. Só a espera mudou.",
          conta: [`${partes.join(" + ")} = ${total}`, `média: ${numero(total / 3, 2)}`],
          barras: [barra("Soma", total, 23, String(total))],
          lista: { itens: ordens.map((o) => ({ rotulo: o.nome, n: soma(o.fim) })), maximo: 23, corte: 17 },
        };
      },
    },
  });
})();
