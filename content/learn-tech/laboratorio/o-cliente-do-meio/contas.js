// Dez vendas de um dia, e uma delas muda de valor: o que acontece com cada resumo. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const OUTRAS = [8, 12, 15, 9, 14, 11, 18, 12, 11];
  const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
  function corte(v, p) {
    const f = [...v].sort((a, b) => a - b);
    const i = (f.length - 1) * p;
    const de = Math.floor(i);
    return f[de] + (i - de) * ((f[de + 1] ?? f[de]) - f[de]);
  }
  const desvio = (v) => Math.sqrt(v.reduce((s, x) => s + (x - media(v)) ** 2, 0) / (v.length - 1));
  const reais = (n) => `R$\u00a0${numero(n, 2)}`;
  const mostrar = (v) => `A maior venda foi de ${v} reais`;
  return motor({
    centro: {
      titulo: "Média ou mediana?",
      controle: "Valor da maior venda, em reais",
      legenda: "Linha cheia: a média, que sobe junto. Linha tracejada: a mediana, parada.",
      valores: faixa(20, 300, 5),
      inicio: 20,
      mostrar,
      foto(v) {
        const vendas = [...OUTRAS, v];
        const [a, b] = [media(vendas), corte(vendas, 0.5)];
        const acima = vendas.filter((x) => x > a).length;
        return {
          texto: `A média é ${reais(a)}. ${acima === 1 ? "Só 1 das 10 vendas passa dela" : `${acima} das 10 vendas passam dela`}.`,
          conta: [`média: ${vendas.reduce((s, x) => s + x, 0)} ÷ 10 = ${numero(a, 2)}`, `mediana: (12 + 12) ÷ 2 = ${b}`],
          barras: [barra("Média", a, 45, reais(a)), barra("Mediana", b, 45, reais(b))],
          ys: [a, b],
        };
      },
    },
    espalhamento: {
      titulo: "O espalhamento",
      controle: "Valor da maior venda, em reais",
      legenda: "Linha cheia: o desvio padrão. Linha tracejada: o intervalo entre quartis.",
      valores: faixa(20, 300, 5),
      inicio: 20,
      mostrar,
      foto(v) {
        const vendas = [...OUTRAS, v];
        const a = desvio(vendas);
        const [q1, q3] = [corte(vendas, 0.25), corte(vendas, 0.75)];
        return {
          texto: "Uma única venda muda muito o desvio. A metade central continua no mesmo lugar.",
          conta: [`desvio padrão = ${numero(a, 1)}`, `quartis: ${numero(q3, 2)} − ${numero(q1, 2)} = ${numero(q3 - q1, 2)}`],
          barras: [barra("Desvio padrão", a, 100, reais(a)), barra("Entre quartis", q3 - q1, 100, reais(q3 - q1))],
          ys: [a, q3 - q1],
        };
      },
    },
    alarme: {
      titulo: "O alarme do valor alto",
      controle: "Valor da maior venda, em reais",
      legenda: "Linha cheia: a venda. Linha tracejada: o limite do alarme.",
      valores: faixa(18, 40, 1),
      inicio: 18,
      mostrar,
      foto(v) {
        const vendas = [...OUTRAS, v];
        const [q1, q3] = [corte(vendas, 0.25), corte(vendas, 0.75)];
        const limite = q3 + 1.5 * (q3 - q1);
        return {
          texto: v > limite ? "O alarme toca. Ele não diz se é erro ou uma compra grande: alguém precisa conferir." : "O alarme não toca. O valor está dentro do limite.",
          conta: [`limite: ${numero(q3, 2)} + 1,5 × ${numero(q3 - q1, 2)}`, `limite = ${numero(limite, 2)}`],
          barras: [barra("A venda", v, 40, reais(v)), barra("Limite", limite, 40, reais(limite))],
          ys: [v, limite],
        };
      },
    },
  });
})();
