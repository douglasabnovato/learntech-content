// O vazio nas contas e a hora nas datas, com as participações, as exibições e os anúncios do capítulo. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  // Minutos de fala das onze participações, na ordem do tempo. null é o vazio.
  const minutos = [25, 15, null, 40, 10, 30, 40, 20, 0, null, 20];
  // Só leva ≈ a média que foi arredondada.
  const igual = (v) => (Number.isInteger(Math.round(v * 1e9) / 1e8) ? "=" : "≈");
  const soma = (l) => l.reduce((t, x) => t + x, 0);

  // Dia de maio, hora e de onde foi transmitida.
  const exibicoes = [
    ["Café da Rua", 4, "07:00", "ANT"],
    ["Café da Rua", 4, "19:00", "ANT"],
    ["Roda de Choro", 4, "20:00", "ANT"],
    ["Café da Rua", 5, "07:00", "ANT"],
    ["Plantão da Chuva", 5, "23:40", "ANT"],
    ["Café da Rua", 6, "07:00", "ANT"],
    ["Conta Outra", 6, "10:00", null],
    ["Roda de Choro", 6, "20:00", "SED"],
    ["Conta Outra", 7, "10:00", "ESC"],
  ].map(([nome, dia, hora, lugar]) => ({ nome, dia, hora, lugar, quando: `2026-05-0${dia} ${hora}` }));
  const lugares = { ANT: "Morro da Antena", SED: "Sede", ESC: "Escola" };
  const testes = [
    ["= 'ANT'", (l) => l === "ANT"],
    ["<> 'ANT'", (l) => l !== null && l !== "ANT"],
    ["vazio", (l) => l === null],
  ];
  const gradeLugar = { regras: testes.map(([rotulo, f]) => ({ rotulo, casas: exibicoes.map((e) => (f(e.lugar) ? 1 : 0)) })), separa: exibicoes.map(() => false) };

  const entre = (v) => v.quando >= "2026-05-04" && v.quando <= "2026-05-05";
  const antes = (v) => v.quando >= "2026-05-04" && v.quando < "2026-05-06";
  const gradeDatas = {
    regras: [
      ["BETWEEN", entre],
      ["Antes do dia 6", antes],
    ].map(([rotulo, f]) => ({ rotulo, casas: exibicoes.map((v) => (f(v) ? 1 : 0)) })),
    separa: exibicoes.map((v) => entre(v) !== antes(v)),
  };

  return motor({
    media: {
      titulo: "Uma média, duas respostas",
      controle: "Participações na conta",
      legenda: "Linha cheia: a média que pula os vazios. Linha tracejada: a que trata o vazio como zero.",
      valores: faixa(1, minutos.length, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 participação" : `${n} participações`),
      foto(n) {
        const todos = minutos.slice(0, n);
        const cheios = todos.filter((d) => d !== null);
        const [pula, zero] = [soma(cheios) / cheios.length, soma(cheios) / n];
        const ultimo = todos.at(-1);
        return {
          texto:
            ultimo === null
              ? "Ninguém anotou este tempo. Uma média não muda, e a outra desce."
              : n === minutos.length
                ? "Nesta rádio, vazio é “ninguém anotou”: vale 22,2. Noutro banco, pergunte."
                : ultimo === 0
                  ? "Foi e não falou: zero de verdade. Entra nas duas contas."
                  : `${ultimo} minutos anotados. Entra nas duas contas.`,
          conta: [`pulando: ${soma(cheios)} ÷ ${cheios.length} ${igual(pula)} ${numero(pula, 1)}`, `como zero: ${soma(cheios)} ÷ ${n} ${igual(zero)} ${numero(zero, 1)}`],
          barras: [barra("Pula o vazio", pula, 30, `${numero(pula, 1)} min`), barra("Vazio é zero", zero, 30, `${numero(zero, 1)} min`)],
          ys: [pula, zero],
        };
      },
    },
    lugar: {
      titulo: "Quais não saíram do Morro da Antena?",
      controle: "Exibição",
      legenda: "1 é verdadeiro, e 0 não é. Cada exibição tem um só 1, e as três fileiras fecham as 9.",
      valores: faixa(0, exibicoes.length - 1, 1),
      inicio: 0,
      mostrar: (v) => `${exibicoes[v].nome}, dia ${exibicoes[v].dia}, ${exibicoes[v].hora}`,
      foto(v) {
        const l = exibicoes[v].lugar;
        return {
          texto: l === null ? "Ninguém anotou de onde saiu, e o lugar está vazio. O “diferente” não a acha." : l === "ANT" ? "Saiu do Morro da Antena. Fica fora da lista." : `Lugar: ${lugares[l]}, diferente do Morro da Antena. Entra na lista.`,
          conta: [`transmitido: ${l ?? "vazio (NULL)"}`, "6 + 2 + 1 = 9"],
          barras: testes.map(([rotulo, f]) => sim(rotulo, f(l))),
          grade: gradeLugar,
        };
      },
    },
    total: {
      titulo: "O anúncio que falta combinar",
      controle: "Valor que a Feira vai pagar",
      legenda: "Linha cheia: o total depois de combinar o valor. Linha tracejada: os 160 que o SUM já dizia antes.",
      valores: faixa(0, 100, 10),
      inicio: 0,
      mostrar: (v) => (v ? `R$ ${v}` : "De graça"),
      foto(v) {
        const certos = soma([50, 80, 30]);
        return {
          texto: v ? `O relatório de R$ ${certos} deixava ${v} reais de fora, e não avisava.` : "Só neste caso trocar o vazio por zero estaria certo.",
          conta: [`50 + 80 + 30 + ${v} = ${certos + v}`, "antes: 160, e 1 sem valor"],
          barras: [barra("Combinado", certos + v, 260, `R$ ${certos + v}`), barra("SUM de antes", certos, 260, `R$ ${certos}`)],
          ys: [certos + v, certos],
        };
      },
    },
    datas: {
      titulo: "As exibições dos dias 4 e 5",
      controle: "Exibição",
      legenda: "1 entrou na lista, e 0 não. O ≠ marca as exibições do dia 5 que o BETWEEN perde.",
      valores: faixa(0, exibicoes.length - 1, 1),
      inicio: 0,
      mostrar: (v) => `${exibicoes[v].nome}, dia ${exibicoes[v].dia}, ${exibicoes[v].hora}`,
      foto(v) {
        const x = exibicoes[v];
        return {
          texto: x.dia === 4 ? "Dia 4: os dois jeitos acham." : x.dia === 5 ? "Dia 5, depois da meia-noite: o BETWEEN já parou." : "Fora do período. Os dois jeitos deixam de fora.",
          conta: [x.quando, "BETWEEN para em 2026-05-05 00:00"],
          barras: [sim("BETWEEN", entre(x)), sim("Antes do dia 6", antes(x))],
          grade: gradeDatas,
        };
      },
    },
  });
})();
