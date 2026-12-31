// O download, o bico, a viagem sem radar e a pessoa 51. Sem tela.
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
    download: {
      titulo: "O download no segundo 4",
      codigo: ["um intervalo depois do 4", "megabytes ÷ tempo", "encolha o intervalo"],
      rodar(foto) {
        const f = (t) => 3 * t * t, hs = [1, 0.5, 0.1, 0.01];
        const v = (h) => (f(4 + h) - f(4)) / h;
        const ver = (linha, texto, n, valor = "…") => {
          const g = grafico({ de: 2.4, ate: 5.6, baixo: 0, alto: 94 });
          g.curva(f, "", 2.4, 5.5, 24);
          if (n) { const k = v(hs[n - 1]); g.reta(2.7, 48 - 1.3 * k, 5.5, 48 + 1.5 * k, "usada"); }
          g.ponto(4, 48, "4");
          foto(linha, texto, [{ nome: "Velocidade média, em MB/s", itens: hs.map((h, i) => item(`${br(h)} s`, i < n ? br(v(h)) : "?", i === n - 1 ? "atual" : "")) }], [conta("Velocidade em 4", valor)], g.pronto(`Curva do download${n ? `, com uma reta de inclinação ${br(v(hs[n - 1]))} que passa pelo ponto 4` : ", com o ponto 4 marcado"}.`));
        };
        ver(undefined, "Em t segundos chegaram 3t² megabytes. Que velocidade há no segundo 4?", 0);
        ver(1, "Do segundo 4 ao 5, a média é 27 megabytes por segundo.", 1);
        ver(2, "Em meio segundo, 25,5.", 2);
        ver(2, "Em um décimo, 24,3. A reta vai se encostando na curva.", 3);
        ver(2, "Em um centésimo, 24,03. O número para onde ela vai é a derivada: 24.", 4, "24 MB/s");
      },
    },
    bico: {
      titulo: "O bico",
      codigo: ["inclinação pela esquerda", "inclinação pela direita", "as duas concordam?"],
      rodar(foto) {
        const ver = (linha, texto, e, d, valor = "…") => {
          const g = grafico({ de: -2, ate: 2, baixo: -0.4, alto: 2.2, h: 160 });
          g.reta(-2, 2, 0, 0, e ? "usada" : "");
          g.reta(0, 0, 2, 2, d ? "usada" : "");
          foto(linha, texto, [{ nome: "Pela esquerda", itens: [-1, -0.1, -0.01].map((h) => item(br(h), e ? "−1" : "?")) }, { nome: "Pela direita", itens: [1, 0.1, 0.01].map((h) => item(br(h), d ? "1" : "?")) }], [conta("Derivada em 0", valor)], g.pronto("Gráfico do módulo de x: desce até o zero e sobe, com um bico."));
        };
        ver(undefined, "O módulo de x faz um bico em 0. Que inclinação ele tem ali?", 0, 0);
        ver(0, "Pela esquerda, sempre −1, por mais perto que se chegue.", 1, 0);
        ver(1, "Pela direita, sempre 1.", 1, 1);
        ver(2, "Os lados discordam. De perto, o bico continua bico: não há derivada.", 1, 1, "não existe");
      },
    },
    radar: {
      titulo: "A multa sem radar",
      codigo: ["distância ÷ tempo", "compare com o limite", "e em algum instante?"],
      rodar(foto) {
        const trechos = [["10h às 11h", 100], ["11h às 12h", 140]];
        const ver = (linha, texto, n, media, fim) => foto(linha, texto, [{ nome: "Quilômetros em cada hora", itens: trechos.map(([nome, k], i) => item(nome, i < n ? `${k} km` : "?", fim && i === 1 ? "marcado" : "")) }], [conta("Média da viagem", media ? "120 km/h" : "…"), conta("Limite da estrada", "110 km/h")]);
        ver(undefined, "Dois postos, a 240 km. Você passou às 10h e às 12h. Correu demais?", 0, false);
        ver(0, "São 240 km em 2 horas: média de 120.", 0, true);
        ver(1, "Pode ter ido devagar numa hora e depressa na outra. A média não muda.", 2, true);
        ver(2, "Em algum instante, o velocímetro marcou exatamente 120. É o valor médio.", 2, true, true);
      },
    },
    pessoa: {
      titulo: "A pessoa 51",
      codigo: ["duplas: x(x − 1)/2", "derivada: x − 0,5", "duplas de mais uma"],
      rodar(foto) {
        const c = (x) => (x * (x - 1)) / 2;
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Duplas possíveis", itens: [50, 51].map((x) => item(`${x} pessoas`, n > 1 ? br(c(x)) : "?")) }], [conta("Derivada em 50", n > 0 ? br(50 - 0.5) : "…"), conta("A pessoa 51", n > 1 ? br(c(51) - c(50)) : "…")]);
        ver(0, "Há 50 pessoas num grupo. Quantas duplas novas a próxima traz?", 0);
        ver(1, "A derivada em 50 diz: perto de 49,5 duplas por pessoa.", 1);
        ver(2, "A conta inteira diz 50, uma com cada pessoa. A derivada chegou perto.", 2);
      },
    },
  });
})();
