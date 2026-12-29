// A informação encolhe os casos: portas e peças em série. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  const portas = [
    ["Carro na porta 1", "Você acertou de primeira. Só neste caso ficar é melhor."],
    ["Carro na porta 2", "Só dava para abrir a 3. Trocar leva à porta 2."],
    ["Carro na porta 3", "Só dava para abrir a 2. Trocar leva à porta 3."],
  ];
  const ganha = [1, 0, 0];
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");

  return motor({
    casos: {
      titulo: "Três portas, três casos",
      controle: "Onde está o carro",
      legenda: "Você escolheu a porta 1. Casa com 1 ganha, e com 0 perde.",
      valores: faixa(0, 2, 1),
      inicio: 0,
      mostrar: (v) => portas[v][0],
      foto(v) {
        const ate = ganha.slice(0, v + 1).reduce((a, b) => a + b, 0);
        return {
          texto: portas[v][1],
          conta: [`casos vistos: ${v + 1} de 3`, `ficar ganhou: ${ate}`, `trocar ganhou: ${v + 1 - ate}`],
          barras: [sim("Ficar ganha", ganha[v]), sim("Trocar ganha", !ganha[v])],
          grade: { regras: [{ rotulo: "Ficar", casas: ganha }, { rotulo: "Trocar", casas: ganha.map((g) => 1 - g) }], separa: [false, false, false] },
        };
      },
    },
    muitas: {
      titulo: "E com mais portas?",
      controle: "Portas",
      legenda: "Linha cheia: trocar. Linha tracejada: ficar.",
      valores: faixa(3, 100, 1),
      inicio: 3,
      mostrar: (n) => `${n} portas`,
      foto: (n) => ({
        texto: "Quem sabe abre todas as outras vazias, menos uma. Trocar só perde se você acertou de primeira.",
        conta: [`abertas, e vazias: ${n - 2}`, `ficar: 1 em ${n}`, `trocar: ${n - 1} em ${n}`],
        barras: [barra("Ficar", 1 / n, 1, parte(1 / n)), barra("Trocar", 1 - 1 / n, 1, parte(1 - 1 / n))],
        ys: [100 - 100 / n, 100 / n],
      }),
    },
    serie: {
      titulo: "Todas têm de funcionar",
      controle: "Peças em série",
      legenda: "Linha cheia: o conjunto. Linha tracejada: uma peça só.",
      valores: faixa(1, 100, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 peça" : `${n} peças`),
      foto(n) {
        const p = 0.99 ** n;
        return {
          texto: p > 0.9 ? "Cada peça funciona 99% das vezes, sem depender das outras." : p >= 0.5 ? "Cada uma é ótima, e o conjunto já falha bastante." : "Agora o mais provável é que alguma falhe.",
          conta: [`0,99 elevado a ${n} = ${parte(p)}`],
          barras: [barra("Uma peça", 0.99, 1, "99%"), barra("O conjunto", p, 1, parte(p))],
          ys: [100 * p, 99],
        };
      },
    },
  });
})();
