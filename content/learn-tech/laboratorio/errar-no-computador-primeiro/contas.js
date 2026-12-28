// A câmara no modelo: mais queijos, mais calor e o que ninguém conferiu. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const simular = ({ queijos, inicio, horas, fora = 28, guarda = 0.25 }) => {
    // Com 40 queijos, o total é sempre 20: só muda a divisão entre paredes e queijos.
    const inercia = 20 - 40 * guarda + queijos * guarda;
    let graus = inicio;
    const curva = [graus];
    let chega = graus <= 12 ? 0 : null;
    for (let minuto = 1; minuto <= horas * 60; minuto++) {
      graus += (2.9 * (fora - graus) - 59) / inercia / 60;
      if (chega === null && graus <= 12) chega = minuto / 60;
      if (minuto % 60 === 0) curva.push(graus);
    }
    return Object.assign(curva, { chega });
  };
  const NOITE2 = [15, 13.9, 13.1, 12.4, 11.7, 11.2, 10.8];
  const h = (c) => numero(c.chega, 1);
  const g = (n) => `${numero(n, 1)} graus`;
  return motor({
    queijos: {
      titulo: "Mais queijos na câmara",
      controle: "Queijos na câmara",
      legenda: "Cheia: horas até 12 graus. Tracejada: graus depois de 24 horas.",
      valores: faixa(0, 100, 10),
      inicio: 80,
      mostrar: (v) => `${v} queijos`,
      foto(v) {
        const c = simular({ queijos: v, inicio: 18, horas: 24 });
        return {
          texto: v === 40 ? "Só nesta quantidade o modelo foi conferido com as medidas das noites." : v < 40 ? "Menos queijos, menos calor guardado: esfria mais depressa." : "Chega quase à mesma temperatura, só que demora mais. Isso ainda é o modelo falando.",
          conta: [`chega a 12 graus em ${h(c)} h`, `depois de 24 h: ${g(c[24])}`],
          barras: [barra("Até 12 graus", c.chega, 12, `${h(c)} horas`), barra("Depois de 24 h", c[24], 18, g(c[24]))],
          ys: [c.chega, c[24]],
        };
      },
    },
    calor: {
      titulo: "O dia quente",
      controle: "Temperatura lá fora",
      legenda: "Graus depois de 48 horas. Cheia: 80 queijos. Tracejada: 40 queijos.",
      valores: faixa(24, 40, 2),
      inicio: 36,
      mostrar: (v) => `${v} graus`,
      foto(v) {
        const [a, b] = [80, 40].map((queijos) => simular({ queijos, inicio: 18, horas: 48, fora: v })[48]);
        return {
          texto: v === 28 ? "Foi neste calor que o modelo foi conferido." : v < 28 ? "Mais fresco que nas noites medidas: no modelo, a câmara tem folga." : b > 13 ? "Passa de 13 com 40 ou com 80 queijos. O que pesa é o calor, e não a quantidade." : "Mais quente que nas noites medidas. O modelo já fala do que não conferiu.",
          conta: [`80 queijos: ${g(a)}`, `40 queijos: ${g(b)}`],
          barras: [barra("80 queijos", a, 21, g(a)), barra("40 queijos", b, 21, g(b))],
          ys: [a, b],
        };
      },
    },
    escondido: {
      titulo: "O que ninguém conferiu",
      controle: "Calor que cada queijo guarda",
      legenda: "Cheia: horas até 12 graus, com 80 queijos. Tracejada: erro na noite 2, em centésimos de grau.",
      valores: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5],
      inicio: 0.25,
      mostrar: (v) => numero(v, 2),
      foto(v) {
        const c = simular({ queijos: 80, inicio: 18, horas: 24, guarda: v });
        const n = simular({ queijos: 40, inicio: 15, horas: 6, guarda: v });
        const erro = Math.sqrt(NOITE2.reduce((s, x, i) => s + (x - n[i]) ** 2, 0) / NOITE2.length);
        return {
          texto: Math.abs(v - 0.25) < 0.001 ? "É o valor que supusemos. Mova a régua: o erro na noite 2 não muda." : "O erro é o mesmo, e a resposta mudou. As noites medidas tinham 40 queijos: não decidem isto.",
          conta: [`erro na noite 2: ${numero(erro, 2)} grau`, `80 queijos: 12 graus em ${h(c)} h`],
          barras: [barra("Com 80 queijos", c.chega, 13, `${h(c)} horas`), barra("Erro na noite 2", erro, 1, `${numero(erro, 2)} grau`)],
          ys: [c.chega, erro * 100],
        };
      },
    },
  });
})();
