// A área que cresce à taxa da altura, a subtração, o buraco e o ir e voltar. Sem tela.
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
    acumular: {
      titulo: "A área cresce à taxa da altura",
      codigo: ["altura em x: 2x", "área até x: x²", "ande um pouco: h", "área nova ÷ h"],
      rodar(foto) {
        const hs = [1, 0.1, 0.01];
        const ver = (linha, texto, n, valor = "…", alt = false) => {
          const g = grafico({ de: 0, ate: 4, baixo: 0, alto: 8, h: 150 });
          g.curva((x) => 2 * x, "", 0, 4, 1).reta(2, 0, 2, 4, "usada");
          if (n > 0) g.reta(2 + hs[n - 1], 0, 2 + hs[n - 1], 4 + 2 * hs[n - 1], "usada");
          foto(linha, texto, [{ nome: "Área nova dividida pela largura", itens: hs.map((h, i) => item(`h = ${br(h)}`, i < n ? br(((2 + h) ** 2 - 4) / h) : "?", i === n - 1 ? "atual" : "")) }], [conta("Taxa da área em 2", valor), conta("Altura em 2", alt ? "4" : "…")], g.pronto("Reta de altura 2x, com a área acumulada até x igual a 2 e uma fatia nova ao lado."));
        };
        ver(1, "Embaixo da reta 2x, a área até 2 é um triângulo: 4. A que taxa ela cresce?", 0);
        ver(3, "Ande 1 para a direita. Entram 5 de área: 5 por unidade.", 1);
        ver(3, "Com um passo de 0,1, a taxa é 4,1. Com 0,01, 4,01.", 3);
        ver(3, "A taxa vai para 4.", 3, "4");
        ver(0, "E 4 é a altura da reta em 2. Acumular e medir a taxa são contrários.", 3, "4", true);
      },
    },
    subtrair: {
      titulo: "Fim menos começo",
      codigo: ["função: 3x² + 2x", "primitiva: x³ + x²", "valor em 3", "menos o valor em 1"],
      rodar(foto) {
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "A primitiva x³ + x²", itens: [item("em 3", n > 0 ? "36" : "?", n === 1 ? "atual" : ""), item("em 1", n > 1 ? "2" : "?", n === 2 ? "atual" : "")] }, { nome: "A mesma, mais 7", itens: [item("em 3", n > 3 ? "43" : "?", n === 4 ? "atual" : ""), item("em 1", n > 3 ? "9" : "?", n === 4 ? "atual" : "")] }], [conta("Integral de 1 a 3", n > 2 ? "34" : "…")]);
        ver(1, "Derive x³ + x²: dá 3x² + 2x. Então ela é uma primitiva.", 0);
        ver(2, "Em 3: 27 mais 9, ou 36.", 1);
        ver(3, "Em 1: 1 mais 1, ou 2.", 2);
        ver(3, "36 menos 2: a integral é 34. Nenhuma fatia foi somada.", 3);
        ver(1, "Outra primitiva, com mais 7. Dá 43 menos 9: também 34. O 7 some.", 4);
      },
    },
    buraco: {
      titulo: "O buraco que o atalho não vê",
      codigo: ["1/x², de −1 a 1", "atalho com −1/x", "some de b até 1", "a função existe em 0?"],
      rodar(foto) {
        const bs = [0.1, 0.01, 0.001];
        const ver = (linha, texto, n, atalho = "…", valor = "…") => {
          const g = grafico({ de: -1, ate: 1, baixo: 0, alto: 20, h: 130 });
          g.curva((x) => 1 / (x * x), "", -1, -0.05, 60).curva((x) => 1 / (x * x), n ? "usada" : "", 0.05, 1, 60);
          foto(linha, texto, [{ nome: "Área de b até 1", itens: bs.map((b, i) => item(`b = ${br(b, 3)}`, i < n ? br(1 / b - 1, 0) : "?", i === n - 1 ? "atual" : "")) }], [conta("Pelo atalho", atalho), conta("De verdade", valor)], g.pronto("Curva de 1/x²: sempre positiva, e sem teto perto do zero, dos dois lados."));
        };
        ver(0, "Esta curva só tem valores positivos. Quanto é a área, de −1 a 1?", 0);
        ver(1, "Uma primitiva é −1/x. Em 1, −1. Em −1, 1. A subtração dá −2.", 0, "−2");
        ver(2, "Área negativa, de uma curva positiva? Some só o lado direito, a partir de 0,1.", 1, "−2");
        ver(2, "Mais perto do zero, 99 e 999. A área não para de crescer.", 3, "−2");
        ver(3, "A função não existe em 0, e o atalho não avisou. Não há número.", 3, "não vale", "diverge");
      },
    },
    idaevolta: {
      titulo: "O que ficou e o que passou",
      codigo: ["vazão: 6 − 2x", "onde ela troca de sinal?", "some com sinal", "some sem sinal"],
      rodar(foto) {
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 0, ate: 5, baixo: -4, alto: 6, h: 140 }), v = (x) => 6 - 2 * x;
          g.curva(v, n === 1 ? "usada" : "", 0, 3, 1).curva(v, n === 2 ? "usada" : "", 3, 5, 1);
          foto(linha, texto, [{ nome: "Os dois pedaços", itens: [item("de 0 a 3", n > 0 ? "9" : "?", n === 1 ? "atual" : ""), item("de 3 a 5", n > 1 ? "−4" : "?", n === 2 ? "atual" : "")] }], [conta("Ficou", n > 2 ? "5" : "…"), conta("Passou", n > 3 ? "13" : "…")], g.pronto("Vazão que começa em 6, chega a zero em 3 e termina em −4."));
        };
        ver(0, "Um cano enche a caixa a 6 litros por minuto, e a vazão vai caindo. Quanto há a mais depois de 5 minutos?", 0);
        ver(1, "Até 3 minutos, entra água: um triângulo de área 9.", 1);
        ver(1, "Depois do 3, a água sai: um triângulo de área 4, abaixo do eixo.", 2);
        ver(2, "Com sinal, 9 menos 4: ficaram 5 litros.", 3);
        ver(3, "Sem sinal, 9 mais 4: passaram 13 litros pelo cano.", 4);
      },
    },
  });
})();
