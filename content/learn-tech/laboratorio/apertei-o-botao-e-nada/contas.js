// Até onde o computador chegou, e quais testes mostram a peça ruim. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const vezes = (n) => (n === 1 ? "1 teste" : `${n} testes`);

  const etapas = ["Energia", "Teste inicial", "Procura", "Carregar", "Entrar"];
  const casos = [
    ["Nem luz, nem ventoinha", 0, "Comece de fora: tomada, cabo, chave da fonte."],
    ["Gira, e a tela fica preta", 1, "Veja monitor e cabo. Depois, memória, vídeo e processador."],
    ["Nenhum sistema encontrado", 2, "Olhe o disco: cabo, encaixe e a ordem de procura."],
    ["O desenho aparece e trava", 3, "Suspeite do disco, do sistema e, às vezes, da memória."],
    ["Entra, e os ícones não vêm", 4, "Suspeite dos programas de início e da conta da pessoa."],
  ];
  const gradeEtapas = {
    regras: etapas.map((rotulo, e) => ({ rotulo, casas: casos.map(([, passou]) => (e < passou ? 1 : 0)) })),
    separa: casos.map(() => false),
  };

  // Cada teste liga metade das peças que restam. Conta o pior caso.
  function aoMeio(pecas) {
    let n = 0;
    for (let resta = pecas; resta > 1; resta = Math.ceil(resta / 2)) n++;
    return n;
  }

  // Duas suspeitas, e o que cada teste mostraria em cada uma: 1 é funcionar.
  const compara = (a, b, casosA, casosB) => ({
    regras: [
      { rotulo: a, casas: casosA },
      { rotulo: b, casas: casosB },
    ],
    separa: casosA.map((c, i) => c !== casosB[i]),
  });
  const trocas = [
    ["Nada", false, false],
    ["Só o cabo", true, false],
    ["Só o disco", false, true],
    ["O cabo e o disco", true, true],
  ];
  const gradeTrocas = compara(
    "Se é o cabo",
    "Se é o disco",
    trocas.map(([, cabo]) => Number(cabo)),
    trocas.map(([, , disco]) => Number(disco)),
  );
  const encaixes = [
    [1, "A"],
    [1, "B"],
    [2, "A"],
    [2, "B"],
  ];
  const gradeEncaixes = compara(
    "Se é o pente 2",
    "Se é o encaixe B",
    encaixes.map(([pente]) => Number(pente !== 2)),
    encaixes.map(([, encaixe]) => Number(encaixe !== "B")),
  );
  const minuscula = (t) => t[0].toLowerCase() + t.slice(1);
  const palavra = (v) => (v ? "funciona" : "falha");
  const teste = (grade, i) => {
    const [a, b] = grade.regras;
    return {
      conta: [`${minuscula(a.rotulo)}: ${palavra(a.casas[i])}`, `${minuscula(b.rotulo)}: ${palavra(b.casas[i])}`],
      barras: [sim(a.rotulo, a.casas[i]), sim(b.rotulo, b.casas[i])],
      grade,
    };
  };

  return motor({
    etapas: {
      titulo: "Até onde chegou?",
      controle: "O que a pessoa vê",
      legenda: "1 é etapa que passou. As etapas vêm em ordem, de cima para baixo.",
      valores: faixa(0, casos.length - 1, 1),
      inicio: 1,
      mostrar: (i) => casos[i][0],
      foto(i) {
        const [, passou, texto] = casos[i];
        return {
          texto,
          conta: [`parou na etapa ${passou + 1}`],
          barras: etapas.map((e, k) => sim(e, k < passou)),
          grade: gradeEtapas,
        };
      },
    },
    meio: {
      titulo: "Dividir ao meio",
      controle: "Peças, com uma ruim entre elas",
      legenda: "Testes no pior caso. Linha cheia: um por um. Linha tracejada: metade por vez.",
      valores: faixa(2, 32, 1),
      inicio: 6,
      mostrar: (n) => `${n} peças`,
      foto(n) {
        const m = aoMeio(n);
        return {
          texto: n < 4 ? "Com tão poucas peças, os dois jeitos empatam." : "Cada teste ao meio tira metade das peças da dúvida.",
          conta: [`um por um: até ${vezes(n - 1)}`, `ao meio: até ${vezes(m)}`],
          barras: [barra("Um por um", n - 1, 31, String(n - 1)), barra("Ao meio", m, 31, String(m))],
          ys: [n - 1, m],
          degraus: true,
        };
      },
    },
    trocas: {
      titulo: "Uma mudança por vez",
      controle: "O que você trocou por um novo",
      legenda: "1 é funcionar depois da troca. O ≠ marca o teste que mostra qual peça era a ruim.",
      valores: faixa(0, trocas.length - 1, 1),
      inicio: 3,
      mostrar: (i) => trocas[i][0],
      foto(i) {
        const textos = ["Sem trocar nada, falha dos dois jeitos.", "Funcionou? Era o cabo. Falhou? É o disco.", "Funcionou? Era o disco. Falhou? É o cabo.", "Funciona dos dois jeitos, e você não sabe qual era."];
        return { texto: textos[i], ...teste(gradeTrocas, i) };
      },
    },
    encaixes: {
      titulo: "A peça ou o encaixe?",
      controle: "Pente e encaixe testados",
      legenda: "1 é ligar. O ≠ marca o teste que separa pente ruim de encaixe ruim.",
      valores: faixa(0, encaixes.length - 1, 1),
      inicio: 3,
      mostrar: (i) => `Pente ${encaixes[i][0]} no encaixe ${encaixes[i][1]}`,
      foto(i) {
        const textos = ["Liga dos dois jeitos. Não acusa ninguém.", "Se falhar, o ruim é o encaixe B.", "Se falhar, o ruim é o pente 2.", "Falha dos dois jeitos. Teste o pente em outro encaixe."];
        return { texto: textos[i], ...teste(gradeEncaixes, i) };
      },
    },
  });
})();
