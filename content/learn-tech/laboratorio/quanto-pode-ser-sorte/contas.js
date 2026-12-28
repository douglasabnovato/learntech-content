// O intervalo em volta da média, com poucas vendas e com muitas. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // As doze vendas do capítulo: média de 23,4 e desvio de 9,3 reais.
  const VENDAS = [18, 25, 12, 40, 22, 15, 31, 9, 27, 35, 20, 26.8];
  const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
  const desvio = (v) => Math.sqrt(v.reduce((s, x) => s + (x - media(v)) ** 2, 0) / (v.length - 1));
  const [M, D] = [media(VENDAS), desvio(VENDAS)];
  // Fator da tabela t para 95%, por uma fórmula aproximada que acerta três casas a partir de 6 vendas.
  function fator(n) {
    const [z, g] = [1.959964, n - 1];
    return z + (z ** 3 + z) / (4 * g) + (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * g ** 2) + (3 * z ** 7 + 19 * z ** 5 + 17 * z ** 3 - 15 * z) / (384 * g ** 3);
  }
  const reais = (n) => `R$\u00a0${numero(n, 2)}`;
  function sorteador(semente) {
    return () => {
      semente = (semente + 0x6d2b79f5) | 0;
      let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // Quarenta coletas de 12 vendas, numa loja em que a média verdadeira é 25. A semente foi escolhida
  // por dar 2 erros em 40, que é o esperado para 95%: em outras 12 sementes, deu de 0 a 6.
  const acaso = sorteador(2025);
  const sino = () => Math.sqrt(-2 * Math.log(1 - acaso())) * Math.cos(2 * Math.PI * acaso());
  const COLETAS = faixa(1, 40, 1).map(() => {
    const v = Array.from({ length: 12 }, () => 25 + 9 * sino());
    const e = (fator(12) * desvio(v)) / Math.sqrt(12);
    return { m: media(v), e, acertou: Math.abs(media(v) - 25) <= e };
  });
  return motor({
    quantas: {
      titulo: "Quantas vendas anotar",
      controle: "Vendas na amostra",
      legenda: "O intervalo fica entre as duas linhas, supondo sempre a média de 23,40 e o mesmo desvio.",
      valores: [6, 8, 10, 12, 16, 20, 24, 30, 36, 48, 60, 80, 100, 150, 200],
      inicio: 12,
      mostrar: (v) => `${v} vendas`,
      foto(v) {
        const e = D / Math.sqrt(v);
        const margem = fator(v) * e;
        return {
          texto: `O intervalo de 95% vai de ${numero(M - margem, 1)} a ${numero(M + margem, 1)} reais. As vendas, uma a uma, variam bem mais.`,
          conta: [`erro padrão: ${numero(D, 2)} ÷ √${v} = ${numero(e, 2)}`, `margem: ${numero(fator(v), 2)} × ${numero(e, 2)} = ${numero(margem, 1)}`].map(inteira),
          barras: [barra("Desvio das vendas", D, 12, reais(D)), barra("Erro padrão da média", e, 12, reais(e))],
          ys: [M + margem, M - margem],
        };
      },
    },
    coletas: {
      titulo: "Quarenta coletas",
      controle: "Número da coleta, de 12 vendas cada",
      legenda: "O intervalo fica entre as duas linhas. A linha cinza é a média verdadeira, 25. Quando ela fica de fora, a coleta errou.",
      valores: faixa(1, 40, 1),
      inicio: 1,
      mostrar: (v) => `Coleta ${v}`,
      foto(v) {
        const { m, e, acertou } = COLETAS[v - 1];
        const erros = COLETAS.slice(0, v).filter((c) => !c.acertou).length;
        return {
          texto: acertou ? "Este intervalo contém os 25 reais. Numa loja de verdade, você não saberia." : "Este intervalo errou: os 25 reais ficaram de fora. Nada nele avisa.",
          conta: [`de ${numero(m - e, 1)} a ${numero(m + e, 1)} reais`, `até aqui, ${erros} de ${v} ${erros === 1 ? "errou" : "erraram"}`].map(inteira),
          barras: [barra("Acertaram", v - erros, 40, String(v - erros)), barra("Erraram", erros, 40, String(erros))],
          // Distância até a média verdadeira: assim, a linha cinza do zero é o 25.
          ys: [m + e - 25, m - e - 25],
        };
      },
    },
    zero: {
      titulo: "Ninguém reclamou",
      controle: "Vendas sem nenhuma reclamação",
      legenda: "Até onde a taxa real de reclamação ainda pode chegar.",
      valores: faixa(20, 300, 10),
      inicio: 30,
      mostrar: (v) => `${v} vendas, 0 reclamações`,
      foto(v) {
        const t = 300 / v;
        return {
          texto: `Zero não é certeza. A taxa real ainda pode chegar a uns ${numero(t, Number.isInteger(t) ? 0 : 1)}%.`,
          conta: [`3 ÷ ${v} = ${numero(t / 100, 3)}`, "é uma regra prática, para 95%"].map(inteira),
          barras: [barra("O que se viu", 0, 15, "0%"), barra("Pode chegar a", t, 15, `${numero(t, 1)}%`)],
          ys: [t],
        };
      },
    },
  });
})();
