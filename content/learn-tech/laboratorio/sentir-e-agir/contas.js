// A folga do ventilador, a leitura absurda e o desvio que cresce. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const curto = (n) => String(n).replace(".", ",");
  const umDia = (folga) => {
    let [graus, ligado, partidas, menor, maior] = [11.5, false, 0, Infinity, 0];
    for (let minuto = 0; minuto < 1440; minuto++) {
      if (!ligado && graus > 12) { ligado = true; partidas++; } else if (ligado && graus < 12 - folga) ligado = false;
      graus += ligado ? -0.06 : 0.03;
      maior = Math.max(maior, graus);
      if (partidas) menor = Math.min(menor, graus);
    }
    return { partidas, varia: maior - menor };
  };
  const plural = (n, um, mais) => `${numero(n)} ${n === 1 ? um : mais}`;
  return motor({
    folga: {
      titulo: "O ventilador nervoso",
      controle: "Folga entre ligar e desligar",
      legenda: "Cheia: partidas do motor num dia. Tracejada: quanto a câmara varia, em centésimos de grau.",
      valores: faixa(0, 3, 0.25),
      inicio: 1,
      mostrar: (v) => (v === 0 ? "sem folga" : `${curto(v)} ${v < 2 ? "grau" : "graus"}`),
      foto(v) {
        const { partidas, varia } = umDia(v);
        return {
          texto: v === 0 ? "Liga e desliga em 12: o motor parece uma máquina de costura." : v < 1 ? "Uma folga pequena já tira centenas de partidas." : v === 1 ? "O motor descansa, e a câmara varia um grau. O queijo aceita." : "O motor já ganha pouco, e quem passa a sofrer é o queijo.",
          conta: [`liga em 12, desliga em ${curto(12 - v)}`, `1.440 minutos ÷ ${partidas} ≈ ${numero(1440 / partidas)}`].map(inteira),
          barras: [barra("O motor liga", partidas, 475, plural(partidas, "vez", "vezes")), barra("A câmara varia", varia, 3.2, `${numero(varia, 1)} ${varia < 2 ? "grau" : "graus"}`)],
          ys: [partidas, varia * 100],
        };
      },
    },
    absurda: {
      titulo: "A leitura sem sentido",
      controle: "Leituras de −127 entre as nove",
      legenda: "O erro, em graus. Cheia: da média. Tracejada: da mediana.",
      valores: faixa(0, 9, 1),
      inicio: 1,
      mostrar: (v) => `${v} de 9`,
      foto(v) {
        const nove = [...Array(v).fill(-127), ...Array(9 - v).fill(11)];
        const [media, mediana] = [nove.reduce((s, x) => s + x, 0) / 9, nove[4]];
        const [a, b] = [11 - media, 11 - mediana];
        return {
          texto: v === 0 ? "Nenhuma absurda: a média e a mediana dizem 11, que é o certo." : v < 5 ? `A média já não serve. A mediana aguenta. Descarte ${v === 1 ? "a absurda" : "as absurdas"} e conte.` : "Sobraram menos de 5 boas. A resposta honesta é: não sei. O ventilador vai para a posição segura.",
          conta: [`média: ${numero(media, 1)}`, `mediana: ${numero(mediana)}`],
          barras: [barra("A média erra", a, 138, `${numero(a, 1)} °C`), barra("A mediana erra", b, 138, `${numero(b, 1)} °C`)],
          ys: [a, b],
        };
      },
    },
    calibrar: {
      titulo: "Calibrar só no gelo",
      controle: "Temperatura de verdade",
      legenda: "O erro que sobra, em graus, depois de acertar no gelo. Cheia: o que cresce. Tracejada: o fixo.",
      valores: faixa(0, 40, 2),
      inicio: 12,
      mostrar: (v) => `${v} graus`,
      foto(v) {
        const cresce = v * 0.1;
        return {
          texto: v === 0 ? "No gelo, os dois parecem perfeitos. Falta comparar num segundo ponto." : "O desvio fixo sumiu com um desconto. O que cresce voltou: um ponto só não bastou.",
          conta: [`fixo: ${v + 3} − 3 = ${v}`, `cresce: ${v} × 1,1 = ${numero(v * 1.1, 1)}`].map(inteira),
          barras: [barra("Erro que cresce", cresce, 4, `${numero(cresce, 1)} ${cresce < 2 ? "grau" : "graus"}`), barra("Erro fixo", 0, 4, "0 grau")],
          ys: [cresce, 0],
        };
      },
    },
  });
})();
