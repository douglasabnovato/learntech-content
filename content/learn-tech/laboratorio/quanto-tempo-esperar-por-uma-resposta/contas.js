// Quanto esperar pela confirmação: a conta da RFC 6298, em milissegundos. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const ms = (n, casas = 0) => `${numero(n, casas)} ms`;

  // Média e desvio depois de cada medida. A espera é a média mais quatro desvios.
  function medir(medidas) {
    let media = medidas[0];
    let desvio = media / 2;
    for (const m of medidas.slice(1)) {
      desvio = 0.75 * desvio + 0.25 * Math.abs(media - m);
      media = 0.875 * media + 0.125 * m;
    }
    return { media, desvio, espera: media + 4 * desvio };
  }
  const MEDIDAS = [100, 120, 80, 300, 110];
  const LEITURA = [
    "Na primeira, a média é a medida, e o desvio é metade dela.",
    "Quase igual à anterior: a espera encolhe.",
    "Rede calma, espera mais curta.",
    "Levou 300, e a espera era 249,7. Sem um mínimo, o relógio tocaria à toa.",
    "O susto passou, e a espera desce devagar.",
  ];
  const NORMA = [1000, 2000, 4000, 8000, 16000, 32000, 60000];

  return motor({
    medidas: {
      titulo: "Cinco respostas",
      controle: "Respostas que já chegaram",
      legenda: "Linha cheia: a medida. Linha tracejada: a espera calculada.",
      valores: faixa(1, 5, 1),
      inicio: 1,
      mostrar: (n) => `Resposta ${n} de 5`,
      foto(n) {
        const { media, desvio, espera } = medir(MEDIDAS.slice(0, n));
        const medida = MEDIDAS[n - 1];
        return {
          texto: LEITURA[n - 1],
          conta: [`${numero(media, 1)} + 4 × ${numero(desvio, 1)} = ${numero(espera, 1)}`],
          barras: [barra("Medida", medida, 450, ms(medida)), barra("Espera", espera, 450, ms(espera, 1))],
          ys: [medida, espera],
        };
      },
    },
    calma: {
      titulo: "Rede calma demais",
      controle: "Respostas iguais, de 100 ms",
      legenda: "Linha cheia: média e desvio. Linha tracejada: o dobro da média.",
      valores: faixa(1, 20, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 resposta" : `${n} respostas`),
      foto(n) {
        const { desvio, espera } = medir(Array(n).fill(100));
        return {
          texto:
            espera > 200
              ? "Ainda há folga: a conta não confia em tão poucas medidas."
              : espera > 110
                ? "Já percebe uma perda antes de quem espera o dobro."
                : "Ficou apertada demais: um atraso pequeno já dispara o relógio.",
          conta: [`100 + 4 × ${numero(desvio, 1)} = ${numero(espera)}`, "dobro da média: 200"],
          barras: [barra("Média e desvio", espera, 300, ms(espera)), barra("Dobro da média", 200, 300, ms(200))],
          ys: [espera, 200],
        };
      },
    },
    toques: {
      titulo: "O relógio tocou de novo",
      controle: "Toques seguidos",
      legenda: "Segundos até o próximo toque. A norma começa em 1 e deixa parar de dobrar aos 60.",
      valores: faixa(0, 6, 1),
      inicio: 0,
      mostrar: (n) => (n === 1 ? "1 toque" : `${n} toques`),
      foto(n) {
        const agora = NORMA[n] / 1000;
        const jaFoi = NORMA.slice(0, n).reduce((s, v) => s + v, 0) / 1000;
        return {
          texto:
            n === 0
              ? "O pacote saiu agora."
              : n < 6
                ? "Se a rede está cheia, insistir piora. Por isso a espera dobra."
                : "Dobraria para 64, e o limite segura em 60.",
          conta: [n ? `${NORMA[n - 1] / 1000} × 2 = ${(NORMA[n - 1] / 1000) * 2}` : "mínimo da norma: 1"],
          barras: [barra("Próxima espera", agora, 65, `${agora} s`), barra("Já esperou", jaFoi, 65, `${jaFoi} s`)],
          ys: [agora],
        };
      },
    },
    limite: {
      titulo: "Tempo máximo no seu programa",
      controle: "Tempo máximo",
      legenda: "Pedidos cortados, em 100. Cinco deles demoram de 60 a 400 ms.",
      valores: faixa(40, 440, 40),
      inicio: 40,
      mostrar: (n) => ms(n),
      foto(limite) {
        const tempos = [...Array(95).fill(45), 60, 90, 150, 240, 400];
        const cortados = tempos.filter((t) => t > limite).length;
        return {
          texto:
            cortados === 100
              ? "Curto demais: corta até o pedido normal, e tudo se repete."
              : cortados > 1
                ? "O normal passa. Os lentos ainda são repetidos."
                : cortados === 1
                  ? "Só o mais lento de todos fica de fora. É um bom lugar para começar."
                  : "Ninguém é cortado, e uma falha segura a pessoa por mais tempo.",
          conta: [`acima de ${limite} ms: ${cortados}`],
          barras: [barra("Cortados", cortados, 100, `${cortados} em 100`), barra("Espera na falha", limite, 450, ms(limite))],
          ys: [cortados],
        };
      },
    },
  });
})();
