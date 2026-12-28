// Perguntas para uma regra, o registro selado e o prazo em dias úteis. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const grade = (regras, itens) => ({
    regras: regras.map((rotulo, r) => ({ rotulo, casas: itens.map(([, casas]) => casas[r]) })),
    separa: itens.map(() => false),
  });

  const perguntas = ["Quem", "O quê", "Quando", "Como se vê"];
  const frases = [
    ["Os acessos devem ser seguros", [0, 0, 0, 0], "Ninguém discorda, e ninguém sabe o que fazer."],
    ["Ana cuida dos acessos", [1, 0, 0, 0], "Há uma pessoa. Cuidar pode ser qualquer coisa."],
    ["Ana revê a lista de acessos", [1, 1, 0, 0], "Já se sabe o que fazer. Falta o prazo."],
    ["Ana revê a lista a cada 3 meses", [1, 1, 1, 0], "Falta a prova de que foi feito."],
    ["Ana revê a cada 3 meses e põe a data", [1, 1, 1, 1], "Agora é uma regra: basta abrir a lista e olhar a data."],
  ];

  // Selo de brinquedo: mistura a chave, o selo de antes e o texto. O de verdade usa HMAC.
  function selar(chave, anterior, texto) {
    let n = 7;
    for (const c of `${chave}|${anterior}|${texto}`) n = (n * 31 + c.charCodeAt(0)) % 1000003;
    return n;
  }
  function selarTudo(chave, textos) {
    let anterior = "inicio";
    return textos.map((texto) => ({ texto, selo: (anterior = selar(chave, anterior, texto)) }));
  }
  function conferir(chave, registro) {
    let anterior = "inicio";
    for (const [i, { texto, selo }] of registro.entries()) {
      if (selar(chave, anterior, texto) !== selo) return i + 1;
      anterior = selo;
    }
    return 0;
  }
  const chave = "chave da equipe";
  const textos = ["ana mudou o preço", "bruno removeu o cupom", "carla publicou", "ana trocou a foto", "bruno criou a oferta"];
  const certo = selarTudo(chave, textos);
  const trocado = textos.map((t, i) => (i === 1 ? "bruno criou o cupom" : t));
  const casos = [
    ["Ninguém mexeu", certo, "Tudo confere."],
    ["Trocaram a linha 2", certo.map((l, i) => (i === 1 ? { ...l, texto: trocado[1] } : l)), "O selo guardado não bate com o texto novo."],
    ["Apagaram a linha 2", certo.filter((_, i) => i !== 1), "A linha seguinte acusa: ela dependia do selo que sumiu."],
    ["Apagaram o fim, 4 e 5", certo.slice(0, 3), "O que sobrou está certo. Só uma cópia em outro lugar mostra a falta."],
    ["Refizeram com a chave", selarTudo(chave, trocado), "Quem tem a chave refaz todos os selos."],
  ].map(([nome, registro, texto]) => ({ nome, texto, mexeram: registro !== certo, linha: conferir(chave, registro), linhas: registro.length }));
  const gradeSelo = {
    regras: [
      { rotulo: "Mexeram", casas: casos.map((c) => Number(c.mexeram)) },
      { rotulo: "O selo acusa", casas: casos.map((c) => Number(c.linha > 0)) },
    ],
    separa: casos.map((c) => c.mexeram !== c.linha > 0),
  };

  const dias = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
  function prazo(soube) {
    const uteis = [];
    let corridos = 0;
    while (uteis.length < 3) {
      corridos++;
      const d = (soube + corridos) % 7;
      if (d < 5) uteis.push(dias[d]);
    }
    return { uteis, corridos };
  }

  const tres = ["Sigilo", "Integridade", "Disponível"];
  const incidentes = [
    ["O site cai na promoção", [1, 1, 0], "Disponibilidade: não está lá quando se precisa."],
    ["Vazam os salários", [0, 1, 1], "Sigilo: viu quem não devia."],
    ["Alguém altera um preço", [1, 0, 1], "Integridade: mudou quem não devia."],
    ["Embaralham os arquivos", [1, 0, 0], "O dado mudou e não dá para usar. Se também copiaram, quebra o sigilo."],
  ];

  return motor({
    regra: {
      titulo: "Isto é uma regra?",
      controle: "A frase",
      legenda: "1 é pergunta respondida. A regra está pronta quando as quatro têm resposta.",
      valores: faixa(0, frases.length - 1, 1),
      inicio: 0,
      mostrar: (i) => frases[i][0],
      foto(i) {
        const [, casas, texto] = frases[i];
        return {
          texto,
          conta: [`${casas.reduce((s, c) => s + c, 0)} de 4 respondidas`],
          barras: perguntas.map((p, r) => sim(p, casas[r])),
          grade: grade(perguntas, frases),
        };
      },
    },
    selo: {
      titulo: "O registro que denuncia",
      controle: "O que fizeram com as 5 linhas",
      legenda: "1 é sim. O ≠ marca onde mexeram e o selo não percebe.",
      valores: faixa(0, casos.length - 1, 1),
      inicio: 1,
      mostrar: (i) => casos[i].nome,
      foto(i) {
        const c = casos[i];
        return {
          texto: c.texto,
          conta: [`linhas no registro: ${c.linhas}`, c.linha ? `a linha ${c.linha} não confere` : "todas conferem"],
          barras: [sim("Mexeram", c.mexeram), sim("O selo acusa", c.linha > 0)],
          grade: gradeSelo,
        };
      },
    },
    prazo: {
      titulo: "Três dias úteis",
      controle: "Dia em que a empresa soube",
      legenda: "Dias corridos até o fim do prazo. A linha tracejada marca 3, quando não há fim de semana no meio.",
      valores: faixa(0, 6, 1),
      inicio: 4,
      mostrar: (d) => dias[d][0].toUpperCase() + dias[d].slice(1),
      foto(d) {
        const { uteis, corridos } = prazo(d);
        return {
          texto: `O prazo termina na ${uteis[2]}. ${corridos === 3 ? "São três dias seguidos." : "O fim de semana não conta."}`,
          conta: [uteis.join(", ")],
          barras: [barra("Dias corridos", corridos, 5, String(corridos))],
          lista: { itens: dias.map((nome, k) => ({ rotulo: nome, n: prazo(k).corridos })), maximo: 6, corte: 3 },
        };
      },
    },
    tres: {
      titulo: "O que se quebrou?",
      controle: "O que aconteceu",
      legenda: "1 é continua de pé, e 0 é quebrou. Um mesmo caso pode quebrar mais de uma.",
      valores: faixa(0, incidentes.length - 1, 1),
      inicio: 0,
      mostrar: (i) => incidentes[i][0],
      foto(i) {
        const [, casas, texto] = incidentes[i];
        return {
          texto,
          conta: [`quebrou: ${casas.filter((c) => !c).length} de 3`],
          barras: tres.map((t, r) => sim(t, casas[r])),
          grade: grade(tres, incidentes),
        };
      },
    },
  });
})();
