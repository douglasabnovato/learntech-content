// Crachás e meses, o recorte, a conta desfeita e o arco-seno. Sem tela.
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
  const seta = (a, b, lugar) => ({ x1: lugar[a][0], y1: lugar[a][1], x2: lugar[b][0], y2: lugar[b][1], estado: "", peso: "", seta: true });
  return motor({
    donos: {
      titulo: "Cada saída tem um dono?",
      codigo: ["siga a seta", "alguma saída tem dois donos?", "se não tem, dá para voltar"],
      rodar(foto) {
        const lugar = { Ana: [55, 24], Bia: [55, 74], Caio: [55, 124], A: [262, 24], B: [262, 74], C: [262, 124] };
        const ver = (linha, texto, pares, nomes, repetido, valor = "…") => {
          const pos = { Ana: lugar.Ana, Bia: lugar.Bia, Caio: lugar.Caio };
          nomes.forEach((n, i) => (pos[n] = lugar["ABC"[i]]));
          const nos = Object.entries(pos).map(([nome, [x, y]]) => ({ nome, detalhe: "", x, y, estado: nome === repetido ? "marcado" : "" }));
          foto(linha, texto, [{ nome: "Quem chega em cada saída", itens: nomes.map((n) => { const quem = pares.filter(([, s]) => s === n).length; return item(n, quem === 1 ? "1 dono" : `${quem || "nenhum"} dono${quem > 1 ? "s" : ""}`, n === repetido ? "marcado" : ""); }) }], [conta("Tem volta?", valor)], { alto: 148, nos, ligacoes: pares.map(([a, b]) => seta(a, b, pos)), descricao: `Setas: ${pares.map(([a, b]) => `${a} para ${b}`).join("; ")}.` });
        };
        const cracha = [["Ana", "17"], ["Bia", "42"], ["Caio", "58"]], mes = [["Ana", "março"], ["Bia", "julho"], ["Caio", "março"]];
        ver(0, "Cada pessoa tem um crachá. Do crachá se chega à pessoa?", cracha, ["17", "42", "58"]);
        ver(2, "Cada saída tem um dono só. A função tem volta.", cracha, ["17", "42", "58"], "", "sim");
        ver(0, "Agora, o mês de aniversário.", mes, ["março", "julho", "maio"]);
        ver(1, "Março tem dois donos. De março, não se volta a uma pessoa.", mes, ["março", "julho", "maio"], "março", "não");
      },
    },
    recorte: {
      titulo: "Recortar para voltar",
      codigo: ["x² repete saídas?", "recorte: x ≥ 0", "a volta é raiz(x)"],
      rodar(foto) {
        const xs = [-3, -2, -1, 0, 1, 2, 3];
        const ver = (linha, texto, corta, foco, valor = "…") => {
          const g = grafico({ de: -3.4, ate: 3.4, baixo: -0.5, alto: 10 });
          g.curva((x) => x * x, corta ? "" : "usada", -3.1, 0, 20).curva((x) => x * x, "usada", 0, 3.1, 20);
          foto(linha, texto, [{ nome: "Entrada, e o quadrado dela", itens: xs.map((x) => item(br(x), corta && x < 0 ? "fora" : x * x, corta && x < 0 ? "nada" : foco && Math.abs(x) === 3 ? "atual" : "")) }], [conta("A volta do 9", valor)], g.pronto(corta ? "Parábola, com a metade da direita marcada." : "Parábola inteira marcada: cada altura aparece dos dois lados."));
        };
        ver(undefined, "O quadrado de um número deu 9. Que número era?", false, false);
        ver(0, "Pode ser 3 ou −3. Com dois donos, não há volta.", false, true, "3 ou −3");
        ver(1, "Fique só com a metade de x ≥ 0. É uma escolha, e precisa ser dita.", true, false);
        ver(2, "Agora cada saída tem um dono, e a raiz desfaz o quadrado: 3.", true, true, "3");
      },
    },
    desfazer: {
      titulo: "Desfazer a conta",
      codigo: ["ida: × 3 e depois + 6", "volta: − 6 e depois ÷ 3", "ida e volta: o mesmo?"],
      rodar(foto) {
        const ver = (linha, texto, i, v) => foto(linha, texto, [{ nome: "Ida", itens: [[4, "entra"], [12, "× 3"], [18, "+ 6"]].map(([n, d], k) => item(k < i ? n : "?", d, k === i - 1 && !v ? "atual" : "")) }, { nome: "Volta", itens: [[18, "entra"], [12, "− 6"], [4, "÷ 3"]].map(([n, d], k) => item(k < v ? n : "?", d, k === v - 1 ? (v === 3 ? "pronto" : "atual") : "")) }], []);
        ver(undefined, "A função é 3x + 6. Como voltar da saída para a entrada?", 1, 0);
        ver(0, "Na ida, o 4 vira 12, e depois 18.", 3, 0);
        ver(1, "Na volta, desfaça primeiro o que foi feito por último: tire 6.", 3, 2);
        ver(2, "Depois divida por 3. Voltou ao 4: a inversa é x/3 − 2.", 3, 3);
      },
    },
    arco: {
      titulo: "O arco-seno não devolve o 3",
      codigo: ["ache o seno de 3", "aplique o arco-seno", "o 3 está no recorte?"],
      rodar(foto) {
        const volta = Math.asin(Math.sin(3));
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -1.9, ate: 3.5, baixo: -1.3, alto: 1.3 });
          g.curva(Math.sin, "", -1.9, 3.5, 40);
          g.curva(Math.sin, "usada", -Math.PI / 2, Math.PI / 2, 24);
          g.ponto(3, Math.sin(3), "3", n > 2 ? "marcado" : "atual");
          foto(linha, texto, [{ nome: "Ida e volta", itens: [item("3", "entra"), item(n > 0 ? br(Math.sin(3), 4) : "?", "seno"), item(n > 1 ? br(volta, 4) : "?", "arco-seno", n > 1 ? "marcado" : "")] }], [conta("π − 3", n > 2 ? br(Math.PI - 3, 4) : "…")], g.pronto("Onda do seno, com o trecho de menos meio pi a meio pi marcado. O 3 fica fora dele."));
        };
        ver(undefined, "Faça o seno de 3 e, em seguida, o arco-seno. Volta ao 3?", 0);
        ver(0, "O seno de 3 é 0,1411.", 1);
        ver(1, "O arco-seno devolve 0,1416, e não 3.", 2);
        ver(2, "Ele só devolve números do recorte. O que tem o mesmo seno ali é π − 3.", 3);
      },
    },
  });
})();
