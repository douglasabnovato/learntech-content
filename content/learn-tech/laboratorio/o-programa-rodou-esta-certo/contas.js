// Quatro programas da época, com o erro que tinham, ao lado da conta certa. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const curto = (n) => numero(n, Number.isInteger(n) ? 0 : 2);
  const reais = (n) => `R$ ${numero(n, 2)}`;
  const legenda = "Linha cheia: a conta certa. Linha tracejada: o programa. Onde as duas se tocam, o teste passa.";

  // As três linhas do programa, como foram escritas: ^ no lugar de potência e parseInt nas raízes.
  function raizesDaEpoca(a, b, c) {
    const delta = parseInt(b ^ (2 + -4 * a * c), 10);
    if (delta < 0) return null;
    const rqd = Math.sqrt(delta);
    return [parseInt((-b + rqd) / (2 * a), 10) + 0, parseInt((-b - rqd) / (2 * a), 10) + 0];
  }

  return motor({
    raizes: {
      titulo: "As raízes de x² + bx − 6",
      controle: "Valor de b",
      legenda,
      valores: faixa(-6, 6, 1),
      inicio: 1,
      mostrar: (v) => `b = ${numero(v)}`,
      foto(v) {
        const r = Math.sqrt(v * v + 24);
        const certas = [(-v + r) / 2, (-v - r) / 2];
        const deu = raizesDaEpoca(1, v, -6);
        const passou = deu !== null && certas.every((x, i) => Math.abs(x - deu[i]) < 1e-9);
        return {
          texto: passou ? "Passou. As duas raízes saíram certas, por sorte." : deu === null ? "Achou! O programa diz que não há raízes, e há duas." : "Achou! As raízes do programa não são as certas.",
          conta: [`certo: ${curto(certas[0])} e ${curto(certas[1])}`, `programa: ${deu === null ? "não existe" : deu.map((x) => numero(x)).join(" e ")}`],
          barras: [barra("Maior raiz, certa", certas[0], 8, curto(certas[0])), barra("No programa", deu === null ? 0 : deu[0], 8, deu === null ? "não existe" : numero(deu[0]))],
          ys: [certas[0], deu === null ? null : deu[0]],
        };
      },
    },
    juizes: {
      titulo: "O total dos três juízes",
      controle: "Primeira nota",
      legenda,
      valores: faixa(0, 10, 1),
      inicio: 0,
      mostrar: (v) => `Notas ${v}, 8 e 9`,
      foto(v) {
        const certo = v + 8 + 9;
        return {
          texto: v === 0 ? "Passou. Com a primeira nota zero, esquecer de somar não faz falta." : `Achou! Faltam ${v} no total: a primeira nota ficou de fora.`,
          conta: [`certo: ${v} + 8 + 9 = ${certo}`, "programa: 8 + 9 = 17"],
          barras: [barra("Total certo", certo, 27, numero(certo)), barra("No programa", 17, 27, "17")],
          ys: [certo, 17],
        };
      },
    },
    quadrado: {
      titulo: "A área do quadrado",
      controle: "Lado",
      legenda,
      valores: faixa(1, 8, 1),
      inicio: 4,
      mostrar: (v) => `Lado ${v}`,
      foto(v) {
        return {
          texto: v === 4 ? "Passou. Com lado 4, a área e o perímetro são o mesmo número." : "Achou! O programa calcula o perímetro, e não a área.",
          conta: [`certo: ${v} × ${v} = ${v * v}`, `programa: ${v} × 4 = ${v * 4}`],
          barras: [barra("Área certa", v * v, 64, numero(v * v)), barra("No programa", v * 4, 64, numero(v * 4))],
          ys: [v * v, v * 4],
        };
      },
    },
    copias: {
      titulo: "O plano da gráfica",
      controle: "Cópias",
      legenda: "Linha cheia: o plano A certo. Linha tracejada: o plano A no programa.",
      valores: faixa(0, 100, 10),
      inicio: 10,
      mostrar: (v) => `${v} cópias`,
      foto(v) {
        const a = 0.2 * v + 12;
        const errado = 0.2 * v * 12;
        const b = 0.6 * v + 4;
        const melhor = (x) => (x > b ? "B" : x < b ? "A" : "tanto faz");
        // Quando x não passa de b, o programa escolhia A.
        const escolheu = errado > b ? "B" : "A";
        const certo = melhor(a);
        const passou = certo === "tanto faz" || certo === escolheu;
        return {
          texto: !passou ? `Achou! O programa manda escolher o plano ${escolheu}, e o melhor é o ${certo}.` : certo === "tanto faz" ? "Os dois planos custam o mesmo. A escolha passa, e o preço do A está errado." : `A escolha passa: plano ${certo}. Mas o preço do plano A está errado.`,
          conta: [`A certo: ${reais(a)}`, `A no programa: ${reais(errado)}`, `B: ${reais(b)}`],
          barras: [barra("Plano A, certo", a, 240, reais(a)), barra("A no programa", errado, 240, reais(errado)), barra("Plano B", b, 240, reais(b))],
          ys: [a, errado],
        };
      },
    },
  });
})();
