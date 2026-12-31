// O mesmo total, separado por resposta e por rua, e o que cada conserto muda. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CASAS = [["branca", "Cima", 80, 72], ["branca", "Baixo", 20, 12], ["negra", "Cima", 30, 27], ["negra", "Baixo", 70, 42]];
  const br = (n) => String(Math.round(n * 10) / 10).replace(".", ",");
  const taxa = (l) => (100 * l.reduce((s, x) => s + x[3], 0)) / l.reduce((s, x) => s + x[2], 0);
  const de = (l, g) => l.filter((x) => x[0] === g);
  const quadro = (l, e = () => "") => ["branca", "negra"].map((g) => ({ nome: g === "negra" ? "Pessoas negras: preta ou parda" : "Pessoas brancas", itens: de(l, g).map((x) => item(`${x[3]} de ${x[2]}`, `Rua de ${x[1]}`, e(x))) }));
  const separa = {
    titulo: "Separar o total",
    codigo: ["conte o total", "separe por resposta", "separe também por rua", "pergunte como chegou ali"],
    rodar(foto) {
      const ver = (l, t, a, b, e) => foto(l, t, quadro(CASAS, e), [conta("Total", a), conta("Branca e negra", b)]);
      const T = `${br(taxa(CASAS))}%`, B = `${taxa(de(CASAS, "branca"))}%`, N = `${taxa(de(CASAS, "negra"))}%`;
      ver(0, "Números inventados: 200 casas, só dos dois grupos maiores. O aviso chegou a quantas?", "…", "…");
      ver(0, `72 + 12 + 27 + 42 = 153, em 200: ${T}. Parece bom. Para quem?`, T, "…");
      ver(1, `Casas de pessoas brancas: 72 + 12 = 84 em 100 casas.`, T, `${B} e …`, (x) => (x[0] === "branca" ? "atual" : ""));
      ver(1, `Casas de pessoas negras, que juntam preta e parda: 27 + 42 = 69 em 100. O programa é o mesmo para todos.`, T, `${B} e ${N}`, (x) => (x[0] === "negra" ? "atual" : ""));
      ver(2, "Na Rua de Cima, 72 de 80 e 27 de 30: 90% nas duas. Diga a taxa da de Baixo.", T, `${B} e ${N}`, (x) => (x[1] === "Cima" ? "atual" : ""));
      ver(2, "12 de 20 e 42 de 70: 60% nas duas. A diferença passa pela rua, de sinal ruim.", T, `${B} e ${N}`, (x) => (x[1] === "Baixo" ? "atual" : ""));
      ver(3, "Por que 70 das 100 casas de pessoas negras estão ali, e só 20 do outro? Isso é história, e não conta.", T, `${B} e ${N}`, (x) => (x[1] === "Baixo" ? "atual" : ""));
    },
  };
  const conserto = (titulo, rua, para, abertura, meio, fim) => ({
    titulo,
    codigo: ["escolha a rua do rádio", "refaça as taxas", "a distância caiu?"],
    rodar(foto) {
      const nova = CASAS.map((x) => (x[1] === rua ? [x[0], x[1], x[2], (x[2] * para) / 100] : x)), p = (l) => `${taxa(de(l, "branca"))}% e ${taxa(de(l, "negra"))}%`, d = (l) => `${taxa(de(l, "branca")) - taxa(de(l, "negra"))} pontos`;
      const e = (x) => (x[1] === rua ? "atual" : "");
      const ver = (l, t, x, a, b, c) => foto(l, t, quadro(x, c), [conta("Branca e negra", a), conta("Distância", b)]);
      ver(0, abertura, CASAS, p(CASAS), d(CASAS));
      ver(0, meio, nova, "…", "…", e);
      ver(1, `Branca: ${nova[0][3]} + ${nova[1][3]}. Negra: ${nova[2][3]} + ${nova[3][3]}. Cada uma em 100 casas.`, nova, p(nova), "…", e);
      ver(2, fim, nova, p(nova), d(nova));
    },
  });
  return motor({
    separa,
    baixo: conserto("O rádio na Rua de Baixo", "Baixo", 90, "Há um rádio só. Se ele for para a Rua de Baixo, o que muda?", "Com o rádio, o aviso chega a 90% da Rua de Baixo. E as taxas por resposta?", "No aviso, a distância sumiu. As casas continuam na rua que alaga: isso o rádio não muda."),
    cima: conserto("O rádio na Rua de Cima", "Cima", 100, "E se o rádio for para a Rua de Cima, onde já ia bem?", "A Rua de Cima vai a 100%. O total também sobe. E a distância?", "O total melhorou, e a distância cresceu de 15 para 20 pontos. O lugar do conserto importa."),
    poucas: {
      titulo: "Pouca gente na conta",
      codigo: ["divida pelo total de casas", "mude uma casa", "a taxa pulou?"],
      rodar(foto) {
        const ver = (l, t, a, n, r) => foto(l, t, [{ nome: "O aviso", itens: [item(`${a} de ${n}`, "casas", "atual")] }], [conta("Taxa", r)]);
        ver(0, "Num grupo de 6 casas, o aviso chegou a 3.", 3, 6, "50%");
        ver(1, "Chega a mais uma. Quanto a taxa muda?", 4, 6, "…");
        ver(2, "De 50% para quase 67%: uma casa mudou quase 17 pontos.", 4, 6, "≈ 67%");
        ver(0, "Agora 200 casas, com 100 avisadas. A taxa é a mesma do começo.", 100, 200, "50%");
        ver(2, "Uma a mais, e vai a 50,5%. Com pouca gente, diga que é pouca antes de comparar.", 101, 200, "50,5%");
      },
    },
  });
})();
