// Um terminal de mentira: pastas, padrões de nome, gravação e nomes a mais. Nada toca no computador. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const grade = (rotulos, colunas) => ({
    regras: rotulos.map((rotulo, r) => ({ rotulo, casas: colunas.map((c) => Number(c[r])) })),
    separa: colunas.map(() => false),
  });

  const casa = "/home/aluno";
  function entrar(onde, para) {
    const partes = para.startsWith("/") ? [] : onde.split("/").filter(Boolean);
    for (const p of para.replace(/^~/, casa.slice(1)).split("/")) {
      if (p === "..") partes.pop();
      else if (p && p !== ".") partes.push(p);
    }
    return `/${partes.join("/")}`;
  }
  const passos = [
    ["cd iso", "Sem barra na frente: procurou aqui dentro."],
    ["cd ..", "Subiu uma pasta."],
    ["cd curso", "Entrou na outra pasta, que está ao lado de iso."],
    ["cd ../iso", "Subiu e entrou na vizinha, em uma linha só."],
    ["cd /home", "Começou com barra: valeria de qualquer lugar."],
  ];
  let onde = casa;
  const lugares = passos.map(([comando, texto]) => {
    onde = entrar(onde, comando.slice(3));
    return { comando, texto, onde };
  });
  const pastas = ["/home", casa, `${casa}/iso`, `${casa}/curso`];
  const nomesPastas = ["home", "aluno", "iso", "curso"];

  const arquivos = ["foto1.jpg", "foto2.jpg", "foto10.jpg", "nota.txt"];
  const casar = (padrao, nome) =>
    new RegExp(`^${padrao.replaceAll(".", "\\.").replaceAll("*", ".*").replaceAll("?", ".")}$`).test(nome);
  const padroes = [
    ["foto?.jpg", "Um caractere só: a foto10 fica de fora."],
    ["foto*.jpg", "Qualquer coisa no meio: vieram as três fotos."],
    ["foto1*", "Começa com foto1. A foto10 também começa."],
    ["[fn]*.txt", "Começa com f ou com n, e termina em .txt."],
    ["*", "Tudo. Com rm, seria a pasta inteira."],
  ].map(([padrao, texto]) => ({ padrao, texto, achou: arquivos.map((a) => casar(padrao, a)) }));

  // Cada nome aponta para um conteúdo; o conteúdo só some com o último nome.
  const mudancas = [
    ["echo oi > praticas", [1, 0], "Um arquivo e um nome."],
    ["ln praticas porta", [1, 1], "O mesmo arquivo, agora com dois nomes."],
    ["rm praticas", [0, 1], "Saiu um nome. O conteúdo continua lá."],
    ["rm porta", [0, 0], "Saiu o último nome, e o conteúdo se foi."],
  ];
  const rotulos = ["praticas", "porta", "Conteúdo"];
  const comConteudo = (n) => [...n, n.some(Boolean)];

  return motor({
    onde: {
      titulo: "Onde eu estou?",
      controle: "Comando",
      legenda: "1 é onde você está depois do comando. Você começou em /home/aluno.",
      valores: faixa(0, passos.length - 1, 1),
      inicio: 0,
      mostrar: (i) => lugares[i].comando,
      foto(i) {
        const l = lugares[i];
        return {
          texto: l.texto,
          conta: [l.onde],
          barras: pastas.map((p, r) => sim(nomesPastas[r], p === l.onde)),
          grade: grade(nomesPastas, lugares.map((x) => pastas.map((p) => p === x.onde))),
        };
      },
    },
    padrao: {
      titulo: "Que nomes ele acha?",
      controle: "Padrão",
      legenda: "1 é nome achado. Teste com echo antes de usar com rm.",
      valores: faixa(0, padroes.length - 1, 1),
      inicio: 0,
      mostrar: (i) => padroes[i].padrao,
      foto(i) {
        const p = padroes[i];
        const n = p.achou.filter(Boolean).length;
        return {
          texto: p.texto,
          conta: [`achou ${n} de ${arquivos.length}`],
          barras: arquivos.map((a, r) => sim(a, p.achou[r])),
          grade: grade(arquivos, padroes.map((x) => x.achou)),
        };
      },
    },
    seta: {
      titulo: "Um sinal a mais",
      controle: "Vezes que você rodou echo",
      legenda: "Linhas no arquivo. Linha cheia: com >>, que acrescenta. Linha tracejada: com >, que grava por cima.",
      valores: faixa(1, 8, 1),
      inicio: 3,
      mostrar: (n) => (n === 1 ? "1 vez" : `${n} vezes`),
      foto(n) {
        return {
          texto: n === 1 ? "Na primeira vez, os dois sinais dão no mesmo." : `Com >, ${n === 2 ? "a primeira linha se perdeu" : `${n - 1} linhas se perderam`}, sem aviso.`,
          conta: [`com >>: ${n} ${n === 1 ? "linha" : "linhas"}`, "com >: 1 linha"],
          barras: [barra("Com >>", n, 8, String(n)), barra("Com >", 1, 8, "1")],
          ys: [n, 1],
          degraus: true,
        };
      },
    },
    nomes: {
      titulo: "Dois nomes, um arquivo",
      controle: "Comando",
      legenda: "1 é existe. O conteúdo dura enquanto houver um nome para ele.",
      valores: faixa(0, mudancas.length - 1, 1),
      inicio: 0,
      mostrar: (i) => mudancas[i][0],
      foto(i) {
        const [, nomes, texto] = mudancas[i];
        const casas = comConteudo(nomes);
        return {
          texto,
          conta: [`nomes: ${nomes[0] + nomes[1]}`],
          barras: rotulos.map((r, k) => sim(r, casas[k])),
          grade: grade(rotulos, mudancas.map(([, n]) => comConteudo(n))),
        };
      },
    },
  });
})();
