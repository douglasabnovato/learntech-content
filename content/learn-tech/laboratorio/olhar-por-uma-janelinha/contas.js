// A janela que anda pela foto, a luz que sobe, a conta dos pesos e a caixa que escorrega. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const FOTO = ["00000000", "00099000", "00099000", "00999900", "00999900", "00999900", "00999900", "00000000"].map((l) => [...l].map(Number));
  const coluna = (c, luz = 0) => [1, 2, 3].reduce((s, l) => s + FOTO[l][c] + luz, 0);
  return motor({
    janela: {
      titulo: "A janela anda",
      controle: "Parada da janela, da esquerda para a direita",
      legenda: "O que a janela anotou em cada parada: a segunda linha do mapa de bordas.",
      valores: faixa(1, 6, 1),
      inicio: 1,
      mostrar: (v) => `Parada ${v}`,
      foto(v) {
        const e = coluna(v - 1), d = coluna(v + 1), r = d - e;
        return {
          texto: r > 0 ? `Clareia da esquerda para a direita: ${r === 27 ? "a borda esquerda está bem aqui" : "há borda perto"}.` : `Escurece da esquerda para a direita: ${r === -27 ? "a borda direita está bem aqui" : "há borda perto"}.`,
          conta: [`coluna da direita ${d} − coluna da esquerda ${e}`, `${d} − ${e} = ${numero(r)}`].map(inteira),
          barras: [barra("Coluna da direita", d, 27, String(d)), barra("Coluna da esquerda", e, 27, String(e))],
          ys: [r],
        };
      },
    },
    luz: {
      titulo: "Acenda a luz",
      controle: "Claridade somada a todos os pixels",
      legenda: "O que a janela anota na segunda parada. Tracejada: a coluna da direita. Numa foto de verdade, a luz pode multiplicar ou estourar o branco, e a conta muda.",
      valores: faixa(0, 9, 1),
      inicio: 0,
      mostrar: (v) => `Luz + ${v}`,
      foto(v) {
        const e = coluna(1, v), d = coluna(3, v);
        return {
          texto: v === 0 ? "A borda dá 27. Aumente a luz e veja se ela some." : "As duas colunas somam a mesma luz, e a diferença não muda. A borda continua lá.",
          conta: [`${d} − ${e} = ${d - e}`].map(inteira),
          barras: [barra("Coluna da direita", d, 54, String(d)), barra("Coluna da esquerda", e, 54, String(e)), barra("Diferença", d - e, 54, String(d - e))],
          ys: [d - e, d],
        };
      },
    },
    pesos: {
      titulo: "Quantos números?",
      controle: "Lado da foto, em pixels",
      legenda: "Pesos para ligar cada pixel a cada casa do mapa, em milhares. O filtro fica sempre em 10.",
      valores: [8, 16, 24, 32, 48, 64, 80],
      inicio: 8,
      mostrar: (v) => `${v} × ${v} pixels`,
      foto(v) {
        const m = v - 2, tudo = v * v * m * m + m * m;
        return {
          texto: v === 8 ? "Já são 234 vezes mais pesos. Aumente a foto." : "O filtro continua com 10. Ligar tudo com tudo cresce sem parar.",
          conta: [`mapa: ${m} × ${m} = ${numero(m * m)} casas`, `${numero(v * v)} × ${numero(m * m)} + ${numero(m * m)} = ${numero(tudo)}`].map(inteira),
          barras: [barra("Ligar tudo", tudo, 80 * 80 * 78 * 78 + 78 * 78, numero(tudo)), barra("Um filtro 3 × 3", 10, 80 * 80 * 78 * 78 + 78 * 78, "10")],
          ys: [tudo / 1000],
        };
      },
    },
    caixa: {
      titulo: "A caixa está certa?",
      controle: "Quanto a caixa escorregou para o lado",
      legenda: "Interseção sobre união. Tracejada: o costume de aceitar a partir de 0,5.",
      valores: faixa(0, 24, 1),
      inicio: 5,
      mostrar: (v) => (v === 0 ? "Caixa no lugar" : `${v} de lado`),
      foto(v) {
        const comum = Math.max(0, 20 - v) * 40, uniao = 1600 - comum, s = comum / uniao;
        return {
          texto: v === 0 ? "Caixas iguais: 1, o máximo." : s === 0 ? "As caixas não têm nada em comum." : s >= 0.5 ? "Ainda passa no corte de 0,5." : v < 10 ? "Menos da metade da largura fora do lugar, e já não passa." : v === 10 ? "Metade da largura fora do lugar: só um terço de sobreposição." : "Pouca coisa em comum: não passa.",
          conta: [`em comum: ${numero(comum)} · as duas juntas: ${numero(uniao)}`, `${numero(comum)} ÷ ${numero(uniao)} ${Number.isInteger(Math.round(s * 1e9) / 1e7) ? "=" : "≈"} ${numero(s, 2)}`].map(inteira),
          barras: [barra("Sobreposição", s, 1, numero(s, 2)), barra("Corte de costume", 0.5, 1, "0,50")],
          ys: [s, 0.5],
        };
      },
    },
  });
})();
