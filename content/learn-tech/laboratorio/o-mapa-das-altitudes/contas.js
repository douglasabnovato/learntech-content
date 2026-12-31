// As curvas de nível da tigela, onde a ladeira aperta, e os caminhos que discordam. Sem tela.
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
      oval(x, y, rx, ry = rx, estado = "", n = 32) {
        for (let i = 0; i < n; i++) {
          const [a, b] = [i, i + 1].map((k) => (k * 2 * Math.PI) / n);
          reta(x + rx * Math.cos(a), y + ry * Math.sin(a), x + rx * Math.cos(b), y + ry * Math.sin(b), estado);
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
    niveis: {
      titulo: "A tigela no papel",
      codigo: ["z = x² + y²", "corte na altura z", "círculo de raio raiz(z)"],
      rodar(foto) {
        const zs = [1, 4, 9, 16];
        const ver = (linha, texto, n) => {
          const g = grafico({ de: -8.1, ate: 8.1, baixo: -4.3, alto: 4.3, h: 176 });
          zs.slice(0, n).forEach((z, i) => g.oval(0, 0, Math.sqrt(z), Math.sqrt(z), i === n - 1 ? "usada" : ""));
          foto(linha, texto, [{ nome: "Raio de cada nível", itens: zs.map((z, i) => item(`z = ${z}`, i < n ? br(Math.sqrt(z)) : "?", i === n - 1 ? "atual" : "")) }], [], g.pronto(n ? `Vista de cima: ${n === 1 ? "um círculo" : `${n} círculos, um dentro do outro`}, com o centro no mesmo lugar.` : "O chão vazio, com os dois eixos."));
        };
        ver(0, "Uma tigela, vista de cima. Que linhas a desenham no papel?", 0);
        ver(1, "Corte na altura 1: um círculo de raio 1.", 1);
        ver(1, "Na altura 4, raio 2. O corte cresceu.", 2);
        ver(2, "Alturas 9 e 16: raios 3 e 4. É o mapa da tigela.", 4);
      },
    },
    aperta: {
      titulo: "Onde a ladeira aperta",
      codigo: ["níveis de 4 em 4", "distância entre as linhas", "juntas: subida forte"],
      rodar(foto) {
        const zs = [4, 8, 12, 16];
        const ver = (linha, texto, n, k) => {
          const g = grafico({ de: -8.1, ate: 8.1, baixo: -4.3, alto: 4.3, h: 176 });
          zs.slice(0, n).forEach((z, i) => g.oval(0, 0, Math.sqrt(z), Math.sqrt(z), k && i > 1 ? "usada" : ""));
          foto(linha, texto, [{ nome: "Raio de cada nível", itens: zs.map((z, i) => item(`z = ${z}`, i < n ? br(Math.sqrt(z)) : "?")) }, { nome: "Chão entre duas linhas", itens: [0, 1, 2].map((i) => item(`de ${zs[i]} a ${zs[i + 1]}`, i < k ? br(Math.sqrt(zs[i + 1]) - Math.sqrt(zs[i])) : "?", i === k - 1 ? "atual" : "")) }], [], g.pronto("Vista de cima: círculos de mesmo centro, cada vez mais juntos para fora."));
        };
        ver(0, "A mesma tigela, com uma linha a cada 4 de altura.", 1, 0);
        ver(0, "Os raios: 2, 2,83, 3,46 e 4.", 4, 0);
        ver(1, "Para subir de 4 a 8, anda-se 0,83 no chão.", 4, 1);
        ver(1, "De 12 a 16, só 0,54. Sobe o mesmo, em menos chão.", 4, 3);
        ver(2, "Linhas mais juntas: ladeira mais forte. O mapa mostra sem desenhar.", 4, 3);
      },
    },
    caminhos: {
      titulo: "Os caminhos que discordam",
      codigo: ["5xy ÷ (x² + 4y²)", "chegue a (0, 0) por retas", "todos concordam?"],
      rodar(foto) {
        const ms = [["y = 0", 0], ["y = x", 1], ["y = 2x", 2]], f = (x, y) => (5 * x * y) / (x * x + 4 * y * y);
        const ver = (linha, texto, n, valor = "…") => {
          const g = grafico({ de: -3.8, ate: 3.8, baixo: -2, alto: 2, h: 175 });
          ms.slice(0, n).forEach(([, m], i) => { const s = 1.8 / Math.hypot(1, m); g.reta(s, m * s, 0, 0, i === n - 1 ? "usada" : ""); });
          g.ponto(0, 0, "?", "marcado");
          foto(linha, texto, [{ nome: "Valor em cada caminho", itens: ms.map(([nome, m], i) => item(nome, i < n ? br(f(0.001, m * 0.001)) : "?", i === n - 1 ? "atual" : "")) }], [conta("Limite", valor)], g.pronto(`O chão visto de cima, com ${n === 0 ? "um ponto" : n === 1 ? "um caminho" : `${n} caminhos`} no centro.`));
        };
        ver(0, "No centro, dá zero sobre zero. Para onde a função vai?", 0);
        ver(1, "Pelo eixo x, o valor é sempre 0.", 1);
        ver(1, "Pela diagonal, é sempre 1.", 2);
        ver(1, "Por y = 2x, 0,59. Cada caminho chega a um lugar.", 3);
        ver(2, "Dois caminhos que discordam bastam: não há limite.", 3, "não existe");
      },
    },
    parabola: {
      titulo: "Todas as retas não bastam",
      codigo: ["x³y ÷ (x⁶ + y²)", "pela reta y = x", "pela curva y = x³"],
      rodar(foto) {
        const xs = [0.1, 0.01, 0.001], f = (x, y) => (x ** 3 * y) / (x ** 6 + y * y);
        const ver = (linha, texto, a, b, valor = "…") => {
          const g = grafico({ de: -1.9, ate: 1.9, baixo: -0.3, alto: 1.7, h: 110 });
          g.curva((x) => x, a && !b ? "usada" : "", 0, 1.5, 1).curva((x) => x ** 3, b ? "usada" : "", 0, 1.15, 16);
          const fila = (nome, y, k) => ({ nome, itens: xs.map((x, i) => item(`x = ${br(x, 3)}`, i < k ? br(f(x, y(x)), 6) : "?", i === k - 1 ? "atual" : "")) });
          foto(linha, texto, [fila("Pela reta", (x) => x, a), fila("Pela curva", (x) => x ** 3, b)], [conta("Limite", valor)], g.pronto("O chão visto de cima, com uma reta e uma curva que chegam ao centro."));
        };
        ver(0, "Outra função. Aqui, toda reta que chega ao centro leva ao mesmo valor.", 0, 0);
        ver(1, "Pela reta y = x: 0,009999, depois 0,0001 e 0,000001. Vai a 0.", 3, 0);
        ver(2, "Agora pela curva y = x³. Dá 0,5.", 3, 1);
        ver(2, "Mais perto, ainda 0,5. E sempre 0,5.", 3, 3);
        ver(undefined, "Testar todas as retas não prova. Aqui também não há limite.", 3, 3, "não existe");
      },
    },
  });
})();
