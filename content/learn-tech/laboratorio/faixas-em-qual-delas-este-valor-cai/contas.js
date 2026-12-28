// Em qual faixa cada valor cai, e o que muda na fronteira. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const reais = (n) => `R$ ${numero(n)}`;

  const grupos = [
    [4, "Broto"],
    [7, "Folha"],
    [10, "Galho"],
    [13, "Tronco"],
    [16, "Copa"],
  ];
  const achar = (tabela, serve) => tabela.findLast(([inicio]) => serve(inicio))?.[1] ?? null;
  const idades = grupos.flatMap(([inicio]) => [inicio - 1, inicio]);
  const comIgual = (idade) => achar(grupos, (inicio) => idade >= inicio);
  const semIgual = (idade) => achar(grupos, (inicio) => idade > inicio);
  const comeca = (idade) => grupos.find(([inicio]) => inicio === idade || inicio === idade + 1);
  const gradeFronteira = {
    regras: [
      { rotulo: "Com >=", casas: idades.map((i) => (comIgual(i) === comeca(i)[1] ? 1 : 0)) },
      { rotulo: "Com >", casas: idades.map((i) => (semIgual(i) === comeca(i)[1] ? 1 : 0)) },
    ],
    separa: idades.map((i) => comIgual(i) !== semIgual(i)),
  };

  const tabelaFrete = [
    [0, 25],
    [100, 15],
    [200, 0],
  ];
  const frete = (compra) => achar(tabelaFrete, (inicio) => compra >= inicio);

  const meses = ["janeiro", "fevereiro", "março", "abril"];
  const datas = [
    [30, 1],
    [31, 1],
    [28, 2],
    [29, 2],
    [30, 2],
    [30, 4],
    [31, 4],
  ];
  const ultimo = (mes) => [31, 28, 31, 30][mes - 1];
  const existe = ([dia, mes]) => dia <= ultimo(mes);
  const antigo = ([dia]) => dia <= 30;
  const gradeDatas = {
    regras: [
      { rotulo: "O da época", casas: datas.map((d) => (antigo(d) ? 1 : 0)) },
      { rotulo: "O dia existe", casas: datas.map((d) => (existe(d) ? 1 : 0)) },
    ],
    separa: datas.map((d) => antigo(d) !== existe(d)),
  };

  const porParte = (ganho) => Math.max(0, ganho - 1000) / 10;
  const noTotal = (ganho) => (ganho > 1000 ? ganho / 10 : 0);

  return motor({
    fronteira: {
      titulo: "O valor que muda de lado",
      controle: "Idade",
      legenda: "1 quer dizer que a faixa nova já vale. O ≠ marca onde > e >= discordam.",
      valores: faixa(0, idades.length - 1, 1),
      inicio: 1,
      mostrar: (v) => `${idades[v]} anos`,
      foto(v) {
        const idade = idades[v];
        const [inicio, nome] = comeca(idade);
        return {
          texto: idade === inicio ? `${nome} começa aqui. Só o >= acerta.` : `Um ano antes de ${nome}. Os dois sinais concordam.`,
          conta: [`com >=: ${comIgual(idade) ?? "sem faixa"}`, `com >: ${semIgual(idade) ?? "sem faixa"}`],
          barras: [sim("Com >=", comIgual(idade) === nome), sim("Com >", semIgual(idade) === nome)],
          grade: gradeFronteira,
        };
      },
    },
    frete: {
      titulo: "Comprar mais e pagar menos",
      controle: "Valor da compra",
      legenda: "Linha cheia: o total com o frete. Linha tracejada: só a compra.",
      valores: faixa(0, 250, 10),
      inicio: 190,
      mostrar: (c) => (c ? `Compra de ${reais(c)}` : "Carrinho vazio"),
      foto(c) {
        const f = frete(c);
        const texto = !c
          ? "Sem compra não há entrega, mas a tabela responde 25: a página precisa cuidar disso."
          : c === 100 || c === 200
            ? "Começa uma faixa. O frete cai de uma vez."
            : c > 185 && c < 200
              ? "Com mais 10 reais de compra, o total fica menor. Vale avisar no carrinho."
              : "Dentro da faixa, o frete fica igual.";
        return {
          texto,
          conta: [`${c} + ${f} = ${c + f}`],
          barras: [barra("Total", c + f, 250, reais(c + f)), barra("Só a compra", c, 250, reais(c))],
          ys: [c + f, c],
        };
      },
    },
    datas: {
      titulo: "Nem todo mês tem 30 dias",
      controle: "Data de 2027",
      legenda: "1 é aceitar a data. O ≠ marca onde o programa da época errou.",
      valores: faixa(0, datas.length - 1, 1),
      inicio: 0,
      mostrar: (v) => `${datas[v][0]} de ${meses[datas[v][1] - 1]}`,
      foto(v) {
        const [dia, mes] = datas[v];
        const [a, e] = [antigo(datas[v]), existe(datas[v])];
        return {
          texto: a === e ? (e ? "O dia existe, e o programa da época aceita." : "O dia não existe, e o programa da época recusa.") : e ? "O dia existe, e o programa da época recusou." : "O dia não existe, e o programa da época aceitou.",
          conta: [`da época: ${dia} ≤ 30? ${a ? "sim" : "não"}`, `certo: ${dia} ≤ ${ultimo(mes)}? ${e ? "sim" : "não"}`],
          barras: [sim("O da época", a), sim("O dia existe", e)],
          grade: gradeDatas,
        };
      },
    },
    imposto: {
      titulo: "Só o que passou, ou tudo?",
      controle: "Quanto a pessoa ganha",
      legenda: "Linha cheia: 10% só do que passa de 1.000. Linha tracejada: 10% de tudo.",
      valores: faixa(0, 2000, 100),
      inicio: 1000,
      mostrar: (g) => reais(g),
      foto(g) {
        return {
          texto: g > 1000 ? `Cobrando sobre tudo, a pessoa paga ${reais(100)} a mais.` : "Até 1.000, ninguém paga nada, nos dois jeitos.",
          conta: g > 1000 ? [`(${numero(g)} − 1.000) ÷ 10 = ${numero(porParte(g))}`, `${numero(g)} ÷ 10 = ${numero(noTotal(g))}`] : ["só o que passou: 0", "de tudo: 0%, que dá 0"],
          barras: [barra("Só o que passou", porParte(g), 200, reais(porParte(g))), barra("De tudo", noTotal(g), 200, reais(noTotal(g)))],
          ys: [porParte(g), noTotal(g)],
        };
      },
    },
  });
})();
