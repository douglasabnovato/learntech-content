// Notas de uma loja, esperas somadas e a vida de uma peça. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  return motor({
    loja: {
      titulo: "A nota da loja nova",
      controle: "Avaliações",
      legenda: "A nota provável, mais e menos um desvio. As duas linhas se aproximam.",
      valores: faixa(0, 200, 5),
      inicio: 0,
      mostrar: (n) => `${n} avaliações`,
      foto(n) {
        const a = 1 + (4 * n) / 5;
        const b = 1 + n / 5;
        const media = a / (a + b);
        const desvio = Math.sqrt((media * (1 - media)) / (a + b + 1));
        return {
          texto: n === 0 ? "Sem nenhuma nota, tudo é possível por igual." : n < 50 ? "Quatro boas em cada cinco. Ainda se sabe pouco." : "A proporção é a mesma. O que mudou foi a certeza.",
          conta: [`boas: ${(4 * n) / 5}, ruins: ${n / 5}`, `Beta (${a}, ${b})`, `${parte(media)}, desvio de ${numero(100 * desvio, 1)}`],
          barras: [barra("Média", media, 1, parte(media)), barra("Desvio", desvio, 1, numero(100 * desvio, 1))],
          ys: [100 * (media + desvio), 100 * (media - desvio)],
        };
      },
    },
    fila: {
      titulo: "Pessoas na sua frente",
      controle: "Pessoas",
      legenda: "Linha cheia: espera média. Linha tracejada: o desvio.",
      valores: faixa(1, 12, 1),
      inicio: 1,
      mostrar: (k) => (k === 1 ? "1 pessoa" : `${k} pessoas`),
      foto(k) {
        const desvio = 10 * Math.sqrt(k);
        return {
          texto: k === 1 ? "Uma espera só: o desvio é do tamanho da média." : "Cada uma leva 10 minutos, em média. O desvio cresce mais devagar que a média.",
          conta: [`média: ${10 * k} min`, `variância: ${numero(100 * k)}`, `desvio: ${numero(desvio, 1)} min`],
          barras: [barra("Média", 10 * k, 120, `${10 * k} min`), barra("Desvio", desvio, 120, `${numero(desvio, 1)} min`)],
          ys: [10 * k, desvio],
        };
      },
    },
    peca: {
      titulo: "Velha falha mais que nova?",
      controle: "Forma da Weibull",
      legenda: "Chance de falhar no próximo mês. Linha cheia: peça velha. Tracejada: peça nova.",
      valores: faixa(0.5, 3, 0.25),
      inicio: 1,
      mostrar: (k) => `Forma ${numero(k, k % 1 ? (k % 0.5 ? 2 : 1) : 0)}`,
      foto(k) {
        // Escala de 10 meses. A nova tem 0, e a velha, 10 meses de uso.
        const nova = 1 - Math.exp(-(0.1 ** k));
        const velha = 1 - Math.exp(1 - 1.1 ** k);
        return {
          texto: k < 1 ? "Forma menor que 1: quem passa do começo dura mais." : k === 1 ? "Forma 1: a idade não importa. É a exponencial." : "Forma maior que 1: é desgaste. A velha falha mais.",
          conta: [`nova: ${parte(nova)}`, `com 10 meses: ${parte(velha)}`],
          barras: [barra("Peça nova", nova, 1, parte(nova)), barra("Com 10 meses", velha, 1, parte(velha))],
          ys: [100 * velha, 100 * nova],
        };
      },
    },
  });
})();
