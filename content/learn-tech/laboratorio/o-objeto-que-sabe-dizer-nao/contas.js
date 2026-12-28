// O estoque e o saldo, com a porta aberta e com a regra. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const estoque = 3;
  const quantidades = faixa(-2, 5, 1);
  const pode = (q) => q > 0 && q <= estoque;
  const gradeVenda = {
    regras: [
      { rotulo: "A da época", casas: quantidades.map(() => 1) },
      { rotulo: "Com a regra", casas: quantidades.map((q) => (pode(q) ? 1 : 0)) },
    ],
    separa: quantidades.map((q) => !pode(q)),
  };

  const [saldo, limite] = [150, 400];

  // Cada venda: o dia de março e quantos iogurtes ainda há.
  const vendas = [
    [8, 2],
    [10, 1],
    [10, 0],
    [11, 2],
    [12, 0],
  ];
  const vence = 10;
  const gradeIogurte = {
    regras: [
      { rotulo: "No prazo", casas: vendas.map(([dia]) => (dia <= vence ? 1 : 0)) },
      { rotulo: "Tem estoque", casas: vendas.map(([, ha]) => (ha > 0 ? 1 : 0)) },
      { rotulo: "Vende", casas: vendas.map(([dia, ha]) => (dia <= vence && ha > 0 ? 1 : 0)) },
    ],
    separa: vendas.map(() => false),
  };

  return motor({
    venda: {
      titulo: "Vender sem perguntar",
      controle: "Quantidade pedida, com 3 no estoque",
      legenda: "1 é aceitar a venda. O ≠ marca onde a classe da época aceitou o que não devia.",
      valores: quantidades,
      inicio: 5,
      mostrar: (q) => `Vender ${numero(q)}`,
      foto(q) {
        const texto = q < 0 ? "Vender um número negativo aumenta o estoque. A regra recusa." : q === 0 ? "Vender zero não é venda. A regra recusa." : pode(q) ? "Há estoque, e as duas classes aceitam." : "Não há tudo isso. A da época aceita, e o estoque fica negativo.";
        return {
          texto,
          conta: [`da época: 3 − ${q < 0 ? `(${numero(q)})` : q} = ${numero(estoque - q)}`, `com a regra: ficam ${pode(q) ? estoque - q : estoque}`],
          barras: [sim("A da época", true), sim("Com a regra", pode(q))],
          grade: gradeVenda,
        };
      },
    },
    saque: {
      titulo: "O saque até o limite",
      controle: "Valor do saque",
      legenda: "O saldo depois do saque. Linha cheia: sem conferir. Linha tracejada: com a regra; depois do limite, ele fica em 150.",
      valores: faixa(0, 1000, 50),
      inicio: 550,
      mostrar: (v) => `Sacar R$ ${numero(v)}`,
      foto(v) {
        const aceita = v <= saldo + limite;
        return {
          texto: v < saldo + limite ? "Cabe no saldo e no limite. Os dois jeitos dão o mesmo." : aceita ? "É o maior saque possível: usa o saldo e o limite inteiros." : "Passa do limite. Com a regra, o saque é recusado, e o saldo fica como estava.",
          conta: [`150 − ${numero(v)} = ${numero(saldo - v)}`, aceita ? `com a regra: ${numero(saldo - v)}` : "com a regra: recusado, 150"],
          barras: [barra("Pedido", v, 1000, numero(v)), barra("Pode até", saldo + limite, 1000, numero(saldo + limite))],
          ys: [saldo - v, aceita ? saldo - v : saldo],
          degraus: true,
        };
      },
    },
    metade: {
      titulo: "A venda pela metade",
      controle: "Vendas de 1 unidade já pedidas",
      legenda: "Estoque mais vendidos, que devia dar sempre 3. Linha cheia: muda antes de perguntar. Tracejada: pergunta antes.",
      valores: faixa(0, 6, 1),
      inicio: 3,
      mostrar: (n) => (n === 1 ? "1 pedido" : `${n} pedidos`),
      foto(n) {
        const ficam = Math.max(estoque - n, 0);
        const certos = Math.min(n, estoque);
        return {
          texto: n <= estoque ? "Há estoque, e as contas fecham nos dois jeitos." : "A venda foi recusada, mas os vendidos já tinham subido. O objeto guarda uma mentira.",
          conta: [`muda antes: ${ficam} + ${n} = ${ficam + n}`, `pergunta antes: ${ficam} + ${certos} = ${ficam + certos}`],
          barras: [barra("Muda antes", ficam + n, 6, String(ficam + n)), barra("Pergunta antes", ficam + certos, 6, String(ficam + certos))],
          ys: [ficam + n, ficam + certos],
          degraus: true,
        };
      },
    },
    iogurte: {
      titulo: "A filha pergunta, e a mãe também",
      controle: "Dia da venda e quantos iogurtes há",
      legenda: "1 é sim. O iogurte vence no dia 10 de março e ainda vale nesse dia.",
      valores: faixa(0, vendas.length - 1, 1),
      inicio: 0,
      mostrar: (i) => `Dia ${vendas[i][0]}, com ${vendas[i][1]}`,
      foto(i) {
        const [dia, ha] = vendas[i];
        const [prazo, tem] = [dia <= vence, ha > 0];
        return {
          texto: !prazo ? "A filha recusa primeiro: vencido. A mãe nem é chamada." : tem ? "A filha aceita o dia e passa o pedido à mãe, que baixa o estoque." : "A filha aceita o dia, e a mãe recusa: não há estoque.",
          conta: [`filha: ${dia} ≤ ${vence}? ${prazo ? "sim" : "não"}`, prazo ? `mãe: 1 ≤ ${ha}? ${tem ? "sim" : "não"}` : "mãe: não foi chamada"],
          barras: [sim("No prazo", prazo), sim("Tem estoque", tem), sim("Vende", prazo && tem)],
          grade: gradeIogurte,
        };
      },
    },
  });
})();
