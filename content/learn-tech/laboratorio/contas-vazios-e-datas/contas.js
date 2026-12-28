// O vazio nas contas e a hora nas datas, com as dez reservas e os oito voos do capítulo. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const reais = (n) => numero(n);
  // [preço, desconto em %], na ordem do capítulo. null é o vazio.
  const reservas = [
    [200, 0],
    [200, 50],
    [200, 50],
    [220, 0],
    [200, null],
    [200, 10],
    [3000, 10],
    [3000, null],
    [800, 0],
    [null, 20],
  ];
  const soma = (l) => l.reduce((t, x) => t + x, 0);

  const aeroportos = [
    ["Juiz de Fora", "MG"],
    ["Belo Horizonte", "MG"],
    ["Rio, Galeão", "RJ"],
    ["Rio, Santos Dumont", "RJ"],
    ["Teresina", "PI"],
    ["Lisboa", null],
    ["Buenos Aires", null],
  ];
  const testes = [
    ["uf = 'MG'", (u) => u === "MG"],
    ["uf <> 'MG'", (u) => u !== null && u !== "MG"],
    ["uf vazia", (u) => u === null],
  ];
  const gradeUf = { regras: testes.map(([rotulo, f]) => ({ rotulo, casas: aeroportos.map(([, u]) => (f(u) ? 1 : 0)) })), separa: aeroportos.map(() => false) };

  const voos = [
    [1, "08:00"],
    [1, "10:00"],
    [1, "18:00"],
    [2, "08:00"],
    [2, "21:00"],
    [3, "08:00"],
    [4, "23:30"],
    [5, "09:00"],
  ].map(([dia, hora]) => ({ dia, hora, quando: `2026-03-0${dia} ${hora}` }));
  const entre = (v) => v.quando >= "2026-03-01" && v.quando <= "2026-03-02";
  const antes = (v) => v.quando >= "2026-03-01" && v.quando < "2026-03-03";
  const gradeDatas = {
    regras: [
      ["BETWEEN", entre],
      ["Antes do dia 3", antes],
    ].map(([rotulo, f]) => ({ rotulo, casas: voos.map((v) => (f(v) ? 1 : 0)) })),
    separa: voos.map((v) => entre(v) !== antes(v)),
  };

  return motor({
    media: {
      titulo: "Uma média, duas respostas",
      controle: "Reservas na conta",
      legenda: "Linha cheia: a média que pula os vazios. Linha tracejada: a que trata o vazio como zero.",
      valores: faixa(1, 10, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 reserva" : `${n} reservas`),
      foto(n) {
        const todos = reservas.slice(0, n).map(([, d]) => d);
        const cheios = todos.filter((d) => d !== null);
        const [pula, zero] = [soma(cheios) / cheios.length, soma(cheios) / n];
        const ultimo = todos.at(-1);
        return {
          texto: ultimo === null ? "Ninguém informou este desconto. Uma média não muda, e a outra desce." : n === 10 ? "17,5 ou 14? Só quem conhece o negócio sabe o que o vazio quer dizer." : `Desconto de ${ultimo}%. Entra nas duas contas.`,
          conta: [`pulando: ${soma(cheios)} ÷ ${cheios.length} = ${numero(pula, 1)}`, `como zero: ${soma(cheios)} ÷ ${n} = ${numero(zero, 1)}`],
          barras: [barra("Pula o vazio", pula, 50, `${numero(pula, 1)}%`), barra("Vazio é zero", zero, 50, `${numero(zero, 1)}%`)],
          ys: [pula, zero],
        };
      },
    },
    estado: {
      titulo: "Quem não está em Minas?",
      controle: "Aeroporto",
      legenda: "1 é verdadeiro, e 0 não é. Cada aeroporto tem um só 1, e as três fileiras fecham os 7.",
      valores: faixa(0, aeroportos.length - 1, 1),
      inicio: 0,
      mostrar: (v) => aeroportos[v][0],
      foto(v) {
        const u = aeroportos[v][1];
        return {
          texto: u === null ? "Fica fora do Brasil, e o estado está vazio. O “diferente de MG” não o acha." : u === "MG" ? "É de Minas. Fica fora da lista." : `O estado é ${u}, que é diferente de MG. Entra na lista.`,
          conta: [`uf: ${u ?? "vazia (NULL)"}`, "2 + 3 + 2 = 7"],
          barras: testes.map(([rotulo, f]) => sim(rotulo, f(u))),
          grade: gradeUf,
        };
      },
    },
    total: {
      titulo: "O total que cala e o que conta",
      controle: "Reservas somadas",
      legenda: "Linha cheia: vazio é zero, confirmado pela companhia. Linha tracejada: a soma que pula os vazios.",
      valores: faixa(0, 10, 1),
      inicio: 0,
      mostrar: (n) => (n === 1 ? "1 reserva" : `${n} reservas`),
      foto(n) {
        const parte = reservas.slice(0, n);
        const calado = soma(parte.filter(([p, d]) => p !== null && d !== null).map(([p, d]) => (p * (100 - d)) / 100));
        const honesto = soma(parte.filter(([p]) => p !== null).map(([p, d]) => (p * (100 - (d ?? 0))) / 100));
        const [p, d] = parte.at(-1) ?? [0, 0];
        return {
          texto: !n ? "Nada somado ainda." : p === null ? "Esta não tem preço. Ninguém sabe o valor: some sem ela, e diga que falta uma." : d === null ? `Sem desconto informado: a soma calada perde ${reais(p)} reais.` : "Preço e desconto conhecidos. Entra nas duas somas.",
          conta: [n ? `preço ${p ?? "vazio"}, desconto ${d ?? "vazio"}` : "nenhuma reserva", `diferença: ${reais(honesto - calado)}`],
          barras: [barra("Com o zero", honesto, 7500, reais(honesto)), barra("Pulando", calado, 7500, reais(calado))],
          ys: [honesto, calado],
        };
      },
    },
    datas: {
      titulo: "Os voos dos dias 1º e 2",
      controle: "Voo",
      legenda: "1 entrou na lista, e 0 não. O ≠ marca os voos do dia 2 que o BETWEEN perde.",
      valores: faixa(0, voos.length - 1, 1),
      inicio: 0,
      mostrar: (v) => `Dia ${voos[v].dia}, às ${voos[v].hora}`,
      foto(v) {
        const x = voos[v];
        return {
          texto: x.dia === 1 ? "Dia 1º: os dois jeitos acham." : x.dia === 2 ? "Dia 2, depois da meia-noite: o BETWEEN já parou." : "Fora do período. Os dois jeitos deixam de fora.",
          conta: [x.quando, "BETWEEN para em 2026-03-02 00:00"],
          barras: [sim("BETWEEN", entre(x)), sim("Antes do dia 3", antes(x))],
          grade: gradeDatas,
        };
      },
    },
  });
})();
