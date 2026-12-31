// A reta e a raiz, o erro que se espalha, a corrida e L'Hôpital. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => (n || 0).toLocaleString("pt-BR", { maximumFractionDigits: casas }).replace("-", "−");
  /* Um gráfico com as linhas do molde: a curva vira trechos retos, e os eixos são tracejados. */
  function grafico({ de, ate, baixo, alto, h = 180 }) {
    const X = (x) => 24 + (272 * (x - de)) / (ate - de);
    const Y = (y) => h - 16 - ((h - 32) * (y - baixo)) / (alto - baixo);
    const ligacoes = [];
    const nos = [];
    const reta = (x1, y1, x2, y2, estado = "") => ligacoes.push({ x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), estado, peso: "" });
    const g = {
      reta,
      curva(f, estado = "", a = de, b = ate, n = 40) {
        for (let i = 0; i < n; i++) {
          const x = a + ((b - a) * i) / n;
          const v = a + ((b - a) * (i + 1)) / n;
          if ([f(x), f(v)].every((y) => y >= baixo && y <= alto)) reta(x, f(x), v, f(v), estado);
        }
        return g;
      },
      ponto(x, y, nome, estado = "") {
        nos.push({ nome, detalhe: "", x: X(x), y: Y(y), estado });
        return g;
      },
      pronto: (descricao) => ({ alto: h, nos, ligacoes, descricao }),
    };
    if (baixo <= 0 && alto >= 0) reta(de, 0, ate, 0, "talvez");
    if (de <= 0 && ate >= 0) reta(0, baixo, 0, alto, "talvez");
    return g;
  }
  return motor({
    raiz: {
      titulo: "A raiz pela reta",
      codigo: ["em 16: valor 4, taxa 0,125", "4 + 0,125 · (x − 16)", "compare com a raiz"],
      rodar(foto) {
        const reta = (x) => 4 + 0.125 * (x - 16), xs = [16.4, 20, 36];
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0, ate: 40, baixo: 0, alto: 7.6 });
          g.curva(Math.sqrt, "", 0, 40, 40);
          g.reta(0, reta(0), 40, reta(40), "usada");
          g.ponto(16, 4, "16");
          if (n > 1) g.ponto(xs[n - 1], reta(xs[n - 1]), br(xs[n - 1]), "atual");
          foto(linha, texto, [["Pela reta", reta], ["Erro", (x) => reta(x) - Math.sqrt(x)]].map(([nome, f]) => ({ nome, itens: xs.map((x, i) => item(br(x), i < n ? br(f(x), nome === "Erro" ? 4 : 3) : "?", i === n - 1 ? "atual" : "")) })), [], g.pronto("Curva da raiz e a reta que encosta nela no 16. Longe do 16, a reta passa por cima."));
        };
        ver(0, "Quanto é a raiz de 16,4? E a de 36? Use a reta que encosta em 16.", 0);
        ver(1, "Bem perto, a reta diz 4,05, e erra na quarta casa.", 1);
        ver(1, "Em 20, dez vezes mais longe, o erro é perto de cem vezes maior.", 2);
        ver(2, "Em 36, a reta diz 6,5, e a raiz é 6. Longe, ela não serve.", 3);
      },
    },
    erro: {
      titulo: "O erro que se espalha",
      codigo: ["lado com 1% a mais", "área: o quadrado", "volume: o cubo"],
      rodar(foto) {
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "De 10 para 10,1", itens: [["lado", 1], ["área", 2], ["volume", 3]].map(([nome, k], i) => item(nome, i < n ? `+${br(100 * (1.01 ** k - 1))}%` : "?", i === n - 1 ? "atual" : "")) }], []);
        ver(0, "Você mediu um lado com 1% de erro. De quanto é o erro na área?", 1);
        ver(1, "A área usa o lado duas vezes. Pela derivada, 2%; na conta, 2,01%.", 2);
        ver(2, "O volume, três vezes: cerca de 3%. O expoente multiplica o erro.", 3);
      },
    },
    corrida: {
      titulo: "Quem ganha a corrida",
      codigo: ["ln(x), x, x² e exp(x)", "aumente o x", "quem está na frente?"],
      rodar(foto) {
        const F = [["ln(x)", Math.log], ["x", (x) => x], ["x²", (x) => x * x], ["exp(x)", Math.exp]];
        const escreve = (v) => (v > 1e12 ? `${Math.floor(Math.log10(v)) + 1} algarismos` : br(v, v < 100 ? 1 : 0));
        const ver = (linha, texto, x) => foto(linha, texto, [{ nome: x ? `Com x em ${x}` : "As quatro", itens: F.map(([nome, f], i) => item(nome, x ? escreve(f(x)) : "?", x && i === 3 ? "pronto" : "")) }], []);
        ver(0, "Muito longe, qual das quatro é a maior?", 0);
        ver(1, "Em 2, a exponencial está pouco à frente.", 2);
        ver(1, "Em 10, ela já passa de 22 mil, e o quadrado, de 100 não passa.", 10);
        ver(2, "Em 100, ela tem 44 algarismos. O logaritmo mal chegou a 4,6.", 100);
      },
    },
    lhopital: {
      titulo: "Pode usar L'Hôpital?",
      codigo: ["a forma é 0/0 ou ∞/∞?", "derive em cima e embaixo", "o novo limite existe?"],
      rodar(foto) {
        const C = [["(x³ − 1)/ln(x)", "0/0"], ["(x² + 1)/(x + 1)", "2/2"]];
        const ver = (linha, texto, n, a, b) => foto(linha, texto, [{ nome: "Limites em 1", itens: C.map(([nome, forma], i) => item(nome, i < n ? forma : "?", i < n ? (i ? "marcado" : "pronto") : "")) }], [conta("O primeiro vai a", a), conta("O segundo vai a", b)]);
        ver(undefined, "Dois limites em 1. Em qual deles a regra pode ser usada?", 0, "…", "…");
        ver(0, "No primeiro, os dois vão a zero: pode.", 1, "…", "…");
        ver(1, "Derivando, fica 3x²/(1/x), que em 1 dá 3.", 1, "3", "…");
        ver(0, "No segundo, dá 2/2. Não pode, e nem precisa: a conta já é 1.", 2, "3", "1");
        ver(1, "Quem usou a regra mesmo assim achou 2x/1, ou seja, 2. Errado, e sem aviso.", 2, "3", "1, e não 2");
      },
    },
  });
})();
