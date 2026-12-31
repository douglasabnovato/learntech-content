// O custo das três saídas pelo número de pessoas e pelos meses, e o peso do suporte na nota. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  const SAIDAS = [
    ["Assinar", 2000, (pessoas) => 40 * pessoas],
    ["Adaptar", 9000, () => 500],
    ["Fazer", 30000, () => 900],
  ];
  const custos = (pessoas, meses) => SAIDAS.map(([, entrada, porMes]) => entrada + porMes(pessoas) * meses);
  const reais = (n) => `R$ ${numero(n)}`;
  const barras = (valores, maximo, escrever) => valores.map((v, i) => barra(SAIDAS[i][0], v, maximo, escrever(v)));

  function meses(titulo, pessoas, texto) {
    const maximo = Math.max(...custos(pessoas, 36));
    return {
      titulo,
      controle: "Meses de uso",
      legenda: "Custo somado. Linha cheia: assinar. Tracejada: adaptar.",
      valores: faixa(0, 36, 1),
      inicio: 0,
      mostrar: (n) => (n === 0 ? "No primeiro dia" : n === 1 ? "1 mês" : `${n} meses`),
      foto(n) {
        const c = custos(pessoas, n);
        return {
          texto: texto(n, c),
          conta: [`assinar: 2.000 + ${pessoas} × 40 × ${n} = ${numero(c[0])}`],
          barras: barras(c, maximo, reais),
          ys: c.slice(0, 2),
        };
      },
    };
  }

  return motor({
    pessoas: {
      titulo: "Quantos seremos?",
      controle: "Pessoas",
      legenda: "Custo em 36 meses. Linha cheia: assinar. Tracejada: adaptar.",
      valores: faixa(5, 60, 1),
      inicio: 10,
      mostrar: (n) => `${n} pessoas`,
      foto(n) {
        const c = custos(n, 36);
        return {
          texto: c[0] < c[1] ? "Em três anos, assinar sai mais barato." : "Em três anos, adaptar sai mais barato.",
          conta: [`assinar: 2.000 + ${n} × 40 × 36 = ${numero(c[0])}`],
          barras: barras(c, custos(60, 36)[0], reais),
          ys: c.slice(0, 2),
        };
      },
    },
    dez: meses("Com 10 pessoas, mês a mês", 10, () => "Assinar é o mais barato em qualquer mês. Aqui, nunca vale trocar."),
    sessenta: meses("Com 60 pessoas, mês a mês", 60, (n, [a, b, c]) =>
      a < b ? "Por enquanto, assinar é o mais barato." : a < c ? "Adaptar já é o mais barato. Fazer ainda não alcançou assinar." : "Assinar virou a saída mais cara das três.",
    ),
    peso: {
      titulo: "O peso do suporte",
      controle: "Peso do suporte",
      legenda: "Nota total. Linha cheia: assinar. Tracejada: fazer.",
      valores: faixa(0, 8, 1),
      inicio: 2,
      mostrar: (n) => `Peso ${n}`,
      foto(n) {
        // Notas em: nosso jeito, sair com os dados, suporte e facilidade.
        const NOTAS = [
          [3, 2, 5, 5],
          [4, 5, 2, 3],
          [5, 5, 1, 4],
        ];
        const total = (peso) => NOTAS.map((notas) => [4, 3, peso, 1].reduce((s, p, i) => s + p * notas[i], 0));
        const t = total(n);
        const melhor = Math.max(...t);
        const venceram = SAIDAS.filter((_, i) => t[i] === melhor).map(([nome]) => nome.toLowerCase());
        return {
          texto:
            (venceram.length > 1 ? `Empate entre ${venceram.join(" e ")}.` : `Ganha ${venceram[0]}.`) +
            (n === 2 ? " É o peso do capítulo." : " Só o peso mudou, e nenhuma nota."),
          conta: [`assinar: 4 × 3 + 3 × 2 + ${n} × 5 + 1 × 5 = ${t[0]}`],
          barras: barras(t, Math.max(...total(8)), String),
          ys: [t[0], t[2]],
        };
      },
    },
  });
})();
