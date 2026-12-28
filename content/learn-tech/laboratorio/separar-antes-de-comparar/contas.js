// O mesmo atendimento, com outra mistura de público. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // De cada 100 pessoas, quantas compram.
  const JONAS = { preco: 30, lista: 85 };
  const SELMA = { preco: 25, lista: 75 };
  const total = (quem, lista) => (quem.preco * (100 - lista) + quem.lista * lista) / 100;
  const pct = (n) => `${numero(n, Number.isInteger(n) ? 0 : 1)}%`;
  const lider = (j, s) => (j === s ? "No total, os dois empatam" : j > s ? "No total, o Jonas ganha" : "No total, a Selma ganha");
  const mostrar = (v) => `${v} de cada 100 têm lista`;
  const legenda = "Linha cheia: Selma, no total. Linha tracejada: Jonas, no total.";
  const conta = (nome, q, v) => `${nome}: ${q.preco}% de ${100 - v} + ${q.lista}% de ${v} = ${numero(total(q, v), Number.isInteger(total(q, v)) ? 0 : 1)}`;
  const foto = (vj, vs, texto) => {
    const [j, s] = [total(JONAS, vj), total(SELMA, vs)];
    return { texto: texto(j, s), conta: [conta("Jonas", JONAS, vj), conta("Selma", SELMA, vs)].map(inteira), barras: [barra("Jonas, no total", j, 100, pct(j)), barra("Selma, no total", s, 100, pct(s))], ys: [s, j] };
  };
  return motor({
    mistura: {
      titulo: "Quem entra de tarde",
      controle: "Pessoas com lista, de cada 100 da Selma",
      legenda,
      valores: faixa(0, 100, 2),
      inicio: 70,
      mostrar,
      foto: (v) => foto(20, v, (j, s) => `${lider(j, s)}. Em cada público, o Jonas vende mais: 30% a 25%, e 85% a 75%.`),
    },
    igual: {
      titulo: "A mesma mistura",
      controle: "Pessoas com lista, de cada 100 dos dois",
      legenda,
      valores: faixa(0, 100, 5),
      inicio: 45,
      mostrar,
      foto: (v) => foto(v, v, (j, s) => `Com o mesmo público, o Jonas fica ${numero(j - s, Number.isInteger(j - s) ? 0 : 1)} pontos na frente. A virada não acontece.`),
    },
    pequeno: {
      titulo: "Grupo pequeno demais",
      controle: "Pessoas no grupo",
      legenda: "Quantos pontos a taxa pula com uma compra a mais.",
      valores: faixa(3, 100, 1),
      inicio: 3,
      mostrar: (v) => `${v} pessoas no grupo`,
      foto(v) {
        const antes = Math.floor(v / 3);
        const [a, b] = [(100 * antes) / v, (100 * (antes + 1)) / v];
        return {
          texto: `Uma compra a mais, e a taxa vai de ${numero(a)}% para ${numero(b)}%.${v < 30 ? " É pouca gente para concluir." : ""}`,
          conta: [`${antes} de ${v} = ${numero(a, 1)}%`, `${antes + 1} de ${v} = ${numero(b, 1)}%`].map(inteira),
          barras: [barra(`${antes} ${antes === 1 ? "compra" : "compras"}`, a, 100, `${numero(a)}%`), barra(`${antes + 1} compras`, b, 100, `${numero(b)}%`)],
          ys: [100 / v],
        };
      },
    },
  });
})();
