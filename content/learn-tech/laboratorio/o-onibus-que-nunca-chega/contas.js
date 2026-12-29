// A espera no ponto, a espera sem memória e o pacote de 1 kg. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  // Área da curva normal até z desvios, somando fatias.
  const ate = (z) => {
    const n = 400;
    const h = z / n;
    const f = (x) => Math.exp((-x * x) / 2);
    const soma = faixa(1, n - 1, 1).reduce((s, i) => s + (i % 2 ? 4 : 2) * f(i * h), f(0) + f(z));
    return 0.5 + (soma * h) / 3 / Math.sqrt(2 * Math.PI);
  };
  const semMemoria = Math.exp(-1);

  return motor({
    ponto: {
      titulo: "Um ônibus a cada 10 min",
      controle: "Intervalos alternados",
      legenda: "Linha cheia: espera média. Linha tracejada: metade do intervalo médio.",
      valores: faixa(0, 10, 1),
      inicio: 0,
      mostrar: (d) => (d === 0 ? "10 e 10 min" : `${10 - d} e ${10 + d} min`),
      foto(d) {
        const espera = ((10 - d) ** 2 + (10 + d) ** 2) / 40;
        return {
          texto: d === 0 ? "Certinhos, a espera média é metade do intervalo." : d === 10 ? "De dois em dois, juntos. A média ainda é 10, e a espera dobrou." : "É mais fácil chegar durante o intervalo grande.",
          conta: [`intervalo médio: 10 min`, `cair no grande: ${10 + d} em 20`, `espera média: ${numero(espera, 2)} min`],
          barras: [barra("Espera média", espera, 10, `${numero(espera, espera % 1 ? 2 : 0)} min`), barra("Cair no grande", 10 + d, 20, parte((10 + d) / 20, 0))],
          ys: [espera, 5],
        };
      },
    },
    memoria: {
      titulo: "Já esperei tanto…",
      controle: "Tempo já esperado",
      legenda: "Chance de esperar mais 10 minutos. Linha cheia: sem aviso. Tracejada: de 20 em 20.",
      valores: faixa(0, 15, 1),
      inicio: 0,
      mostrar: (t) => `${t} min no ponto`,
      foto(t) {
        const certo = Math.max(0, (10 - t) / (20 - t));
        return {
          texto: t === 0 ? "Você acabou de chegar." : t < 10 ? "No de 20 em 20, esperar adianta. No sem aviso, não muda nada." : "O de 20 em 20 chega em menos de 10. O sem aviso não lembra de você.",
          conta: [`sem aviso, média 10: ${parte(semMemoria)}`, `de 20 em 20: ${parte(certo)}`],
          barras: [barra("Sem aviso", semMemoria, 1, parte(semMemoria)), barra("De 20 em 20", certo, 1, parte(certo))],
          ys: [100 * semMemoria, 100 * certo],
        };
      },
    },
    pacote: {
      titulo: "O pacote de 1 kg",
      controle: "Média da máquina",
      legenda: "Parte dos pacotes com menos de 1.000 g. O desvio da máquina é 8 g.",
      valores: faixa(1000, 1024, 1),
      inicio: 1000,
      mostrar: (m) => `Média de ${numero(m)} g`,
      foto(m) {
        const p = m === 1000 ? 0.5 : 1 - ate((m - 1000) / 8);
        return {
          texto: m === 1000 ? "Com a média no limite, metade sai com menos." : p > 0.01 ? "Subir a média reduz os leves, e gasta mais produto." : "Menos de 1 em cada 100. O preço são os gramas a mais.",
          conta: [`gramas a mais: ${m - 1000}`, `desvios até o limite: ${numero((m - 1000) / 8, 2)}`, `com menos de 1 kg: ${parte(p, 2)}`],
          barras: [barra("Menos de 1 kg", p, 1, parte(p, 2))],
          ys: [100 * p],
        };
      },
    },
  });
})();
