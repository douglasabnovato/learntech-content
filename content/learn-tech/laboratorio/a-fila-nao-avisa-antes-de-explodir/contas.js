// A fila perto do limite, um atendimento um pouco mais rápido, o tamanho do lote e a idade da cópia. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  // Em minutos, com chegadas e atendimentos ao acaso: a espera e o atendimento juntos.
  const tempo = (chegam, atende) => 60 / (atende - chegam);
  const lote = (tamanho) => Math.ceil(1000 / tamanho) * 2 + 1000 * 0.01;
  const escrito = (n) => String(n).replace(".", ",");

  return motor({
    fila: {
      titulo: "A fila que desaba",
      controle: "Chegam por hora",
      legenda: "Minutos por pessoa. Linha cheia: espera e atendimento. Tracejada: só a espera.",
      valores: faixa(1, 9.5, 0.5),
      inicio: 5,
      mostrar: (n) => (n === 1 ? "Chega 1 por hora" : `Chegam ${escrito(n)} por hora`),
      foto(n) {
        const total = tempo(n, 10);
        const espera = total - 6;
        return {
          texto: n < 7 ? "Há folga, e a fila some sozinha." : n < 9 ? "Ainda parece bem. Cada pessoa a mais pesa mais que a anterior." : "Perto do limite, um pouco a mais vira muito.",
          conta: [`ocupado ${numero(10 * n)}% do tempo; 60 ÷ (10 − ${escrito(n)}) = ${numero(total)}`],
          barras: [barra("Tempo médio", total, 120, `${numero(total)} min`), barra("Só na fila", espera, 120, `${numero(espera)} min`)],
          ys: [total, espera],
        };
      },
    },
    rapido: {
      titulo: "Atender um pouco mais depressa",
      controle: "Atende por hora",
      legenda: "Minutos por pessoa, com 19 chegadas por hora.",
      valores: faixa(20, 25, 1),
      inicio: 20,
      mostrar: (n) => `Atende ${n} por hora`,
      foto(n) {
        const total = tempo(19, n);
        return {
          texto: n === 20 ? "Uma vaga de folga por hora, e uma hora inteira por pessoa." : n === 21 ? "Só 5% mais rápido, e o tempo caiu à metade." : "Cada passo ajuda menos que o anterior.",
          conta: [`60 ÷ (${n} − 19) = ${numero(total)}`],
          barras: [barra("Tempo médio", total, 60, `${numero(total)} min`)],
          ys: [total],
        };
      },
    },
    lote: {
      titulo: "O tamanho do lote",
      controle: "Vendas por lote",
      legenda: "Segundos para tratar 1.000 vendas. Cada começo custa 2 segundos, e cada venda, 0,01.",
      valores: [1, 10, 50, 100, 250, 500, 1000],
      inicio: 1,
      mostrar: (n) => (n === 1 ? "Uma por vez" : n === 1000 ? "Tudo junto" : `De ${n} em ${n}`),
      foto(n) {
        const s = lote(n);
        const vezes = 1000 / n;
        return {
          texto: n === 1 ? "Quase todo o tempo é gasto em começar." : n < 1000 ? "Começa menos vezes. A venda espera o lote encher." : "O mais rápido de todos, e o que mais espera: o dado é o de ontem.",
          conta: [`${numero(vezes)} × 2 + 1.000 × 0,01 = ${numero(s)}`],
          barras: [barra("Tempo para tratar", s, 2010, `${numero(s)} s`)],
          ys: [s],
        };
      },
    },
    copia: {
      titulo: "De quanto em quanto tempo copiar?",
      controle: "Entre uma cópia e outra",
      legenda: "Horas de vendas perdidas, no pior caso. A lanchonete aceita perder 1.",
      valores: [1, 2, 4, 6, 12, 24],
      inicio: 24,
      mostrar: (n) => (n === 1 ? "Uma cópia por hora" : n === 24 ? "Uma cópia por dia" : `Uma cópia a cada ${n} horas`),
      foto(n) {
        return {
          texto: n === 1 ? "Cumpre, por pouco. Falta contar o tempo que a própria cópia leva." : "Não cumpre. A queda sempre pode vir logo antes da próxima cópia.",
          conta: [`pode perder até ${n} ${n === 1 ? "hora" : "horas"}, e o combinado é 1`],
          barras: [barra("Perde até", n, 24, n === 1 ? "1 hora" : `${n} horas`), barra("O combinado", 1, 24, "1 hora")],
          ys: [n, 1],
        };
      },
    },
  });
})();
