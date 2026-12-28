// As contas da tuba e dos juros. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const reais = (n) => `${numero(n, 2)} reais`;
  // A dívida depois de cada pagamento, do mês 0 ao fim.
  function dividas(valor, parcela, meses, taxa) {
    const lista = [valor];
    for (let i = 0; i < meses; i++) lista.push(lista[i] * (1 + taxa / 100) - parcela);
    return lista;
  }
  function quitar(parcela) {
    let divida = 1000;
    let total = 0;
    for (let mes = 1; mes <= 600; mes++) {
      divida *= 1.1;
      const paga = Math.min(parcela, divida);
      divida -= paga;
      total += paga;
      if (divida < 0.005) return { mes, total };
    }
    return null;
  }
  return motor({
    taxa: {
      titulo: "A taxa escondida na tuba",
      controle: "Palpite de taxa por mês",
      legenda: "Linha cheia: dívida que sobra depois da décima parcela. A taxa certa é onde ela chega a zero.",
      valores: faixa(0, 5, 0.1),
      inicio: 1.5,
      mostrar: (v) => `${numero(v, 1)}% ao mês`,
      foto(v) {
        const d = dividas(6000, 690, 10, v);
        const fim = d[10];
        const texto = Math.abs(fim) < 30 ? "Quase zero: a taxa certa está aqui perto. São 2,63% ao mês." : fim < 0 ? `Neste palpite, a dívida acaba antes, e ${numero(-fim)} reais são pagos à toa. A taxa da loja é maior.` : `Neste palpite, ainda faltam ${numero(fim)} reais no fim. A taxa da loja é menor.`;
        return {
          texto,
          conta: ["dívida nova = dívida + juros − 690", `no 1º mês: 6.000 + ${numero(60 * v)} − 690 = ${numero(d[1])}`].map(inteira),
          barras: [0, 2, 4, 6, 8, 10].map((m) => barra(m === 0 ? "No começo" : `Depois de ${m} parcelas`, d[m], 6000, reais(d[m]))),
          ys: [fim],
        };
      },
    },
    juros: {
      titulo: "Simples ou compostos?",
      controle: "Tempo, com 1.000 reais a 5% ao mês",
      legenda: "Linha cheia: compostos, que sobem cada vez mais depressa. Linha tracejada: simples, em linha reta.",
      valores: faixa(0, 48, 1),
      inicio: 2,
      mostrar: (v) => `${v} ${v === 1 ? "mês" : "meses"}`,
      foto(v) {
        const simples = 1000 + 50 * v;
        const compostos = 1000 * 1.05 ** v;
        const doMes = v ? 1000 * 1.05 ** (v - 1) * 0.05 : 0;
        return {
          texto: v === 0 ? "No começo, os dois são iguais." : v === 1 ? "No primeiro mês, ainda não há juro do juro: os dois são iguais." : `Neste mês, o simples somou 50 reais, e o composto, ${numero(doMes, 2)}. A diferença já é de ${numero(compostos - simples, 2)}.`,
          conta: [`simples: 1.000 × (1 + 0,05 × ${v}) = ${numero(simples)}`, `compostos: 1.000 × 1,05 elevado a ${v} = ${numero(compostos, 2)}`].map(inteira),
          barras: [barra("Simples", simples, 10500, reais(simples)), barra("Compostos", compostos, 10500, reais(compostos))],
          ys: [compostos, simples],
        };
      },
    },
    parcela: {
      titulo: "A dívida que não acaba",
      controle: "Pagamento por mês, numa dívida de 1.000 a 10%",
      legenda: "Linha cheia: total pago. Com 90 e 100 reais por mês, a dívida não acaba, e a linha não existe.",
      valores: faixa(90, 300, 10),
      inicio: 100,
      mostrar: (v) => `${v} reais por mês`,
      foto(v) {
        const q = quitar(v);
        const texto = v < 100 ? "Não cobre nem o juro do primeiro mês, que é 100. A dívida cresce todo mês." : v === 100 ? "Paga só o juro. A dívida fica em 1.000 para sempre." : `Acaba em ${q.mes} meses, e o total pago é ${numero(q.total)}.${v === 110 ? " Só 10 reais a mais, e agora ela tem fim." : ""}`;
        return {
          texto,
          conta: ["juro do 1º mês: 10% de 1.000 = 100", `${v} − 100 = ${numero(v - 100)}: a dívida ${v < 100 ? "sobe" : v === 100 ? "não muda" : "desce"}`].map(inteira),
          barras: q ? [barra("Meses até acabar", q.mes, 26, String(q.mes)), barra("Total pago", q.total, 2800, reais(q.total))] : [barra("Meses até acabar", 0, 26, "nunca"), barra("Total pago", 0, 2800, "sem fim")],
          ys: [q ? q.total : null],
        };
      },
    },
  });
})();
