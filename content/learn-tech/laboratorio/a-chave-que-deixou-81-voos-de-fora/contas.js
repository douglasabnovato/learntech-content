// Nove exibições chegam a uma tabela. A chave decide quem entra. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  // Programa, dia de maio e hora, na ordem do tempo.
  const nomes = { 1: "Café da Rua", 2: "Roda de Choro", 3: "Plantão da Chuva", 4: "Conta Outra" };
  const exibicoes = [
    [1, 4, "07:00"],
    [1, 4, "19:00"],
    [2, 4, "20:00"],
    [1, 5, "07:00"],
    [3, 5, "23:40"],
    [1, 6, "07:00"],
    [4, 6, "10:00"],
    [2, 6, "20:00"],
    [4, 7, "10:00"],
  ];

  // Entra quem ainda não tem, na tabela, outra exibição com os mesmos valores nas colunas da chave.
  const carregar = (colunas) => {
    const vistos = new Set();
    return exibicoes.map((v) => {
      const chave = v.slice(0, colunas).join("|");
      const entra = !vistos.has(chave);
      vistos.add(chave);
      return entra;
    });
  };
  const [porPrograma, porDia, porHora] = [1, 2, 3].map(carregar);
  const quantos = (lista) => lista.filter(Boolean).length;
  const gradeExibicoes = {
    regras: [
      ["Só o programa", porPrograma],
      ["Programa e dia", porDia],
      ["Com a hora", porHora],
    ].map(([rotulo, lista]) => ({ rotulo, casas: lista.map((e) => (e ? 1 : 0)) })),
    separa: exibicoes.map(() => false),
  };

  const chaves = [
    ["Só o programa", quantos(porPrograma), "Curta demais: o mesmo programa volta noutro dia, e cinco exibições ficam de fora."],
    ["Programa e dia", quantos(porDia), "Quase. A segunda edição do Café da Rua, às 19h do dia 4, fica de fora."],
    ["Mais a hora", quantos(porHora), "A menor chave que nunca repete. As nove entram."],
    ["Mais o estúdio", quantos(porHora), "Longa demais: entram as nove, e entraria também o mesmo programa em dois estúdios na mesma hora."],
  ];

  const inicios = faixa(5, 11, 1);
  const aceita = (h) => h !== 8;
  const cruza = (h) => h < 10 && h + 2 > 8;
  const gradeQuadra = {
    regras: [
      ["A chave barra", (h) => !aceita(h)],
      ["Elas se cruzam", cruza],
    ].map(([rotulo, f]) => ({ rotulo, casas: inicios.map((h) => (f(h) ? 1 : 0)) })),
    separa: inicios.map((h) => cruza(h) && aceita(h)),
  };

  return motor({
    exibicoes: {
      titulo: "As nove exibições, uma por uma",
      controle: "Exibição que chega",
      legenda: "1 entrou, e 0 foi recusada. Só a chave com a hora deixa entrar as nove.",
      valores: faixa(0, exibicoes.length - 1, 1),
      inicio: 0,
      mostrar: (v) => `${nomes[exibicoes[v][0]]}, dia ${exibicoes[v][1]}, ${exibicoes[v][2]}`,
      foto(v) {
        const texto = porPrograma[v]
          ? "Primeira exibição deste programa. Entra com qualquer das três chaves."
          : porDia[v]
            ? "Este programa já apareceu em outro dia. Só a chave de uma coluna recusa."
            : "Já houve uma exibição dele neste dia. Só com a hora na chave esta entra.";
        const ate = (lista) => quantos(lista.slice(0, v + 1));
        return {
          texto,
          conta: [`chegaram: ${v + 1}`, `na tabela, com programa e dia: ${ate(porDia)}`],
          barras: [sim("Só o programa", porPrograma[v]), sim("Programa e dia", porDia[v]), sim("Com a hora", porHora[v])],
          grade: gradeExibicoes,
        };
      },
    },
    chaves: {
      titulo: "Até onde a chave cresce?",
      controle: "Colunas na chave",
      legenda: "Uma barra por chave, com quantas das nove exibições entraram. Linha tracejada: todas as nove.",
      valores: faixa(0, chaves.length - 1, 1),
      inicio: 0,
      mostrar: (v) => chaves[v][0],
      foto(v) {
        const [, n, texto] = chaves[v];
        return {
          texto,
          conta: [`(${["programa", "dia", "hora", "estudio"].slice(0, v + 1).join(", ")})`, `9 − ${n} = ${9 - n} de fora`].map(inteira),
          barras: [barra("Entraram", n, 9, `${n} de 9`), barra("De fora", 9 - n, 9, `${9 - n} de 9`)],
          lista: { itens: chaves.map(([rotulo, k]) => ({ rotulo, n: k })), maximo: 9, corte: 9 },
        };
      },
    },
    quadra: {
      titulo: "O que a chave não vê",
      controle: "Início da segunda reserva",
      legenda: "1 é sim, e 0 é não. O ≠ marca as reservas que se cruzam e que a chave deixa passar.",
      valores: inicios,
      inicio: 5,
      mostrar: (h) => `Das ${h}h às ${h + 2}h`,
      foto(h) {
        const passa = cruza(h) && aceita(h);
        return {
          texto: h === 8 ? "Mesmo início: a chave (quadra, dia, início) recusa." : passa ? "Início diferente, e a chave aceita. Só que as duas dividem uma hora de quadra." : h === 6 || h === 10 ? "Uma acaba quando a outra começa. Não há problema." : "Longe uma da outra. Não há problema.",
          conta: ["já marcada: das 8h às 10h", `cruza se ${h} < 10 e ${h + 2} > 8`],
          barras: [sim("A chave barra", !aceita(h)), sim("Elas se cruzam", cruza(h))],
          grade: gradeQuadra,
        };
      },
    },
    mudar: {
      titulo: "A exibição mudou de horário",
      controle: "Participações na exibição",
      legenda: "Linha cheia: linhas que mudam com a chave longa. Linha tracejada: com o número inventado.",
      valores: faixa(0, 18, 2),
      inicio: 0,
      mostrar: (n) => (n ? `${n} participações` : "Nenhuma participação"),
      foto(n) {
        return {
          texto: n ? "Com a chave longa, a hora está copiada em cada participação, e todas mudam juntas." : "Sem participações, os dois desenhos dão o mesmo trabalho.",
          conta: [`chave longa: 1 + ${numero(n)} linhas = ${numero(n + 1)}`, "número inventado: 1 linha"].map(inteira),
          barras: [barra("Chave longa", n + 1, 19, numero(n + 1)), barra("Com número", 1, 19, "1")],
          ys: [n + 1, 1],
        };
      },
    },
  });
})();
