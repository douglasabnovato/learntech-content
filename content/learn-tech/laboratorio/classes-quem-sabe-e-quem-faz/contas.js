// Guardar ou calcular, e a agenda que sabe quais dias estão cheios. Dinheiro em centavos. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const reais = (c) => `R$ ${numero(c / 100, 2)}`;
  const PRECO = 4120;
  // Dias de trabalho depois da segunda-feira, 2 de março de 2026.
  const DIAS = ["terça, 3", "quarta, 4", "quinta, 5", "sexta, 6"];
  const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho"];
  const situacoes = [
    ["orçada", true, "Ninguém pagou nada ainda. Excluir não deixa ninguém sem placa."],
    ["confirmada", false, "Há sinal pago e vaga reservada. Quem responde é o Cliente, que vê as suas encomendas."],
    ["pronta", false, "A placa está na oficina, esperando quem vem buscar e pagar."],
    ["entregue", true, "Acabou. Não há nada em aberto."],
    ["cancelada", true, "Acabou de outro jeito. Também não há nada em aberto."],
  ];

  const grade = {
    regras: [{ rotulo: "Pode excluir", casas: situacoes.map(([, pode]) => (pode ? 1 : 0)) }],
    separa: situacoes.map(() => false),
  };

  return motor({
    agenda: {
      titulo: "A agenda sabe o que ninguém disse",
      controle: "Placa reservada na segunda, dia 2",
      legenda: "Linha cheia: o dia que a Agenda responde. Linha tracejada: a promessa de quem não pergunta a ela.",
      valores: faixa(1, 16, 1),
      inicio: 1,
      mostrar: (v) => `${v}ª placa`,
      foto(v) {
        const dia = Math.ceil(v / 4);
        const vaga = ((v - 1) % 4) + 1;
        return {
          texto: `Sai na ${DIAS[dia - 1]}. ${dia === 1 ? "Aqui as duas promessas são iguais." : vaga === 1 ? "O dia anterior encheu, e a Agenda passou para o seguinte." : "Quem não olha a fila prometeria a terça."}`,
          conta: [`dias cheios antes: ${dia - 1}`, `vaga ${vaga} de 4 na ${DIAS[dia - 1]}`],
          barras: [barra("Com a Agenda", dia, 4, DIAS[dia - 1]), barra("Sem ela", 1, 4, DIAS[0])],
          ys: [dia, 1],
        };
      },
    },
    saldo: {
      titulo: "O preço fica, o saldo acompanha",
      controle: "Quanto já foi pago",
      legenda: "Linha cheia: o saldo, calculado. Linha tracejada: o preço, guardado.",
      valores: [2060, 2500, 3000, 3500, 4000, PRECO],
      inicio: 2060,
      mostrar: (v) => `${reais(v)} pagos`,
      foto(v) {
        const saldo = PRECO - v;
        return {
          texto: saldo === 0 ? "O saldo chegou a zero sozinho. Ninguém precisou escrever o zero." : v === 2060 ? "Só o sinal. O preço está guardado, e o saldo é uma conta." : "O saldo mudou, e o preço, não. Guardar os dois daria chance de um desmentir o outro.",
          conta: [`saldo = ${reais(PRECO)} − ${reais(v)}`, `saldo = ${reais(saldo)}`],
          barras: [barra("Preço", PRECO, PRECO, reais(PRECO)), barra("Saldo", saldo, PRECO, reais(saldo))],
          ys: [saldo, PRECO],
        };
      },
    },
    salario: {
      titulo: "A folha de março, depois do aumento",
      controle: "Mês da folha que se abre",
      legenda: "Linha cheia: a folha que guarda. Linha tracejada: a que busca o salário de hoje.",
      valores: faixa(0, 5, 1),
      inicio: 0,
      mostrar: (v) => MESES[v],
      foto(v) {
        const pago = v < 3 ? 200000 : 220000;
        return {
          texto: v < 3 ? "Quem busca o salário de hoje mostra R$ 200,00 que nunca foram pagos." : "Depois do aumento, as duas dizem o mesmo. O erro fica escondido no passado.",
          conta: ["o salário subiu em abril", `pago no mês: ${reais(pago)}`],
          barras: [barra("Guardada", pago, 220000, reais(pago)), barra("Refeita", 220000, 220000, reais(220000))],
          ys: [pago, 220000],
        };
      },
    },
    excluir: {
      titulo: "Este cliente pode ser excluído?",
      controle: "Situação da única encomenda",
      legenda: "1 é sim, e 0 é não. Uma casa para cada situação: orçada, confirmada, pronta, entregue e cancelada.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (v) => `Encomenda ${situacoes[v][0]}`,
      foto(v) {
        const [estado, pode, texto] = situacoes[v];
        return {
          texto,
          conta: [`encomenda: ${estado}`, `podeSerExcluido: ${pode ? "sim" : "não"}`],
          barras: [barra("Pode excluir", pode ? 1 : 0, 1, pode ? "sim" : "não")],
          grade,
        };
      },
    },
  });
})();
