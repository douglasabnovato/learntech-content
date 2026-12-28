// Permissões do Linux: a trinca, a pasta da equipe, o que cada ação pede e a umask. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const grade = (rotulos, colunas) => ({
    regras: rotulos.map((rotulo, r) => ({ rotulo, casas: colunas.map((c) => Number(c[r])) })),
    separa: colunas.map(() => false),
  });
  const [R, W, X] = [4, 2, 1];
  const tem = (n, bit) => (n & bit) > 0;
  const letras = (n) => `${tem(n, R) ? "r" : "-"}${tem(n, W) ? "w" : "-"}${tem(n, X) ? "x" : "-"}`;
  const oct = (n) => n.toString(8).padStart(3, "0");
  // d: 6 para o dono, 3 para o grupo, 0 para os outros.
  const trinca = (n, d) => (n >> d) & 7;

  const bits = ["Ler", "Gravar", "Executar"];
  const trincas = faixa(0, 7, 1).map((n) => [R, W, X].map((b) => tem(n, b)));

  const quem = ["Dona entra", "Turma entra", "Outros entram", "Outros gravam"];
  const pastas = [
    [0o777, "Qualquer pessoa entra, cria e apaga."],
    [0o755, "Quem é de fora ainda entra e vê."],
    [0o750, "É o que a equipe pediu: a turma entra e vê, e quem é de fora não."],
    [0o700, "Só a dona. A turma ficou de fora."],
    [0o640, "Falta o x. Nem a dona entra."],
  ].map(([n, texto]) => ({
    n,
    texto,
    casas: [tem(trinca(n, 6), X), tem(trinca(n, 3), X), tem(trinca(n, 0), X), tem(trinca(n, 0), W) && tem(trinca(n, 0), X)],
  }));

  const pedidos = ["Pasta: x", "Pasta: w", "Arquivo: r", "Arquivo: w"];
  const acoes = [
    ["Ler o arquivo", [1, 0, 1, 0], "Chegar até ele pede o x em cada pasta do caminho."],
    ["Mudar o conteúdo", [1, 0, 0, 1], "Quem muda é o arquivo. A lista da pasta fica igual."],
    ["Apagar o arquivo", [1, 1, 0, 0], "Apagar mexe na lista da pasta. A permissão do arquivo não entra na conta."],
    ["Trocar o nome", [1, 1, 0, 0], "O nome mora na pasta, e não no arquivo."],
  ];

  const nasce = ["Turma lê", "Outros leem", "Dona entra"];
  const umasks = [0o022, 0o027, 0o077, 0o113, 0o133].map((u) => {
    const [arquivo, pasta] = [0o666 & ~u, 0o777 & ~u];
    return { u, arquivo, pasta, casas: [tem(trinca(arquivo, 3), R), tem(trinca(arquivo, 0), R), tem(trinca(pasta, 6), X)] };
  });

  return motor({
    chaves: {
      titulo: "Uma trinca, um número",
      controle: "Número",
      legenda: "1 é pode. Ler vale 4, gravar vale 2 e executar vale 1.",
      valores: faixa(0, 7, 1),
      inicio: 5,
      mostrar: (n) => `${n}`,
      foto(n) {
        const texto = ["Não pode nada.", "Só executa. Numa pasta, entra sem ver os nomes.", "Só grava. É raro.", "Grava e executa, sem ler. É raro.", "Só lê.", "Lê e executa. Numa pasta, vê os nomes e entra.", "Lê e grava. É o comum para um arquivo seu.", "Pode tudo."][n];
        return {
          texto,
          conta: [letras(n), `${[R, W, X].map((b) => n & b).join(" + ")} = ${n}`],
          barras: bits.map((b, r) => sim(b, trincas[n][r])),
          grade: grade(bits, trincas),
        };
      },
    },
    equipe: {
      titulo: "A pasta da equipe",
      controle: "Permissão da pasta",
      legenda: "1 é sim. O pedido: a dona e a turma entram, e quem é de fora não.",
      valores: faixa(0, pastas.length - 1, 1),
      inicio: 0,
      mostrar: (i) => oct(pastas[i].n),
      foto(i) {
        const { n, casas, texto } = pastas[i];
        return {
          texto,
          conta: [[6, 3, 0].map((d) => letras(trinca(n, d))).join(" ")],
          barras: quem.map((q, r) => sim(q, casas[r])),
          grade: grade(quem, pastas.map((p) => p.casas)),
        };
      },
    },
    acao: {
      titulo: "Que permissão falta?",
      controle: "O que você quer fazer",
      legenda: "1 é precisa. Pasta é a que guarda o arquivo.",
      valores: faixa(0, acoes.length - 1, 1),
      inicio: 0,
      mostrar: (i) => acoes[i][0],
      foto(i) {
        const [, casas, texto] = acoes[i];
        return {
          texto,
          conta: [`pasta: ${letras(casas[0] * X + casas[1] * W)}`, `arquivo: ${letras(casas[2] * R + casas[3] * W)}`],
          barras: pedidos.map((p, r) => sim(p, casas[r])),
          grade: grade(pedidos, acoes.map(([, c]) => c)),
        };
      },
    },
    umask: {
      titulo: "Com que permissão nasce?",
      controle: "umask",
      legenda: "1 é sim. Turma e outros leem o arquivo novo; a dona entra na pasta nova.",
      valores: faixa(0, umasks.length - 1, 1),
      inicio: 0,
      mostrar: (i) => oct(umasks[i].u),
      foto(i) {
        const { arquivo, pasta, casas } = umasks[i];
        return {
          texto: !casas[2] ? "A pasta nasce sem x, e nem a dona entra." : casas[1] ? "Todo mundo lê o que nasce. Só a dona grava." : casas[0] ? "A turma lê, e quem é de fora não." : "Só a dona lê e entra.",
          conta: [`arquivo: ${oct(arquivo)}`, `pasta: ${oct(pasta)}`],
          barras: nasce.map((q, r) => sim(q, casas[r])),
          grade: grade(nasce, umasks.map((u) => u.casas)),
        };
      },
    },
  });
})();
