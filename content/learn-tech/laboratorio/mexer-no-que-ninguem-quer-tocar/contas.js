// A função antiga e a nova, dia a dia, e quantas diferenças aparecem conforme os casos comparados. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  // O código antigo, como está há dez anos.
  function antigo(d, t) {
    let v = 0;
    if (t === 1) {
      if (d > 2) v = Math.min(d * 2, 20);
    } else if (t === 2) {
      if (d > 2) v = Math.min(d * 2, 20) / 2;
    } else if (d > 3) v = d * 2;
    return v;
  }
  // O novo, com a regra como todos lembram.
  function novo(dias, tipo) {
    if (dias <= 2) return 0;
    const cheia = Math.min(dias * 2, 20);
    return tipo === 2 ? cheia / 2 : cheia;
  }
  const reais = (n) => `R$ ${numero(n)}`;
  const diasDe = (n) => (n === 1 ? "1 dia" : `${n} dias`);

  function porTipo(titulo, tipo, texto) {
    return {
      titulo,
      controle: "Dias de atraso",
      legenda: "Multa em reais. Linha cheia: função antiga. Tracejada: função nova.",
      valores: faixa(0, 30, 1),
      inicio: 5,
      mostrar: diasDe,
      foto(n) {
        const a = antigo(n, tipo);
        const b = novo(n, tipo);
        return {
          texto: texto(n, a === b),
          conta: [`antiga ${numero(a)}, nova ${numero(b)}: ${a === b ? "iguais" : "diferentes"}`],
          barras: [barra("Antiga", a, 60, reais(a)), barra("Nova", b, 60, reais(b))],
          ys: [a, b],
        };
      },
    };
  }
  const iguais = (n) => (n <= 2 ? "Está na folga: nenhuma das duas cobra." : n <= 9 ? "As duas cobram por dia." : "As duas chegaram ao teto.");

  return motor({
    tipo3: porTipo("Tipo 3: o que ninguém lembrava", 3, (n, igual) =>
      igual ? (n <= 2 ? "Está na folga: nenhuma das duas cobra." : "As duas cobram 2 reais por dia.") : n === 3 ? "A função antiga dá 3 dias de folga. A nova, 2." : "A função antiga não tem teto neste tipo.",
    ),
    comum: porTipo("Tipo 1: a regra que todos lembram", 1, iguais),
    socio: porTipo("Tipo 2: metade do preço", 2, iguais),
    casos: {
      titulo: "Quantos casos comparar?",
      controle: "Comparar de 0 até",
      legenda: "Diferenças achadas, somando os três tipos de pessoa.",
      valores: faixa(1, 30, 1),
      inicio: 2,
      mostrar: diasDe,
      foto(n) {
        const achadas = faixa(0, n, 1).flatMap((d) => [1, 2, 3].filter((t) => antigo(d, t) !== novo(d, t))).length;
        const total = 3 * (n + 1);
        return {
          texto:
            achadas === 0
              ? "Tudo igual. Dá vontade de parar aqui, e seria cedo."
              : achadas === 1
                ? "Apareceu a folga de 3 dias. Do teto, nem sinal."
                : n === 30
                  ? "São as 21 do capítulo, todas no tipo 3."
                  : "Agora aparece também a falta do teto.",
          conta: [`3 tipos × ${n + 1} dias = ${total} casos`],
          barras: [barra("Diferentes", achadas, 93, String(achadas)), barra("Comparados", total, 93, String(total))],
          ys: [achadas],
        };
      },
    },
  });
})();
