// O caixa do plano, mês a mês. Dinheiro em centavos inteiros. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const guardado = 8392000;
  const margem = 2344788;
  const saida = 1414000;
  const semVenda = 2;
  const meses = 24;
  const inteiro = (c) => numero(c / 100, 2);
  const curto = (c) => (c < 0 ? `−R$ ${numero(-c / 100)}` : `R$ ${numero(c / 100)}`);

  function andar({ parte = 100, ateAMeta = 10, corte = 0 }) {
    const saldos = [guardado];
    for (let mes = 1; mes <= meses; mes++) {
      const subida = Math.min(1, Math.max(0, mes - semVenda) / ateAMeta);
      saldos.push(saldos[mes - 1] + Math.round((margem * parte * subida) / 100) - (saida - corte));
    }
    const pior = Math.min(...saldos.slice(1));
    return { saldos, pior, mesDoPior: saldos.indexOf(pior, 1), acaba: saldos.findIndex((s) => s < 0) };
  }
  const fim = ({ acaba, mesDoPior }) => (acaba > 0 ? `O dinheiro acaba no mês ${acaba}.` : `O dinheiro aguenta. O fundo do vale é o mês ${mesDoPior}.`);

  const [cheio, parcial] = [andar({}), andar({ parte: 60 })];
  const partes = [100, 80, 70, 60, 50, 30];
  const cenarios = partes.map((parte) => ({ parte, ...andar({ parte }) }));
  const itensCenarios = cenarios.map(({ parte, acaba }) => ({ rotulo: `${parte}% da meta`, n: acaba > 0 ? acaba - 1 : meses }));

  return motor({
    vale: {
      titulo: "O vale, mês a mês",
      controle: "Mês",
      legenda: "O dinheiro no caixa. Linha cheia: 100% da meta. Linha tracejada: 60%. A linha reta é o zero.",
      valores: faixa(0, meses, 1),
      inicio: 8,
      mostrar: (m) => (m ? `Mês ${m}` : "Antes de começar"),
      foto(m) {
        const [a, b] = [cheio.saldos[m], parcial.saldos[m]];
        const texto = !m
          ? "É o que sobrou depois das compras iniciais."
          : m <= semVenda
            ? "Ainda não há venda, e as contas já chegam."
            : m === cheio.mesDoPior
              ? "Com 100%, este é o fundo do vale. Daqui em diante, o caixa sobe."
              : b >= 0
                ? "As vendas subiram, mas ainda não pagam o mês."
                : m < 12
                  ? "Com 60%, o dinheiro acabou antes de as vendas chegarem à meta."
                  : "Com 60%, as vendas nunca pagam o mês: falta cada vez mais.";
        return {
          texto,
          conta: [`com 100%: ${inteiro(a)}`, `com 60%: ${inteiro(b)}`],
          barras: [barra("Com 100%", a, cheio.saldos[meses], curto(a)), barra("Com 60%", b, cheio.saldos[meses], curto(b))],
          ys: [a, b],
        };
      },
    },
    cenarios: {
      titulo: "Seis cenários, um plano só",
      controle: "Quanto da meta se vende",
      legenda: "Meses em que há dinheiro, de 24. Linha tracejada: mês 12, quando as vendas chegam ao máximo.",
      valores: faixa(0, partes.length - 1, 1),
      inicio: 0,
      mostrar: (i) => `${partes[i]}% da meta`,
      foto(i) {
        const c = cenarios[i];
        const n = itensCenarios[i].n;
        return {
          texto: fim(c),
          conta: [c.acaba > 0 ? `saldo no mês ${c.acaba}: ${inteiro(c.saldos[c.acaba])}` : `menor saldo: ${inteiro(c.pior)}`],
          barras: [barra("Aguenta", n, meses, n === meses ? "24 ou mais" : `${n} meses`)],
          lista: { itens: itensCenarios, maximo: meses, corte: 12 },
        };
      },
    },
    demora: {
      titulo: "E se a meta demorar?",
      controle: "Meses de venda até chegar à meta",
      legenda: "O menor saldo em 24 meses, vendendo 100% da meta no fim. A linha reta é o zero.",
      valores: faixa(1, 20, 1),
      inicio: 10,
      mostrar: (a) => (a === 1 ? "1 mês até a meta" : `${a} meses até a meta`),
      foto(a) {
        const c = andar({ ateAMeta: a });
        return {
          texto: fim(c),
          conta: [`menor saldo, no mês ${c.mesDoPior}: ${inteiro(c.pior)}`],
          barras: [barra("Guardado", guardado, guardado, curto(guardado)), barra("Menor saldo", c.pior, guardado, curto(c.pior))],
          ys: [c.pior],
        };
      },
    },
    corte: {
      titulo: "Cortar quanto para aguentar?",
      controle: "Corte nas despesas, desde o mês 1",
      legenda: "O menor saldo em 24 meses, vendendo 60% da meta. A linha reta é o zero.",
      valores: faixa(0, 3500, 250),
      inicio: 0,
      mostrar: (r) => (r ? `Corte de R$ ${numero(r)} por mês` : "Sem corte"),
      foto(r) {
        const c = andar({ parte: 60, corte: 100 * r });
        return {
          texto: fim(c),
          conta: [`despesas: ${inteiro(saida - 100 * r)} por mês`, `menor saldo, no mês ${c.mesDoPior}: ${inteiro(c.pior)}`],
          barras: [barra("Despesas", saida - 100 * r, saida, curto(saida - 100 * r)), barra("Menor saldo", c.pior, 2 * saida, curto(c.pior))],
          ys: [c.pior],
        };
      },
    },
  });
})();
