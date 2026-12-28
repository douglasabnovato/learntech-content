// Quantas páginas e links um site de perguntas tem, e o que quebra ao publicar. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const casas = (lista, f) => lista.map((x) => (f(x) ? 1 : 0));

  const paginas = (perguntas) => perguntas * 4 + 2;
  const links = (perguntas) => perguntas * 7 + 2;
  const visitas = (erros) => 6 + 4 * erros * 2;

  // [o que a página pede, abre com dois cliques no Windows, abre publicado em /perguntas/, por quê]. O lado do computador foi conferido no navegador.
  const caminhos = [
    ["estilo.css", true, true, "Caminho relativo: vale nos dois lugares."],
    ["/estilo.css", false, false, "A barra procura na raiz, e o site está dentro de uma pasta."],
    ["C:/site/estilo.css", true, false, "Esse caminho só existe no seu computador."],
    ["foto.jpg, e o arquivo é Foto.JPG", true, false, "Para o Windows, é o mesmo nome. Para o Linux, são dois."],
    ["../estilo.css, de uma subpasta", true, true, "Sobe uma pasta e acha o arquivo, nos dois lugares."],
  ];
  const gradeCaminhos = {
    regras: [
      { rotulo: "No Windows", casas: casas(caminhos, (c) => c[1]) },
      { rotulo: "No servidor", casas: casas(caminhos, (c) => c[2]) },
    ],
    separa: caminhos.map((c) => c[1] !== c[2]),
  };

  const trocar = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  const deUmaVez = (t) => t.replace(/[&<>"]/g, (c) => trocar[c]);
  const emEtapas = (t) => ["<", ">", '"', "&"].reduce((s, c) => s.replaceAll(c, trocar[c]), t);
  // O que o navegador mostra: some com as etiquetas e lê os códigos, cada um uma vez só.
  const mostra = (html) => html.replace(/<[^>]*>/g, "").replace(/&(amp|lt|gt|quot);/g, (_, n) => ({ amp: "&", lt: "<", gt: ">", quot: '"' })[n]);
  const textos = ["Olá", "R & B", "<h1>", "&lt;", '"oi"'];
  const jeitos = [
    ["Sem limpeza", (t) => t],
    ["Em etapas", emEtapas],
    ["De uma vez", deUmaVez],
  ];
  const certo = (jeito, t) => mostra(jeito(t)) === t;
  const gradeTextos = {
    regras: jeitos.map(([rotulo, jeito]) => ({ rotulo, casas: casas(textos, (t) => certo(jeito, t)) })),
    separa: textos.map(() => false),
  };

  return motor({
    contar: {
      titulo: "Conte antes de escrever",
      controle: "Perguntas",
      legenda: "Linha cheia: links. Linha tracejada: páginas. As duas crescem junto com as perguntas.",
      valores: faixa(1, 30, 1),
      inicio: 4,
      mostrar: (n) => (n === 1 ? "1 pergunta" : `${n} perguntas`),
      foto(n) {
        return {
          texto: n < 5 ? "Ainda dá para escrever à mão." : `São ${paginas(n)} rodapés para mudar à mão. Com o molde, é um só.`,
          conta: [`páginas: ${n} × 4 + 2 = ${numero(paginas(n))}`, `links: ${n} × 7 + 2 = ${numero(links(n))}`],
          barras: [barra("Links", links(n), 212, numero(links(n))), barra("Páginas", paginas(n), 212, numero(paginas(n)))],
          ys: [links(n), paginas(n)],
        };
      },
    },
    caminho: {
      titulo: "O caminho de quem erra",
      controle: "Erros em cada pergunta",
      legenda: "Linha cheia: páginas visitadas com os erros. Linha tracejada: acertando tudo.",
      valores: faixa(0, 3, 1),
      inicio: 0,
      mostrar: (e) => (e === 0 ? "Nenhum erro" : e === 1 ? "1 erro em cada" : `${e} erros em cada`),
      foto(e) {
        return {
          texto: e ? "Cada erro soma duas páginas: a que explica e a volta à pergunta." : "Início, quatro perguntas e fim.",
          conta: [`6 + 4 × ${e} × 2 = ${visitas(e)}`],
          barras: [barra("Com os erros", visitas(e), 30, numero(visitas(e))), barra("Sem errar", 6, 30, "6")],
          ys: [visitas(e), 6],
        };
      },
    },
    publicar: {
      titulo: "Funciona aqui. E lá?",
      controle: "O que a página pede",
      legenda: "1 é abrir, e 0 é não achar. O ≠ marca o que só quebra depois de publicar.",
      valores: faixa(0, caminhos.length - 1, 1),
      inicio: 0,
      mostrar: (v) => `Pede ${caminhos[v][0]}`,
      foto(v) {
        const [, aqui, la, texto] = caminhos[v];
        return { texto, conta: ["aqui: no Windows", "lá: Linux, em /perguntas/"], barras: [sim("No Windows", aqui), sim("No servidor", la)], grade: gradeCaminhos };
      },
    },
    limpeza: {
      titulo: "O texto que parece código",
      controle: "Texto da opção",
      legenda: "1 quer dizer que a tela mostra o texto certo. Só a troca de uma vez acerta todos.",
      valores: faixa(0, textos.length - 1, 1),
      inicio: 2,
      mostrar: (v) => `O texto é ${textos[v]}`,
      foto(v) {
        const t = textos[v];
        const erra = jeitos.filter(([, jeito]) => !certo(jeito, t)).map(([rotulo]) => rotulo.toLowerCase());
        return {
          texto: erra.length ? `Sai errado ${erra.join(" e ")}.` : "Os três jeitos mostram certo, e o erro passa despercebido.",
          conta: [`em etapas: ${emEtapas(t)}`, `de uma vez: ${deUmaVez(t)}`],
          barras: jeitos.map(([rotulo, jeito]) => sim(rotulo, certo(jeito, t))),
          grade: gradeTextos,
        };
      },
    },
  });
})();
