// Trocar ou consertar: tudo dividido pelos anos de uso. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const reais = (n) => `R$ ${numero(Math.round(n))}`;
  const [novo, anosDoNovo, conserto, anosDoConserto] = [3000, 4, 500, 2];
  const porAno = (preco, anos) => preco / anos;
  const anos = (n) => `${numero(n, Number.isInteger(n) ? 0 : 1)} anos`;

  const jeitos = ["Quebra", "Falta de apoio", "Vontade"];
  const casos = [
    ["Bateria não segura carga", [1, 0, 0], "Uma peça falhou. Há peça, e dá para abrir?"],
    ["Aplicativo do banco não abre", [0, 1, 0], "O aparelho funciona. Foi o sistema que ficou para trás."],
    ["Saiu uma cor nova", [0, 0, 1], "Espere uma semana e veja se a vontade continua."],
    ["Sistema sem correção", [0, 1, 0], "Tudo funciona igual, e as falhas novas ficam abertas."],
    ["Teclado falhando", [1, 0, 0], "Um teclado externo pode adiar a decisão."],
  ];

  return motor({
    rende: {
      titulo: "Quanto o conserto rende?",
      controle: "Meses que o conserto rende",
      legenda: "Custo por ano. Linha cheia: conserto de R$ 500. Linha tracejada: novo, de R$ 3.000 em 4 anos.",
      valores: faixa(4, 36, 2),
      inicio: 24,
      mostrar: (m) => `${m} meses`,
      foto(m) {
        const [c, n] = [porAno(conserto, m / 12), porAno(novo, anosDoNovo)];
        return {
          texto: c > n ? "Rende pouco: por ano, o novo sai mais barato." : c === n ? "Empate. Decida pelo que a conta não mostra." : "Por ano, consertar sai mais barato.",
          conta: [`500 ÷ ${m} × 12 = ${numero(Math.round(c))}`, "3.000 ÷ 4 = 750"],
          barras: [barra("Conserto", c, 1500, reais(c)), barra("Novo", n, 1500, reais(n))],
          ys: [c, n],
        };
      },
    },
    dura: {
      titulo: "E se o novo durar mais?",
      controle: "Anos que o novo dura",
      legenda: "Custo por ano. Linha cheia: o novo, de R$ 3.000. Linha tracejada: o conserto, de R$ 500 em 2 anos.",
      valores: faixa(2, 14, 1),
      inicio: 4,
      mostrar: anos,
      foto(a) {
        const [n, c] = [porAno(novo, a), porAno(conserto, anosDoConserto)];
        return {
          texto: n > c ? "Por ano, o conserto ainda sai mais barato." : n === c ? "Empate, se durar tudo isso com correções." : "O novo ganharia, se durasse tanto.",
          conta: [`3.000 ÷ ${a} = ${numero(Math.round(n))}`, "500 ÷ 2 = 250"],
          barras: [barra("Novo", n, 1500, reais(n)), barra("Conserto", c, 1500, reais(c))],
          ys: [n, c],
        };
      },
    },
    limite: {
      titulo: "Até quanto vale pagar?",
      controle: "Anos que o conserto rende",
      legenda: "Linha cheia: o máximo que vale pagar, com o novo a R$ 750 por ano. Linha tracejada: um conserto de R$ 900.",
      valores: faixa(0.4, 3.2, 0.4),
      inicio: 2,
      mostrar: anos,
      foto(a) {
        const maximo = porAno(novo, anosDoNovo) * a;
        return {
          texto: maximo < 900 ? "R$ 900 é caro para o que rende." : maximo === 900 ? "Está no limite, só pelo dinheiro." : "R$ 900 cabe, só pelo dinheiro.",
          conta: [`750 × ${numero(a, Number.isInteger(a) ? 0 : 1)} = ${numero(Math.round(maximo))}`],
          barras: [barra("Vale até", maximo, 2400, reais(maximo)), barra("Pedem", 900, 2400, "R$ 900")],
          ys: [maximo, 900],
        };
      },
    },
    jeitos: {
      titulo: "De que jeito ficou velho?",
      controle: "O que aconteceu",
      legenda: "1 é o jeito. Cada um tem uma saída diferente.",
      valores: faixa(0, casos.length - 1, 1),
      inicio: 0,
      mostrar: (i) => casos[i][0],
      foto(i) {
        const [, casas, texto] = casos[i];
        return {
          texto,
          conta: [`é ${jeitos[casas.indexOf(1)].toLowerCase()}`],
          barras: jeitos.map((j, r) => sim(j, casas[r])),
          grade: { regras: jeitos.map((rotulo, r) => ({ rotulo, casas: casos.map(([, c]) => c[r]) })), separa: casos.map(() => false) },
        };
      },
    },
  });
})();
