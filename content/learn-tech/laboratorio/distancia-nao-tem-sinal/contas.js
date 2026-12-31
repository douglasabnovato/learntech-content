// A folga de uma peça, o quadro de sinais, o sinal que vira e os dois pedaços. Sem tela.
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
  const sinal = (n) => (n < 0 ? "−" : "+");
  return motor({
    folga: {
      titulo: "Dentro da folga",
      codigo: ["meça a peça", "distância até 50", "é até 0,2? passa"],
      rodar(foto) {
        const pecas = [49.7, 50.1, 50.3, 49.8];
        const dist = (p) => Math.round(Math.abs(p - 50) * 10) / 10;
        const ver = (linha, texto, n, valor = "…") =>
          foto(linha, texto, [{ nome: "Peças, em cm", itens: pecas.map((p, i) => item(br(p), i < n ? `a ${br(dist(p))}` : "?", i < n ? (dist(p) <= 0.2 ? "pronto" : "marcado") : "")) }], [conta("Distância até 50", valor)]);
        ver(undefined, "A peça deve ter 50 cm, com folga de 0,2. Quais passam?", 0);
        ver(2, "49,7 está a 0,3 do 50. Não passa.", 1, "0,3");
        ver(2, "50,1 está a 0,1. Passa.", 2, "0,1");
        ver(2, "50,3 está a 0,3: sobra, em vez de faltar, e o defeito é igual.", 3, "0,3");
        ver(2, "49,8 está exatamente na ponta. A folga inclui a ponta, e a peça passa.", 4, "0,2");
      },
    },
    quadro: {
      titulo: "O quadro de sinais",
      codigo: ["onde cada parte é zero?", "teste um número por trecho", "multiplique os sinais"],
      rodar(foto) {
        const testes = [0, 2, 5];
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -0.5, ate: 5.5, baixo: -3, alto: 6.5, h: 110 });
          const f = (x) => (x - 1) * (x - 4);
          g.curva(f, "", -0.5, 5.5);
          if (n >= 2) g.curva(f, "usada", 1, 4, 30);
          g.ponto(1, 0, "1").ponto(4, 0, "4");
          foto(linha, texto, ["x − 1", "x − 4", "produto"].map((nome, k) => ({ nome, itens: testes.map((x, i) => item(i < n ? sinal([x - 1, x - 4, f(x)][k]) : "?", `x = ${x}`, i === n - 1 ? "atual" : i < n && f(x) < 0 && k === 2 ? "pronto" : "")) })), [conta("Negativo entre", n > 2 ? "1 e 4" : "…")], g.pronto(`Curva de x menos 1 vezes x menos 4: corta o zero em 1 e em 4${n >= 2 ? ", e fica abaixo do zero entre os dois" : ""}.`));
        };
        ver(0, "Quando (x − 1)(x − 4) é negativo? Os sinais só trocam em 1 e em 4.", 0);
        ver(2, "Antes do 1, os dois são negativos. O produto é positivo.", 1);
        ver(2, "Entre 1 e 4, os sinais são diferentes. O produto é negativo.", 2);
        ver(2, "Depois do 4, os dois são positivos. A resposta é o trecho do meio.", 3);
      },
    },
    virar: {
      titulo: "O sinal que vira",
      codigo: ["−2x < 6", "dividir sem virar: x < −3", "dividir e virar: x > −3"],
      rodar(foto) {
        const testes = [-5, -4, -3, -2, 0, 1];
        const certo = (x) => -2 * x < 6;
        const ver = (linha, texto, regra, valor = "…") => foto(linha, texto, [{ nome: "Números testados", itens: testes.map((x) => item(br(x), `dá ${br(-2 * x)}`, regra && regra(x) ? "pronto" : "")) }], [conta("Acertos da regra", valor)]);
        const acertos = (regra) => `${testes.filter((x) => regra(x) === certo(x)).length} de 6`;
        ver(undefined, "Que números fazem −2x ficar menor que 6?", null);
        ver(0, "Testando um por um: servem −2, 0 e 1.", certo);
        ver(1, "Quem divide por −2 e esquece de virar escolhe os errados.", (x) => x < -3, acertos((x) => x < -3));
        ver(2, "Dividindo por negativo, o sinal vira, e a regra acerta todos.", (x) => x > -3, acertos((x) => x > -3));
      },
    },
    pedacos: {
      titulo: "Perto e longe do 3",
      codigo: ["distância até 3", "menor que 2: um trecho", "maior que 2: dois pedaços"],
      rodar(foto) {
        const xs = [-1, 0, 1, 2, 3, 4, 5, 6, 7];
        const ver = (linha, texto, regra) => foto(linha, texto, [{ nome: "Distância até o 3", itens: xs.map((x) => item(br(x), linha === undefined ? "?" : `a ${Math.abs(x - 3)}`, regra && regra(Math.abs(x - 3)) ? "pronto" : x === 3 ? "atual" : "")) }], []);
        ver(undefined, "Quais números estão perto do 3, e quais estão longe?", null);
        ver(0, "A distância cresce para os dois lados.", null);
        ver(1, "A menos de 2 do 3: um trecho só, de 1 a 5, sem as pontas.", (d) => d < 2);
        ver(2, "A mais de 2: dois pedaços, antes do 1 e depois do 5.", (d) => d > 2);
      },
    },
  });
})();
