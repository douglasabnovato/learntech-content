// A bisseção, a falsa posição, a função que engana perto do zero e a raiz que só encosta. Sem tela.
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
  const f = (x) => x ** 3 - x - 2;
  const RAIZ = 1.5213797068;
  return motor({
    meio: {
      titulo: "Corte ao meio",
      codigo: ["sinais opostos nas pontas", "ache o meio", "fique com a troca de sinal", "repita"],
      rodar(foto) {
        let a = 1, b = 2;
        const feitos = [];
        const ver = (linha, texto) => {
          const g = grafico({ de: 0.9, ate: 2.1, baixo: -2.5, alto: 4.6, h: 120 });
          g.curva(f).reta(a, 0, b, 0, "usada");
          g.reta(a, -0.6, a, 0.6, "usada");
          g.reta(b, -0.6, b, 0.6, "usada");
          foto(linha, texto, [{ nome: "Os meios", itens: feitos.length ? feitos.map(([x, y], i) => item(br(x, 5), br(y, 4), i === feitos.length - 1 ? "atual" : "")) : [item("nenhum ainda")] }], [conta("Trecho", `de ${br(a, 5)} a ${br(b, 5)}`), conta("Tamanho", br(b - a, 5))], g.pronto(`Curva de x³ − x − 2, com o trecho de ${br(a, 5)} a ${br(b, 5)} marcado no eixo.`));
        };
        ver(0, "x³ − x − 2 vale −2 em 1, e 4 em 2. Cruzou o zero no meio.");
        const falas = ["No meio, deu negativo. A raiz está à direita.", "Deu positivo. Agora, à esquerda.", "Positivo de novo: à esquerda.", "Ainda à esquerda.", "À esquerda. A cada corte, metade do tamanho."];
        falas.forEach((fala, i) => {
          const m = (a + b) / 2;
          feitos.push([m, f(m)]);
          if (f(m) < 0) a = m;
          else b = m;
          ver(i ? 3 : 2, fala);
        });
      },
    },
    falsa: {
      titulo: "Corte onde a reta cruza",
      codigo: ["ligue as pontas com uma reta", "corte onde ela dá zero", "uma ponta fica presa", "compare com o meio"],
      rodar(foto) {
        let a = 1, m1 = 1, m2 = 2, m = 0;
        const x = [], b = 2;
        for (let i = 0; i < 5; i++) {
          x.push((a * f(b) - b * f(a)) / (f(b) - f(a)));
          a = x[i];
          m = (m1 + m2) / 2;
          if (f(m) < 0) m1 = m;
          else m2 = m;
        }
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0.9, ate: 2.1, baixo: -2.5, alto: 4.6, h: 120 });
          g.curva(f);
          const e = n > 1 ? x[n - 2] : 1;
          if (n && n < 6) g.reta(e, f(e), 2, 4, "usada");
          foto(linha, texto, [{ nome: "Os cortes", itens: x.map((v, i) => item(`${i + 1}º`, i < n ? br(v, 5) : "?", i === n - 1 ? "atual" : "")) }], [conta("Erro no 5º", n > 4 ? br(RAIZ - x[4], 4) : "…"), conta("Erro do meio, no 5º", n > 5 ? br(Math.abs(m - RAIZ), 4) : "…")], g.pronto(`Curva de x³ − x − 2${n && n < 6 ? `, e a reta que liga o ponto de x = ${br(e, 5)} ao de x = 2` : ""}.`));
        };
        ver(0, "Em 1, vale −2, e em 2, vale 4. A raiz deve estar mais perto do 1.", 0);
        ver(1, "A reta cruza o zero aqui. É o primeiro corte.", 1);
        ver(2, "Deu negativo: troca-se a ponta da esquerda. O 2 continua.", 2);
        ver(2, "Outra vez. O 2 nunca sai do lugar, e o trecho não encolhe até zero.", 3);
        ver(1, "O quarto corte anda cada vez menos.", 4);
        ver(1, "No quinto, falta pouco mais de um milésimo.", 5);
        ver(3, "Aqui, ganhou do meio. Numa curva muito dobrada, perderia.", 6);
      },
    },
    engana: {
      titulo: "Pequena, e longe da raiz",
      codigo: ["f(x) = x⁴, raiz em 0", "pare se f(x) < 0,001", "quanto falta até a raiz?"],
      rodar(foto) {
        const xs = [0.5, 0.3, 0.1];
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0, ate: 0.6, baixo: 0, alto: 0.13, h: 110 });
          g.curva((x) => x ** 4);
          if (n) g.reta(xs[n - 1], 0, xs[n - 1], xs[n - 1] ** 4 + 0.012, "usada");
          foto(linha, texto, [{ nome: "f(x)", itens: xs.map((x, i) => item(`x = ${br(x)}`, i < n ? br(x ** 4, 4) : "?", i === n - 1 ? (n === 3 ? "marcado" : "atual") : "")) }], [conta("Distância até a raiz", n ? br(xs[n - 1]) : "…")], g.pronto(`Curva de x⁴ de 0 a 0,6, quase deitada perto do zero${n ? `, com o ponto x = ${br(xs[n - 1])}` : ""}.`));
        };
        ver(0, "A raiz de x⁴ é 0. Mas a curva chega lá quase deitada.", 0);
        ver(1, "Em 0,5, ainda é grande para a regra.", 1);
        ver(1, "Em 0,3, também.", 2);
        ver(1, "Em 0,1, passou na regra: 0,0001. O programa para.", 3);
        ver(2, "E a raiz ainda está a 0,1 dali. Olhe também o tamanho do trecho.", 3);
      },
    },
    encosta: {
      titulo: "A raiz que só encosta",
      codigo: ["f(x) = (x − 1)²", "veja os sinais nas pontas", "não trocou: nada a cortar", "procure o fundo"],
      rodar(foto) {
        const q = (x) => (x - 1) ** 2;
        const ver = (linha, texto, n, fala = "…") => {
          const g = grafico({ de: 0, ate: 2.4, baixo: -0.3, alto: 2, h: 120 });
          g.curva(q, n > 2 ? "usada" : "");
          foto(linha, texto, [{ nome: "f(x)", itens: [item("em 0", n > 0 ? br(q(0)) : "?", n === 1 ? "atual" : ""), item("em 1", n > 2 ? br(q(1)) : "?", n > 2 ? "pronto" : ""), item("em 2", n > 0 ? br(q(2)) : "?", n === 1 ? "atual" : "")] }], [conta("Bisseção", fala)], g.pronto("Parábola que desce, encosta no eixo em x = 1 e sobe, sem passar para baixo."));
        };
        ver(0, "Esta parábola tem raiz. A bisseção acha?", 0);
        ver(1, "Nas duas pontas, o sinal é o mesmo: positivo.", 1);
        ver(2, "Sem troca de sinal, não há como escolher a metade.", 2, "não começa");
        ver(3, "A raiz está em 1, onde a curva só encosta no eixo.", 3, "não começa");
        ver(3, "Sinais iguais não provam que não há raiz.", 3, "não começa");
      },
    },
  });
})();
