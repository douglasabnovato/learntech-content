// A consulta colada, a consulta com ? e o que cada forma de guardar senha protege. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const pessoas = ["Ana", "Bruno", "Joana D'Arc"];

  // Um banco de faz de conta, que só conhece o que esta cena usa: nome = '...' e um OR com dois textos.
  function colada(digitado) {
    const partes = /^'([^']*)'(?: OR '([^']*)'='([^']*)')?$/.exec(`'${digitado}'`);
    if (!partes) return null;
    const [, nome, a, b] = partes;
    return pessoas.filter((p) => p === nome || (a !== undefined && a === b)).length;
  }
  const marcada = (digitado) => pessoas.filter((p) => p === digitado).length;
  const digitados = [
    ["Ana", "Os dois jeitos acham Ana."],
    ["Rita", "Ninguém tem esse nome, e os dois jeitos dizem isso."],
    ["Joana D'Arc", "O apóstrofo fechou o texto em D. O que sobrou não é um comando válido."],
    ["' OR '1'='1", "O que a pessoa digitou virou comando, e a consulta colada devolveu todo mundo."],
  ];
  const certo = digitados.map(([d]) => colada(d) === marcada(d));
  const gradeColar = {
    regras: [
      { rotulo: "Colada acerta", casas: certo.map(Number) },
      { rotulo: "Com ? acerta", casas: digitados.map(() => 1) },
    ],
    separa: certo.map((c) => !c),
  };

  const formas = [
    ["Texto puro", [0, 0, 0], "Quem vê o banco tem todas as senhas."],
    ["Base64", [0, 0, 0], "É outra escrita do mesmo texto. Uma linha de código desfaz."],
    ["SHA-1", [1, 0, 0], "Não se desfaz, mas é rápido de testar, e senhas iguais dão resumos iguais."],
    ["bcrypt com sal", [1, 1, 1], "É lento de propósito, e o sal separa as senhas iguais."],
  ];
  const perguntas = ["Não se desfaz", "É lento", "Separa iguais"];
  const gradeFormas = {
    regras: perguntas.map((rotulo, r) => ({ rotulo, casas: formas.map(([, casas]) => casas[r]) })),
    separa: formas.map(() => false),
  };

  const horas = (ms) => (ms * 1e6) / 3.6e6;

  return motor({
    colar: {
      titulo: "A consulta por dentro",
      controle: "O que a pessoa digitou",
      legenda: "1 é a resposta certa. O ≠ marca onde a consulta colada erra.",
      valores: faixa(0, digitados.length - 1, 1),
      inicio: 2,
      mostrar: (i) => digitados[i][0],
      foto(i) {
        const [d, texto] = digitados[i];
        const [c, m] = [colada(d), marcada(d)];
        return {
          texto,
          conta: [`nome = '${d}'`, `colada: ${c === null ? "erro" : c}; com ?: ${m}`],
          barras: [sim("Colada acerta", certo[i]), sim("Com ? acerta", true)],
          grade: gradeColar,
        };
      },
    },
    formas: {
      titulo: "Qual forma guarda uma senha?",
      controle: "Como a senha foi guardada",
      legenda: "1 é sim. Só serve a forma que tem as três.",
      valores: faixa(0, formas.length - 1, 1),
      inicio: 0,
      mostrar: (i) => formas[i][0],
      foto(i) {
        const [, casas, texto] = formas[i];
        const n = casas.reduce((s, c) => s + c, 0);
        return {
          texto,
          conta: [`${n} de 3: ${n === 3 ? "serve" : "não serve"}`],
          barras: perguntas.map((p, r) => sim(p, casas[r])),
          grade: gradeFormas,
        };
      },
    },
    sal: {
      titulo: "Descobrir uma, abrir quantas?",
      controle: "Pessoas com a mesma senha",
      legenda: "Contas abertas quando alguém descobre um resumo. Linha cheia: SHA-1 sem sal. Linha tracejada: com sal.",
      valores: faixa(1, 10, 1),
      inicio: 2,
      mostrar: (n) => (n === 1 ? "1 pessoa" : `${n} pessoas`),
      foto(n) {
        return {
          texto: n === 1 ? "Com uma pessoa só, não há diferença." : "Sem sal, os resumos são iguais, e um palpite certo abre todas de uma vez.",
          conta: [`sem sal: ${n} ${n === 1 ? "conta" : "contas"}`, "com sal: 1 conta"],
          barras: [barra("Sem sal", n, 10, String(n)), barra("Com sal", 1, 10, "1")],
          ys: [n, 1],
          degraus: true,
        };
      },
    },
    lento: {
      titulo: "Lento para quem?",
      controle: "Tempo para conferir uma senha",
      legenda: "Horas para testar um milhão de palpites, um depois do outro.",
      valores: faixa(0, 500, 25),
      inicio: 250,
      mostrar: (ms) => `${ms} milésimos de segundo`,
      foto(ms) {
        const h = horas(ms);
        return {
          texto: ms === 0 ? "Se conferir não custa nada, testar um milhão também não." : ms < 100 ? "Quem entra nem percebe. Quem testa um milhão já espera horas." : "Quem entra espera meio segundo, ou menos. Quem testa um milhão espera dias.",
          conta: [`1 palpite: ${numero(ms / 1000, 3)} s`, `1 milhão: ${numero(ms * 1000)} s`, `ou ${numero(h)} horas`],
          barras: [barra("Horas", h, horas(500), numero(h))],
          ys: [h],
        };
      },
    },
  });
})();
