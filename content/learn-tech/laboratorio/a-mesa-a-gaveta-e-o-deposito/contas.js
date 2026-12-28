// A espera média, a mesa que transborda, a cópia e a estrada. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const [perto, longe] = [3, 240];
  const espera = (acerto) => perto + ((100 - acerto) * longe) / 100;

  const [mesa, sistema] = [8, 2];

  const [hd, ssd] = [150, 500];

  // Um encaixe por posição: geração e pistas. O disco é da geração 4.0, com 4 pistas.
  const porPista = { 3: 1, 4: 2, 5: 4 };
  const disco = 4 * porPista[4];
  const encaixes = [
    [3, 2],
    [3, 4],
    [4, 2],
    [4, 4],
    [5, 4],
  ];
  const nome = ([g, p]) => `${g}.0 x${p}`;
  const da = ([g, p]) => porPista[g] * p;
  const leva = (e) => Math.min(da(e), disco);

  return motor({
    cache: {
      titulo: "A espera média",
      controle: "Vezes em que o dado está perto",
      legenda: "Batidas do relógio por busca. Linha cheia: a média. Linha tracejada: se tudo estivesse perto.",
      valores: faixa(80, 100, 1),
      inicio: 95,
      mostrar: (a) => `${a}%`,
      foto(a) {
        const e = espera(a);
        return {
          texto: a === 100 ? "Tudo está perto. Na prática, isso não acontece." : a >= 95 ? "Cada 1% a menos de erro tira 2,4 batidas. Perto do fim, isso pesa muito." : "Quem manda na espera é o erro: são as idas até a memória.",
          conta: [`erro: ${100 - a}%`, `3 + ${numero((100 - a) / 100, 2)} × 240 = ${numero(e, 1)}`],
          barras: [barra("Em média", e, espera(80), numero(e, 1)), barra("Tudo perto", perto, espera(80), String(perto))],
          ys: [e, perto],
        };
      },
    },
    mesa: {
      titulo: "A mesa cheia",
      controle: "Programas abertos",
      legenda: "Em GB. Linha cheia: na mesa, que tem 8. Linha tracejada: o que foi para o disco.",
      valores: faixa(0, 14, 1),
      inicio: 4,
      mostrar: (n) => (n === 0 ? "Nenhum" : n === 1 ? "1 programa" : `${n} programas`),
      foto(n) {
        const pede = sistema + n;
        const [cabe, fora] = [Math.min(pede, mesa), Math.max(pede - mesa, 0)];
        return {
          texto: fora ? "Não cabe tudo. A cada troca de janela, folhas vão e voltam do disco, e você espera." : cabe === mesa ? "A mesa está cheia. O próximo programa já não cabe." : "Cabe tudo na mesa. Trocar de janela é rápido.",
          conta: [`2 do sistema + ${n} = ${pede} GB`, `no disco: ${pede > mesa ? `${pede} − 8 = ${fora}` : 0} GB`],
          barras: [barra("Na mesa", cabe, mesa, String(cabe)), barra("No disco", fora, mesa, String(fora))],
          ys: [cabe, fora],
          degraus: true,
        };
      },
    },
    copia: {
      titulo: "Copiar do depósito",
      controle: "Tamanho da cópia",
      legenda: "Segundos. Linha cheia: HD de 150 MB por segundo. Linha tracejada: SSD de 500.",
      valores: faixa(0, 90, 15),
      inicio: 60,
      mostrar: (g) => `${numero(g)} GB`,
      foto(g) {
        const [h, s] = [(g * 1000) / hd, (g * 1000) / ssd];
        return {
          texto: g === 0 ? "Nada para copiar, nada para esperar." : `No HD, ${numero(h / 60, 1)} minutos. No SSD, ${numero(s / 60, 1)}.`,
          conta: [`HD: ${numero(g * 1000)} ÷ 150 = ${numero(h)}`, `SSD: ${numero(g * 1000)} ÷ 500 = ${numero(s)}`],
          barras: [barra("No HD", h, 600, numero(h)), barra("No SSD", s, 600, numero(s))],
          ys: [h, s],
        };
      },
    },
    pistas: {
      titulo: "A peça mais lenta manda",
      controle: "Encaixe da placa",
      legenda: "Em GB por segundo, mais ou menos. A linha tracejada marca o que o disco pede: 8.",
      valores: faixa(0, encaixes.length - 1, 1),
      inicio: 1,
      mostrar: (i) => `Geração ${encaixes[i][0]}.0, ${encaixes[i][1]} pistas`,
      foto(i) {
        const e = encaixes[i];
        return {
          texto: da(e) < disco ? "O encaixe é a parte lenta. O disco funciona, mas não corre tudo." : da(e) === disco ? "O encaixe dá o que o disco pede." : "Sobra estrada. Agora a parte lenta é o disco.",
          conta: [`encaixe: ${e[1]} × ${porPista[e[0]]} = ${da(e)}`, `passa: ${leva(e)}`],
          barras: [barra("O encaixe dá", da(e), 16, String(da(e))), barra("O disco pede", disco, 16, String(disco)), barra("Passa", leva(e), 16, String(leva(e)))],
          lista: { itens: encaixes.map((x) => ({ rotulo: nome(x), n: leva(x) })), maximo: 10, corte: disco },
        };
      },
    },
  });
})();
