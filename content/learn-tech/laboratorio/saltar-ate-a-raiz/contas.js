// A mesma conta escrita de dois jeitos, a tangente, a corrida de três métodos e o vai e vem. Sem tela.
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
  const inclina = (x) => 3 * x * x - 1;
  const RAIZ = 1.5213797068045676;
  return motor({
    fixo: {
      titulo: "Dois jeitos, um serve",
      codigo: ["x³ − x − 2 = 0", "x = raiz cúbica de (x + 2)", "x = x³ − 2", "use a resposta como novo x"],
      rodar(foto) {
        const vai = (g) => [0, 0, 0].reduce((l) => [...l, g(l.at(-1))], [1.5]).slice(1);
        const bom = vai((x) => Math.cbrt(x + 2)), mau = vai((x) => x ** 3 - 2);
        const ver = (linha, texto, n, m) => foto(linha, texto, [{ nome: "Pela raiz cúbica", itens: bom.map((v, i) => item(`${i + 1}º`, i < n ? br(v, 5) : "?", i === n - 1 && !m ? "atual" : n === 3 && i === 2 ? "pronto" : "")) }, { nome: "Pelo cubo", itens: mau.map((v, i) => item(`${i + 1}º`, i < m ? br(v, 2) : "?", i === m - 1 ? (m === 3 ? "marcado" : "atual") : "")) }], [conta("A raiz", br(RAIZ, 5))]);
        ver(0, "Escreva a mesma equação como x = alguma conta. Há mais de um jeito.", 0, 0);
        ver(1, "Comece em 1,5. A raiz cúbica já chega perto.", 1, 0);
        ver(3, "Ponha a resposta de volta na conta.", 2, 0);
        ver(3, "Mais uma vez. Está parando.", 3, 0);
        ver(2, "Agora o outro jeito, do mesmo começo.", 3, 1);
        ver(3, "Andou para longe.", 3, 2);
        ver(3, "Fugiu. As duas contas estão certas, e só uma serve.", 3, 3);
      },
    },
    tangente: {
      titulo: "Siga a tangente",
      codigo: ["chute um x", "trace a tangente ali", "vá até onde ela dá zero", "repita dali"],
      rodar(foto) {
        const x = [2];
        for (let i = 0; i < 4; i++) x.push(x[i] - f(x[i]) / inclina(x[i]));
        const ver = (linha, texto, n) => {
          const g = grafico({ de: 1.2, ate: 2.1, baixo: -1.5, alto: 4.6, h: 130 });
          g.curva(f);
          if (n && n < 3) g.reta(x[n - 1], f(x[n - 1]), x[n], 0, "usada");
          foto(linha, texto, [{ nome: "Os chutes", itens: x.map((v, i) => item(i ? `${i}º passo` : "chute", i <= n ? br(v, 7) : "?", i === n ? (n === 4 ? "pronto" : "atual") : "")) }], [conta("Erro", n < 4 ? br(x[n] - RAIZ, 7) : "menor que 0,0000001")], g.pronto(`Curva de x³ − x − 2${n && n < 3 ? `, e a tangente em x = ${br(x[n - 1], 4)}, que desce até o eixo` : ""}.`));
        };
        ver(0, "Comece em 2. A conta dá 4, longe do zero.", 0);
        ver(2, "A tangente desce até o eixo. Ali é o novo chute.", 1);
        ver(3, "Outra tangente. O erro já caiu muito.", 2);
        ver(3, "O erro novo é parecido com o quadrado do velho.", 3);
        ver(3, "As casas certas quase dobram a cada passo.", 4);
      },
    },
    corrida: {
      titulo: "Três métodos, uma raiz",
      codigo: ["bisseção, de 1 a 2", "secante, de 1 e 2", "Newton, de 1,5", "conte os passos"],
      rodar(foto) {
        const n = [1.5], s = [1, 2], c = [];
        let a = 1, b = 2;
        for (let i = 0; i < 7; i++) {
          n.push(n[i] - f(n[i]) / inclina(n[i]));
          const [p, q] = s.slice(-2);
          s.push(Math.abs(q - p) < 1e-13 ? q : q - (f(q) * (q - p)) / (f(q) - f(p)));
          c.push((a + b) / 2);
          if (f(c[i]) < 0) a = c[i];
          else b = c[i];
        }
        const certas = (x) => {
          const e = Math.abs(x - RAIZ);
          let k = 0;
          while (k < 12 && e < 0.5 * 10 ** -(k + 1)) k++;
          return k;
        };
        const ver = (linha, texto, k) => foto(linha, texto, [["Bisseção", c, 0], ["Secante", s, 2], ["Newton", n, 1]].map(([nome, l, i]) => ({ nome, itens: [item("onde está", k ? br(l[k - 1 + i], 7) : "?", k && certas(l[k - 1 + i]) >= 7 ? "pronto" : k ? "atual" : ""), item("casas certas", k ? String(Math.min(7, certas(l[k - 1 + i]))) + (certas(l[k - 1 + i]) >= 7 ? " ou mais" : "") : "?")] })), [conta("Passo", String(k))]);
        ver(undefined, "Quem chega primeiro a sete casas certas?", 0);
        ver(2, "Um passo. Newton sai na frente.", 1);
        ver(2, "Dois passos.", 2);
        ver(2, "Três passos: Newton chegou.", 3);
        ver(1, "Cinco passos: a secante está quase lá.", 5);
        ver(3, "Sete passos. A bisseção mal acertou duas casas, mas nunca se perde.", 7);
      },
    },
    roda: {
      titulo: "O chute que vai e volta",
      codigo: ["f(x) = x³ − 8x + 16", "comece em 0", "x − f(x) ÷ f'(x)", "limite de passos: avise"],
      rodar(foto) {
        const h = (x) => x ** 3 - 8 * x + 16, d = (x) => 3 * x * x - 8, x = [0];
        for (let i = 0; i < 4; i++) x.push(x[i] - h(x[i]) / d(x[i]));
        const ver = (linha, texto, n, fala = "…") => {
          const g = grafico({ de: -4, ate: 3, baixo: -17, alto: 26, h: 130 });
          g.curva(h);
          if (n) g.reta(x[n - 1], h(x[n - 1]), x[n], 0, "usada");
          foto(linha, texto, [{ nome: "Os chutes", itens: x.map((v, i) => item(i ? `${i}º passo` : "chute", i <= n ? br(v) : "?", i === n ? (n > 2 ? "marcado" : "atual") : "")) }], [conta("Resultado", fala)], g.pronto(`Curva de x³ − 8x + 16, que só cruza o eixo perto de −3,54${n ? `, e a tangente em x = ${br(x[n - 1])}` : ""}.`));
        };
        ver(1, "A raiz está à esquerda, bem longe. Comece em 0.", 0);
        ver(2, "A tangente leva para 2.", 1);
        ver(2, "Em 2, a tangente leva de volta para 0.", 2);
        ver(2, "E de 0, para 2 outra vez.", 3);
        ver(2, "0, 2, 0, 2… Nunca acaba.", 4);
        ver(3, "Só o limite de passos salva o programa. E ele tem de avisar.", 4, "não chegou");
      },
    },
  });
})();
