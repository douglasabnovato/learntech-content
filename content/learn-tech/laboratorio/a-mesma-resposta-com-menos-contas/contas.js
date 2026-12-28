// Somar de novo a cada pergunta, ou guardar o acumulado: as contas de cada jeito, feitas e contadas. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const ANO = 365;
  const contas = (n) => `${numero(n)} contas`;

  function somarDeNovo(dias, perguntas) {
    let feitas = 0;
    for (let p = 0; p < perguntas; p++) for (let d = 0; d < dias; d++) feitas++;
    return feitas;
  }
  // Uma soma por dia do ano, uma vez só. Depois, uma subtração por pergunta.
  function comAcumulado(perguntas) {
    let feitas = 0;
    for (let d = 0; d < ANO; d++) feitas++;
    for (let p = 0; p < perguntas; p++) feitas++;
    return feitas;
  }
  const quemGanha = (a, b) => {
    if (a === b) return "Os dois jeitos empatam.";
    const falta = numero(Math.abs(a - b));
    const plural = Math.abs(a - b) === 1 ? "conta" : "contas";
    return a < b ? `Somar de novo ainda ganha, por ${falta} ${plural}.` : `Guardar o acumulado ganha, por ${falta} ${plural}.`;
  };
  const foto = (dias, perguntas, maximo, extra = "") => {
    const a = somarDeNovo(dias, perguntas);
    const b = comAcumulado(perguntas);
    return {
      texto: quemGanha(a, b) + extra,
      conta: [`de novo: ${dias} × ${perguntas} = ${numero(a)}`, `acumulado: ${ANO} + ${perguntas} = ${numero(b)}`],
      barras: [barra("Somar de novo", a, maximo, contas(a)), barra("Com o acumulado", b, maximo, contas(b))],
      ys: [a, b],
    };
  };
  const legenda = "Linha cheia: somar de novo. Linha tracejada: com o acumulado, que quase não sobe.";
  const perguntas = (v) => `${v} ${v === 1 ? "pergunta" : "perguntas"}`;
  return motor({
    semana: {
      titulo: "Perguntas de uma semana",
      controle: "Perguntas, cada uma sobre 7 dias",
      legenda,
      valores: faixa(1, 100, 1),
      inicio: 10,
      mostrar: perguntas,
      foto: (v) => foto(7, v, 700),
    },
    ano: {
      titulo: "Perguntas do ano inteiro",
      controle: "Perguntas, cada uma sobre 365 dias",
      legenda,
      valores: faixa(1, 10, 1),
      inicio: 1,
      mostrar: perguntas,
      foto: (v) => foto(ANO, v, 3650, v === 1 ? " Para uma vez só, não compensa." : ""),
    },
    tamanho: {
      titulo: "O tamanho do intervalo",
      controle: "Dias em cada uma das 10 perguntas",
      legenda: "Linha cheia: somar de novo. Linha tracejada: com o acumulado, sempre igual.",
      valores: faixa(1, 80, 1),
      inicio: 5,
      mostrar: (v) => `${v} ${v === 1 ? "dia" : "dias"}`,
      foto: (v) => foto(v, 10, 800),
    },
  });
})();
