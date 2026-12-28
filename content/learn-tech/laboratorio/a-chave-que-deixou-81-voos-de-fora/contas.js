// Oito voos chegam a uma tabela. A chave decide quem entra. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const voos = [
    [10, 1, "08:00"],
    [20, 1, "10:00"],
    [10, 1, "18:00"],
    [10, 2, "08:00"],
    [30, 2, "21:00"],
    [10, 3, "08:00"],
    [50, 4, "23:30"],
    [40, 5, "09:00"],
  ];

  // Entra quem ainda não tem, na tabela, outro voo com os mesmos valores nas colunas da chave.
  const carregar = (colunas) => {
    const vistos = new Set();
    return voos.map((v) => {
      const chave = v.slice(0, colunas).join("|");
      const entra = !vistos.has(chave);
      vistos.add(chave);
      return entra;
    });
  };
  const [porNumero, porDia, porHora] = [1, 2, 3].map(carregar);
  const quantos = (lista) => lista.filter(Boolean).length;
  const gradeVoos = {
    regras: [
      ["Só o número", porNumero],
      ["Número e dia", porDia],
      ["Com a hora", porHora],
    ].map(([rotulo, lista]) => ({ rotulo, casas: lista.map((e) => (e ? 1 : 0)) })),
    separa: voos.map(() => false),
  };

  const chaves = [
    ["Só o número", quantos(porNumero), "Curta demais: o mesmo número sai todo dia, e três voos ficam de fora."],
    ["Número e dia", quantos(porDia), "É o erro do banco da aula. Aqui, o voo 10 das 18h fica de fora."],
    ["Mais a hora", quantos(porHora), "A menor chave que nunca repete. Os oito entram."],
    ["Mais o destino", quantos(porHora), "Longa demais: entram os oito, e entraria também o voo 10 para dois lugares na mesma hora."],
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
    voos: {
      titulo: "Os oito voos, um por um",
      controle: "Voo que chega",
      legenda: "1 entrou, e 0 foi recusado. Só a chave com a hora deixa entrar os oito.",
      valores: faixa(0, voos.length - 1, 1),
      inicio: 0,
      mostrar: (v) => `Voo ${voos[v][0]}, dia ${voos[v][1]}, ${voos[v][2]}`,
      foto(v) {
        const texto = porNumero[v]
          ? "Primeiro voo com este número. Entra com qualquer das três chaves."
          : porDia[v]
            ? "Já houve um voo 10, em outro dia. Só a chave de uma coluna recusa."
            : "Já houve um voo 10 hoje, de manhã. Só com a hora na chave ele entra.";
        const ate = (lista) => quantos(lista.slice(0, v + 1));
        return {
          texto,
          conta: [`chegaram: ${v + 1}`, `na tabela, com número e dia: ${ate(porDia)}`],
          barras: [sim("Só o número", porNumero[v]), sim("Número e dia", porDia[v]), sim("Com a hora", porHora[v])],
          grade: gradeVoos,
        };
      },
    },
    chaves: {
      titulo: "Até onde a chave cresce?",
      controle: "Colunas na chave",
      legenda: "Uma barra por chave, com quantos dos oito voos entraram. Linha tracejada: todos os oito.",
      valores: faixa(0, chaves.length - 1, 1),
      inicio: 0,
      mostrar: (v) => chaves[v][0],
      foto(v) {
        const [, n, texto] = chaves[v];
        return {
          texto,
          conta: [`(${["numero", "dia", "hora", "destino"].slice(0, v + 1).join(", ")})`, `8 − ${n} = ${8 - n} de fora`].map(inteira),
          barras: [barra("Entraram", n, 8, `${n} de 8`), barra("De fora", 8 - n, 8, `${8 - n} de 8`)],
          lista: { itens: chaves.map(([rotulo, k]) => ({ rotulo, n: k })), maximo: 8, corte: 8 },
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
      titulo: "O voo mudou de horário",
      controle: "Reservas no voo",
      legenda: "Linha cheia: linhas que mudam com a chave longa. Linha tracejada: com o número inventado.",
      valores: faixa(0, 180, 20),
      inicio: 0,
      mostrar: (n) => (n ? `${n} reservas` : "Nenhuma reserva"),
      foto(n) {
        return {
          texto: n ? "Com a chave longa, a hora está copiada em cada reserva, e todas mudam juntas." : "Sem reservas, os dois desenhos dão o mesmo trabalho.",
          conta: [`chave longa: 1 voo + ${numero(n)} reservas = ${numero(n + 1)}`, "número inventado: 1 voo"].map(inteira),
          barras: [barra("Chave longa", n + 1, 181, numero(n + 1)), barra("Com número", 1, 181, "1")],
          ys: [n + 1, 1],
        };
      },
    },
  });
})();
