// Quantos cadernos pedir: o lucro de cada pedido nos últimos oito janeiros. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const JANEIROS = [84, 61, 75, 92, 70, 88, 66, 79];
  const [COMPRA, VENDA, SOBRA] = [9, 16, 5];
  const lucro = (pedido, procura, sobra = SOBRA) => Math.min(pedido, procura) * VENDA + Math.max(0, pedido - procura) * sobra - pedido * COMPRA;
  const medio = (pedido, sobra) => JANEIROS.reduce((s, p) => s + lucro(pedido, p, sobra), 0) / JANEIROS.length;
  const pior = (pedido) => Math.min(...JANEIROS.map((p) => lucro(pedido, p)));
  // Todos os pedidos que empatam no maior lucro médio: às vezes é um só, às vezes são cinco.
  const melhores = (sobra) => {
    const maior = Math.max(...faixa(60, 100, 1).map((p) => medio(p, sobra)));
    return faixa(60, 100, 1).filter((p) => medio(p, sobra) > maior - 1e-9);
  };
  const melhor = (sobra) => faixa(60, 100, 1).reduce((a, b) => (medio(b, sobra) > medio(a, sobra) + 1e-9 ? b : a));
  const reais = (n) => `R$\u00a0${numero(n)}`;
  return motor({
    pedido: {
      titulo: "Quantos cadernos pedir",
      controle: "Cadernos no pedido",
      legenda: "Linha cheia: lucro médio. Linha tracejada: lucro do pior ano.",
      valores: faixa(60, 100, 1),
      inicio: 60,
      mostrar: (v) => `Pedir ${v} cadernos`,
      foto(v) {
        const [a, b] = [medio(v), pior(v)];
        const faltou = JANEIROS.filter((p) => p > v).length;
        return {
          texto: `${faltou ? `Faltaria caderno em ${faltou} dos 8 anos` : "Não faltaria caderno em nenhum dos 8 anos"}. ${v === melhor() ? "É o maior lucro médio, mas quase não muda por perto." : v < melhor() ? "Pedir mais ainda rende mais, em média." : "Pedir mais já rende menos, em média."}`,
          conta: [`lucro médio: ${numero(a, 1)}`, `pior ano, com procura de 61: ${numero(b)}`].map(inteira),
          barras: [barra("Lucro médio", a, 600, reais(a)), barra("Pior ano", b, 600, reais(b))],
          ys: [a, b],
        };
      },
    },
    procura: {
      titulo: "Se a procura mudar",
      controle: "Cadernos procurados no ano",
      legenda: "O lucro de pedir 80: sobe com a procura e para quando o caderno acaba.",
      valores: faixa(50, 110, 1),
      inicio: 61,
      mostrar: (v) => `${v} cadernos procurados`,
      foto(v) {
        const l = lucro(80, v);
        const [sobra, falta] = [Math.max(0, 80 - v), Math.max(0, v - 80)];
        return {
          texto: sobra === 1 ? "Sobra 1. Ele perde 4 reais." : sobra ? `Sobram ${sobra}. Cada um que sobra perde 4 reais.` : falta ? `${falta === 1 ? "Falta" : "Faltam"} ${falta}, e o caixa não mostra: seriam ${numero(7 * falta)} reais a mais.` : "O pedido foi exato: nada sobra e nada falta.",
          conta: [`${Math.min(80, v)} × 16 + ${sobra} × 5 − 80 × 9 = ${numero(l)}`, `deixou de ganhar: ${falta} × 7 = ${numero(7 * falta)}`].map(inteira),
          barras: [barra("Lucro", l, 600, reais(l)), barra("Deixou de ganhar", 7 * falta, 600, reais(7 * falta))],
          ys: [l],
        };
      },
    },
    sobra: {
      titulo: "Quanto vale a sobra",
      controle: "Preço do caderno que sobrou, em reais",
      legenda: "O pedido de maior lucro médio, conforme o preço da sobra.",
      valores: faixa(0, 8, 1),
      inicio: 5,
      mostrar: (v) => `Sobra vendida por ${v} ${v === 1 ? "real" : "reais"}`,
      foto(v) {
        const m = melhor(v);
        const ate = melhores(v).at(-1);
        const quais = ate > m ? `${m} a ${ate}` : `${m}`;
        return {
          texto: `Sobrar custa ${9 - v}, e faltar custa 7. ${9 - v > 7 ? "Melhor pedir menos." : 9 - v < 7 ? "Melhor arriscar que sobre." : "Os dois erros pesam igual."}`,
          conta: [`maior lucro médio: pedir ${ate > m ? "de " : ""}${quais}`, `lucro médio: ${numero(medio(m, v), 1)}`].map(inteira),
          barras: [barra("Melhor pedido", m, 100, `${quais} cadernos`), barra("Procura média", 76.875, 100, "77 cadernos")],
          ys: [m],
        };
      },
    },
  });
})();
