// As quatro apostas de uma ideia, a régua combinada e o preço de descobrir tarde. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const semanas = (n) => `${n} ${n === 1 ? "semana" : "semanas"}`;

  // Cada aposta fica em cima da anterior: a que cai derruba as de cima.
  const passos = ["Procuram", "Já tentaram", "Usam", "Pagam"];
  const quedas = [
    ["Todas verdadeiras", "As quatro apostas estão de pé: há negócio."],
    ["O problema não existe", "Caiu a de baixo, e caiu a pilha inteira. É por ela que se começa."],
    ["O problema incomoda pouco", "Acham a ideia bonita e não usam."],
    ["A solução não resolve", "Procuram, baixam e abandonam."],
    ["Ninguém paga", "Usam, e a conta não fecha."],
  ];
  const firme = (passo, queda) => queda === 0 || passo < queda - 1;
  const gradePilha = {
    regras: passos.map((rotulo, p) => ({ rotulo, casas: quedas.map((_, q) => (firme(p, q) ? 1 : 0)) })),
    separa: quedas.map(() => false),
  };

  const decisoes = [
    ["Segue", (n) => n >= 6, "O teste passou. Segue para um teste da solução."],
    ["Grupo menor", (n) => n >= 3 && n < 6, "O problema é de um grupo menor. Descubra qual e teste com ele."],
    ["Troca", (n) => n < 3, "Quase ninguém tem o problema. Troque de problema."],
  ];
  const respostas = faixa(0, 10, 1);
  const gradeRegua = {
    regras: decisoes.map(([rotulo, serve]) => ({ rotulo, casas: respostas.map((n) => (serve(n) ? 1 : 0)) })),
    separa: respostas.map(() => false),
  };

  const app = 12;
  const todasSim = (n) => 100 / 2 ** n;
  const casas = (n) => (n < 3 ? 0 : n < 5 ? 1 : 2);

  return motor({
    pilha: {
      titulo: "Qual aposta derruba as outras?",
      controle: "Aposta falsa",
      legenda: "1 quer dizer que a pessoa chega até ali. Cada coluna é uma posição da régua.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (q) => quedas[q][0],
      foto(q) {
        const de = passos.filter((_, p) => firme(p, q)).length;
        return {
          texto: quedas[q][1],
          conta: [`apostas de pé: ${de} de 4`],
          barras: passos.map((nome, p) => sim(nome, firme(p, q))),
          grade: gradePilha,
        };
      },
    },
    regua: {
      titulo: "A régua combinada antes",
      controle: "Quantas de 10 pessoas mostraram o problema",
      legenda: "1 marca a decisão. Cada coluna é um resultado, de 0 a 10.",
      valores: respostas,
      inicio: 5,
      mostrar: (n) => `${n} de 10`,
      foto(n) {
        const [, , texto] = decisoes.find(([, serve]) => serve(n));
        return {
          texto,
          conta: [n >= 6 ? `${n} ≥ 6: passou da régua` : `${n} < 6: não chegou à régua`],
          barras: decisoes.map(([nome, serve]) => sim(nome, serve(n))),
          grade: gradeRegua,
        };
      },
    },
    custo: {
      titulo: "Descobrir cedo ou descobrir tarde",
      controle: "Semanas desde o começo",
      legenda: "Em semanas, quando o problema não existe. Linha cheia: quem programa antes. Linha tracejada: quem conversa antes.",
      valores: faixa(0, app, 1),
      inicio: 1,
      mostrar: (s) => (s ? semanas(s) : "O começo"),
      foto(s) {
        const conversa = Math.min(s, 1);
        const texto = !s
          ? "Os dois jeitos ainda não gastaram nada."
          : s < app
            ? "Quem conversou já sabe que o problema não existe. Quem programa ainda não perguntou."
            : "O aplicativo ficou pronto, e só agora alguém diz que não precisa dele.";
        return {
          texto,
          conta: [`${s} − ${conversa} = ${semanas(s - conversa)} a mais`],
          barras: [barra("Programar antes", s, app, String(s)), barra("Conversar antes", conversa, app, String(conversa))],
          ys: [s, conversa],
        };
      },
    },
    acaso: {
      titulo: "Duas pessoas não bastam",
      controle: "Pessoas ouvidas",
      legenda: "Só metade das pessoas tem o problema. A linha mostra a chance de todas as ouvidas dizerem que têm.",
      valores: faixa(1, 10, 1),
      inicio: 2,
      mostrar: (n) => (n === 1 ? "1 pessoa" : `${n} pessoas`),
      foto(n) {
        const p = `${numero(todasSim(n), casas(n))}%`;
        return {
          texto: n < 4 ? "Por sorte, todas podem dizer sim. E você sai achando que é todo mundo." : n < 7 ? "Ficou difícil acertar só por sorte." : "Tanta gente dizer sim por sorte quase não acontece.",
          conta: [`1 chance em ${numero(2 ** n)}, ${n < 4 ? "ou" : "perto de"} ${p}`],
          barras: [barra("Todas dizem sim", todasSim(n), 100, p)],
          ys: [todasSim(n)],
        };
      },
    },
  });
})();
