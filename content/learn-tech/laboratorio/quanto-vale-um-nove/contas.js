// Os minutos de cada nove, a corrente de peças, a máquina reserva e o tempo de conserto. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  const MES = 30 * 24 * 60;
  const parado = (noAr) => (1 - noAr) * MES;
  // Só as casas que dizem algo: 432, 43,2, 4,32.
  const minutos = (n) => (n < 0.1 ? "< 0,1 min" : n >= 90 ? `${numero(n / 60, 1)} horas` : `${numero(n, n < 10 ? 2 : 1)} min`);

  function cena(titulo, controle, legenda, valores, inicio, mostrar, noAr, texto, conta) {
    const pior = Math.max(...valores.map((v) => parado(noAr(v))));
    return {
      titulo,
      controle,
      legenda,
      valores,
      inicio,
      mostrar,
      foto(n) {
        const p = parado(noAr(n));
        return { texto: texto(n), conta: [conta(n, noAr(n))], barras: [barra("Parado em 30 dias", p, pior, minutos(p))], ys: [p] };
      },
    };
  }
  const porcento = (p, casas = 2) => `${numero(100 * p, casas)}%`;

  return motor({
    noves: cena(
      "Quanto cada nove custa",
      "Tempo no ar",
      "Minutos parados em 30 dias.",
      [99, 99.5, 99.9, 99.95, 99.99],
      99,
      (n) => `${String(n).replace(".", ",")}% no ar`,
      (n) => n / 100,
      (n) =>
        n === 99
          ? "Parece quase perfeito, e são mais de sete horas."
          : n < 99.99
            ? "Uma pessoa avisada ainda consegue agir."
            : "Ninguém acorda, entende e conserta nesse tempo. O conserto precisa ser automático.",
      (n) => `${String(Number((100 - n).toFixed(2))).replace(".", ",")}% de 43.200 minutos`,
    ),
    corrente: cena(
      "Precisa de todas as peças",
      "Peças de 99,9%",
      "Minutos parados em 30 dias, com falhas independentes.",
      faixa(1, 10, 1),
      1,
      (n) => (n === 1 ? "1 peça" : `${n} peças`),
      (n) => 0.999 ** n,
      (n) => (n === 1 ? "Sozinha, a peça cumpre o que promete." : "Cada peça a mais é mais um jeito de parar."),
      (n, p) => `0,999 multiplicado ${n === 1 ? "1 vez" : `${n} vezes`}: ${porcento(p)}`,
    ),
    reserva: cena(
      "Basta uma máquina",
      "Máquinas de 99%",
      "Minutos parados em 30 dias, se as máquinas falharem por motivos diferentes.",
      faixa(1, 4, 1),
      1,
      (n) => (n === 1 ? "1 máquina" : `${n} máquinas`),
      (n) => 1 - 0.01 ** n,
      (n) => (n === 1 ? "Sem reserva: se ela para, tudo para." : "Só para se todas pararem juntas. Na mesma tomada, a conta não vale."),
      (n, p) => `todas paradas: 0,01 multiplicado ${n === 1 ? "1 vez" : `${n} vezes`}; no ar ${porcento(p, n === 1 ? 0 : 2 * n - 2)}`,
    ),
    conserto: cena(
      "Consertar mais depressa",
      "Horas para consertar",
      "Minutos parados em 30 dias, com uma falha a cada 720 horas.",
      [0.5, 1, 2, 3, 4],
      4,
      (n) => (n === 0.5 ? "Meia hora" : n === 1 ? "1 hora" : `${n} horas`),
      (n) => 720 / (720 + n),
      (n) =>
        n === 4
          ? "O ponto de partida do capítulo."
          : n === 2
            ? "É o mesmo que falhar metade das vezes, com 4 horas de conserto."
            : "Falha o mesmo número de vezes, e volta mais cedo.",
      (n, p) => `720 ÷ (720 + ${String(n).replace(".", ",")}) = ${porcento(p)}`,
    ),
  });
})();
