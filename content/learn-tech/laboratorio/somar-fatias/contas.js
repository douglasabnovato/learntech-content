// As fatias de x² + x, o seno com sinal, a viagem e a altura média. Sem tela.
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
      /* Uma fatia em pé, do eixo até a altura y. */
      fatia(x1, x2, y, estado = "usada") {
        reta(x1, 0, x1, y, estado);
        reta(x1, y, x2, y, estado);
        reta(x2, y, x2, 0, estado);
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
    fatias: {
      titulo: "Fatias cada vez mais finas",
      codigo: ["corte de 0 a 1 em fatias", "altura da esquerda: falta", "altura da direita: sobra", "afine e repita"],
      rodar(foto) {
        const f = (x) => x * x + x, ns = [2, 4, 10, 100];
        const soma = (n, lado) => Array.from({ length: n }, (_, i) => f((i + lado) / n) / n).reduce((a, b) => a + b, 0);
        const ver = (linha, texto, e, d, valor = "…") => {
          const g = grafico({ de: 0, ate: 1, baixo: 0, alto: 2, h: 110 }), n = ns[Math.max(e, 1) - 1], lado = d === e && e === 1 ? 1 : 0;
          if (e && n <= 10) for (let i = 0; i < n; i++) if (f((i + lado) / n) > 0) g.fatia(i / n, (i + 1) / n, f((i + lado) / n));
          g.curva(f);
          const fila = (nome, l, k) => ({ nome, itens: ns.map((m, i) => item(`${m} fatias`, i < k ? br(soma(m, l), 4) : "?", i === k - 1 ? "atual" : "")) });
          foto(linha, texto, [fila("Pela esquerda", 0, e), fila("Pela direita", 1, d)], [conta("Área", valor)], g.pronto(`Curva de x² + x de 0 a 1${e ? (n <= 10 ? `, com ${n} fatias` : ", com fatias finas demais para desenhar") : ""}.`));
        };
        ver(0, "Qual é a área embaixo de x² + x, de 0 a 1? Não é triângulo nem retângulo.", 0, 0);
        ver(1, "Duas fatias, com a altura da esquerda: 0,375. Falta muito.", 1, 0);
        ver(2, "Com a altura da direita, 1,375. Sobra muito. A área está no meio.", 1, 1);
        ver(3, "Com 4 fatias, entre 0,5938 e 1,0938.", 2, 2);
        ver(3, "Com 10, entre 0,735 e 0,935.", 3, 3);
        ver(3, "Com 100, os dois quase se encostam. Vão para 5/6.", 4, 4, "5/6");
      },
    },
    sinal: {
      titulo: "O que sobe e o que desce",
      codigo: ["acima do eixo, soma", "abaixo do eixo, tira", "para o chão, some os módulos"],
      rodar(foto) {
        const ver = (linha, texto, n, total = "…", chao = "…") => {
          const g = grafico({ de: 0, ate: 2 * Math.PI, baixo: -1.2, alto: 1.2, h: 150 });
          g.curva(Math.sin, n === 1 ? "usada" : "", 0, Math.PI, 20).curva(Math.sin, n === 2 ? "usada" : "", Math.PI, 2 * Math.PI, 20);
          foto(linha, texto, [{ nome: "Os pedaços", itens: [item("de 0 a π", n > 0 ? "2" : "?", n === 1 ? "atual" : ""), item("de π a 2π", n > 1 ? "−2" : "?", n === 2 ? "atual" : "")] }], [conta("Integral", total), conta("Chão percorrido", chao)], g.pronto("Seno de 0 a 2π: um morro acima do eixo e um vale igual abaixo."));
        };
        ver(undefined, "O seno é a velocidade de alguém que vai e volta. Quanto dá a integral?", 0);
        ver(0, "Na primeira metade, a velocidade é positiva: 2 para a frente.", 1);
        ver(1, "Na segunda, é negativa: 2 para trás. A área conta com sinal.", 2);
        ver(1, "Somando, 0. A pessoa acabou onde começou.", 3, "0");
        ver(2, "Mas gastou sola: 2 mais 2, sem o sinal, são 4.", 3, "0", "4");
      },
    },
    viagem: {
      titulo: "Dois trechos da viagem",
      codigo: ["minutos ÷ 60 = horas", "distância = km/h × horas", "some os trechos"],
      rodar(foto) {
        const ver = (linha, texto, n, valor = "…") => {
          const g = grafico({ de: 0, ate: 30, baixo: 0, alto: 100, h: 130 });
          g.fatia(0, 10, 60, n === 1 ? "usada" : "").fatia(10, 30, 90, n === 2 ? "usada" : "");
          foto(linha, texto, [{ nome: "Os trechos", itens: [item("10 min a 60", n > 0 ? "10 km" : "?", n === 1 ? "atual" : ""), item("20 min a 90", n > 1 ? "30 km" : "?", n === 2 ? "atual" : "")] }], [conta("Total", valor)], g.pronto("Velocidade no tempo: um retângulo de altura 60 até 10 minutos, e outro de altura 90 até 30 minutos."));
        };
        ver(undefined, "Um carro anda 10 minutos a 60 km/h e 20 minutos a 90. Quanto andou?", 0);
        ver(1, "Dez minutos são 1/6 de hora. A 60 por hora, são 10 km.", 1);
        ver(1, "Vinte minutos são 1/3 de hora. A 90 por hora, 30 km.", 2);
        ver(2, "A área das duas fatias é a distância: 40 km.", 3, "40 km");
      },
    },
    media: {
      titulo: "A altura média",
      codigo: ["integral de x², de 0 a 3", "divida pelo tamanho, 3", "retângulo de mesma área"],
      rodar(foto) {
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0, ate: 3, baixo: 0, alto: 9, h: 150 });
          g.curva((x) => x * x);
          if (n > 1) g.fatia(0, 3, 3);
          foto(linha, texto, [{ nome: "As contas", itens: [item("integral", n > 0 ? "9" : "?", n === 1 ? "atual" : ""), item("tamanho", "3"), item("média", n > 1 ? "3" : "?", n > 1 ? "pronto" : "")] }], [conta("Média das pontas", n > 2 ? "4,5" : "…")], g.pronto(`Curva de x² de 0 a 3${n > 1 ? ", e um retângulo de altura 3 com a mesma área" : ""}.`));
        };
        ver(undefined, "x² vai de 0 a 9 neste trecho. Qual é a altura média?", 0);
        ver(0, "A área embaixo da curva é 9.", 1);
        ver(1, "Dividida pelo tamanho do trecho, dá altura 3.", 2);
        ver(2, "O retângulo de altura 3 tem a mesma área que a curva.", 2);
        ver(2, "A média das pontas daria 4,5: ela esquece que a curva demora a subir.", 3);
      },
    },
  });
})();
