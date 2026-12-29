// Coincidências: aniversários, dois dados e códigos ao acaso. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  // Chance de todos diferentes, com n sorteios entre "casos" valores iguais em chance.
  const diferentes = (n, casos) => faixa(0, n - 1, 1).reduce((p, i) => (p * (casos - i)) / casos, 1);
  const meuDia = (n) => 1 - (364 / 365) ** (n - 1);
  const jeitos = (s) => 6 - Math.abs(s - 7);

  return motor({
    sala: {
      titulo: "Dois no mesmo dia",
      controle: "Pessoas na sala",
      legenda: "Linha cheia: algum par igual. Linha tracejada: alguém no seu dia.",
      valores: faixa(2, 60, 1),
      inicio: 2,
      mostrar: (n) => `${n} pessoas`,
      foto(n) {
        const p = 1 - diferentes(n, 365);
        const texto = n < 23 ? "Ainda é mais provável que todos sejam diferentes." : n === 23 ? "Aqui a chance passa de metade." : "Já é mais provável haver um par do que não haver.";
        return {
          texto,
          conta: [`pares para comparar: ${numero((n * (n - 1)) / 2)}`, `todos diferentes: ${parte(1 - p)}`, `algum par: ${parte(p)}`],
          barras: [barra("Algum par", p, 1, parte(p)), barra("No seu dia", meuDia(n), 1, parte(meuDia(n)))],
          ys: [100 * p, 100 * meuDia(n)],
        };
      },
    },
    dados: {
      titulo: "A soma de dois dados",
      controle: "Soma",
      legenda: "Quantos dos 36 pares dão cada soma, de 2 a 12.",
      valores: faixa(2, 12, 1),
      inicio: 2,
      mostrar: (s) => `Soma ${s}`,
      foto(s) {
        const n = jeitos(s);
        const primeiro = Math.max(1, s - 6);
        return {
          texto: s === 7 ? "É a soma com mais pares: 1 em 6." : n === 1 ? "Só um par dá esta soma." : `São ${n} pares, e não 1 resultado em 11.`,
          conta: [`${faixa(primeiro, primeiro + n - 1, 1).map((a) => `${a}+${s - a}`).join(" ")}`, `${n} em 36 = ${parte(n / 36)}`],
          barras: [barra("Pares", n, 36, `${n} de 36`)],
          ys: [n],
        };
      },
    },
    codigo: {
      titulo: "Códigos de quatro números",
      controle: "Pedidos",
      legenda: "Chance de já haver dois pedidos com o mesmo código.",
      valores: faixa(9, 299, 10),
      inicio: 9,
      mostrar: (n) => `${n} pedidos`,
      foto(n) {
        const p = 1 - diferentes(n, 10000);
        return {
          texto: p < 0.5 ? "São 10 mil códigos. Parece que sobra, e o risco já cresce." : n === 119 ? "Metade de chance, com pouco mais de 1 pedido para cada 100 códigos." : "Já é mais provável haver código repetido.",
          conta: [`${n} pedidos, 10.000 códigos`, `algum repetido: ${parte(p)}`],
          barras: [barra("Pedidos", n, 10000, `${numero(n / 100, 2)}%`), barra("Algum repetido", p, 1, parte(p))],
          ys: [100 * p],
        };
      },
    },
  });
})();
