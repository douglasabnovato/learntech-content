// O boato que se espalha, a fila que cresce sem avisar e a reserva de um áudio. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  // Um sorteio que sai sempre igual, para o boato ser o mesmo do capítulo.
  function sorteio(semente) {
    let s = semente;
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
    };
  }
  // A cada rodada, quem sabe conta a um sorteado.
  function boato(quantos) {
    const sortear = sorteio(1);
    const sabe = new Set([0]);
    const rodadas = [{ sabem: 1, mensagens: 0 }];
    let mensagens = 0;
    while (sabe.size < quantos) {
      for (const eu of [...sabe]) {
        let outro = eu;
        while (outro === eu) outro = Math.floor(sortear() * quantos);
        sabe.add(outro);
        mensagens++;
      }
      rodadas.push({ sabem: sabe.size, mensagens });
    }
    return rodadas;
  }
  const RODADAS = boato(100);
  const ATRASOS = [50, 60, 110, 55];

  // Chegam 12 por minuto, e cada atendente faz 5.
  function fila(titulo, atendentes, comeco, textos) {
    return {
      titulo,
      controle: "Horas",
      legenda: "Recados esperando. Chegam 12 por minuto, e cada atendente faz 5.",
      valores: faixa(0, 6, 1),
      inicio: 0,
      mostrar: (n) => (n === 0 ? "Agora" : n === 1 ? "1 hora depois" : `${n} horas depois`),
      foto(horas) {
        const porMinuto = 12 - 5 * atendentes;
        const esperando = Math.max(0, comeco + porMinuto * 60 * horas);
        return {
          texto: horas === 0 ? textos[0] : esperando ? textos[1] : textos[2],
          conta: [
            porMinuto > 0
              ? `(12 − ${5 * atendentes}) × 60 × ${horas} = ${numero(esperando)}`
              : `por minuto, chegam 12 e saem até ${5 * atendentes}`,
          ],
          barras: [barra("Esperando", esperando, 720, numero(esperando))],
          ys: [esperando],
        };
      },
    };
  }

  return motor({
    boato: {
      titulo: "O boato, entre cem",
      controle: "Rodada",
      legenda: "Quantos já sabem, em cada rodada.",
      valores: faixa(0, RODADAS.length - 1, 1),
      inicio: 0,
      mostrar: (n) => `Rodada ${n}`,
      foto(n) {
        const { sabem, mensagens } = RODADAS[n];
        const novos = n ? sabem - RODADAS[n - 1].sabem : 0;
        const contaram = n ? RODADAS[n - 1].sabem : 0;
        return {
          texto:
            n === 0
              ? "Um só sabe da novidade."
              : sabem === 100
                ? "Todos sabem, sem lista e sem chefe."
                : novos === contaram
                  ? "Todo sorteado era novo: dobrou."
                  : "Parte dos sorteados já sabia.",
          conta: [
            n
              ? `${contaram} ${contaram === 1 ? "contou" : "contaram"}, e ${novos} ${novos === 1 ? "ouviu" : "ouviram"} pela primeira vez`
              : "ninguém contou ainda",
          ],
          barras: [barra("Sabem", sabem, 100, `${sabem} de 100`), barra("Mensagens até aqui", mensagens, 600, numero(mensagens))],
          ys: [sabem],
        };
      },
    },
    dois: fila("Dois atendentes", 2, 0, ["O dia começa com a fila vazia.", "Ninguém errou, e a fila só cresce."]),
    tres: fila("Entra o terceiro", 3, 360, [
      "Depois de três horas, 360 esperam. Chega mais uma pessoa.",
      "Agora sai mais do que entra.",
      "Fila vazia. Ninguém espera.",
    ]),
    reserva: {
      titulo: "Quanto esperar para tocar",
      controle: "Reserva, em milésimos de segundo",
      legenda: "Pedaços que chegam tarde, para cada reserva. Os atrasos foram 50, 60, 110 e 55.",
      valores: faixa(40, 130, 10),
      inicio: 40,
      mostrar: (n) => `${n} ms de reserva`,
      foto(n) {
        const tarde = ATRASOS.filter((a) => a > n).length;
        return {
          texto:
            tarde === 4
              ? "Nenhum pedaço chega a tempo."
              : tarde
                ? "O som falha nos pedaços atrasados."
                : "Nada falha. E quem conversa ouve o outro com esse atraso.",
          conta: [tarde ? `atrasos maiores que ${n}: ${tarde}` : `o maior atraso, 110, cabe em ${n}`],
          barras: [barra("Chegam tarde", tarde, 4, `${tarde} de 4`)],
          ys: [tarde],
        };
      },
    },
  });
})();
