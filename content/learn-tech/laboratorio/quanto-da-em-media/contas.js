// Médias: figurinhas, rifa e nomes num chapéu. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  const pacotes = (n) => faixa(1, n, 1).reduce((s, k) => s + n / k, 0);
  // Chance de ninguém tirar o próprio nome: 1 − 1 + 1/2 − 1/6 + …
  const ninguem = (n) => {
    let termo = 1;
    let soma = 1;
    for (let k = 1; k <= n; k++) soma += termo = -termo / k;
    return soma;
  };

  return motor({
    figurinhas: {
      titulo: "Completar o álbum",
      controle: "Figurinhas do álbum",
      legenda: "Linha cheia: pacotes no total. Linha tracejada: só os da última figurinha.",
      valores: faixa(2, 50, 1),
      inicio: 6,
      mostrar: (n) => `Álbum de ${n}`,
      foto(n) {
        const t = pacotes(n);
        return {
          texto: `Um pacote traz uma figurinha. A última custa, em média, ${n} pacotes.`,
          conta: [`primeira: 1 pacote`, `última: ${n} pacotes`, `total: ${numero(t, 1)} pacotes`],
          barras: [barra("Total médio", t, 225, numero(t, 1)), barra("Só a última", n, 225, numero(n))],
          ys: [t, n],
        };
      },
    },
    rifa: {
      titulo: "Comprar mais números",
      controle: "Números comprados",
      legenda: "Linha cheia: o que volta, em média. Linha tracejada: o que se gasta.",
      valores: faixa(0, 1000, 50),
      inicio: 50,
      mostrar: (n) => `${numero(n)} números`,
      foto: (n) => ({
        texto: n === 0 ? "Quem não compra não perde nada." : n === 1000 ? "Com todos os números, você ganha o prêmio. E perde 3.000 reais." : "A chance sobe, e a perda média sobe junto: 3 reais por número.",
        conta: [`gasto: R$ ${numero(5 * n)}`, `volta, em média: R$ ${numero(2 * n)}`, `saldo médio: ${numero(-3 * n)} reais`],
        barras: [barra("Chance de ganhar", n, 1000, `${numero(n / 10)}%`), barra("Perda média", 3 * n, 5000, `R$ ${numero(3 * n)}`)],
        ys: [2 * n, 5 * n],
      }),
    },
    chapeu: {
      titulo: "Nomes no chapéu",
      controle: "Pessoas",
      legenda: "Linha cheia: quantas tiram o próprio nome, em média. Linha tracejada: chance de cada uma.",
      valores: faixa(1, 20, 1),
      inicio: 2,
      mostrar: (n) => (n === 1 ? "1 pessoa" : `${n} pessoas`),
      foto: (n) => ({
        texto: n === 1 ? "Sozinha, só há o próprio nome para tirar." : "A chance de cada uma cai, o número de pessoas sobe, e a média fica em 1.",
        conta: [`${n} × 1/${n} = 1`, `ninguém tira o próprio: ${parte(ninguem(n))}`],
        barras: [barra("Cada pessoa", 1 / n, 1, parte(1 / n)), barra("Média na sala", 1, 1, "1"), barra("Ninguém tira", ninguem(n), 1, parte(ninguem(n)))],
        ys: [1, 1 / n],
      }),
    },
  });
})();
