// O peso de cada critério e quem vence. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const NOTAS = { equipe: [1, 4, 2], regiao: [5, 5, 5], preco: [4, 3, 4], saida: [3, 3, 3] };
  const PESOS = { equipe: 5, regiao: 3, preco: 4, saida: 3 };
  const LOJAS = ["A", "B", "C"];
  const cena = (dados, criterio, frase, maximo) => ({
    ...dados,
    legenda: "Total de pontos. Cheia: loja B. Tracejada: loja C.",
    inicio: PESOS[criterio],
    mostrar: (v) => `peso ${v}`,
    foto(v) {
      const base = LOJAS.map((_, i) => Object.keys(PESOS).filter((c) => c !== criterio).reduce((s, c) => s + PESOS[c] * NOTAS[c][i], 0));
      const total = base.map((b, i) => b + v * NOTAS[criterio][i]);
      const maior = Math.max(...total);
      const vencem = LOJAS.filter((_, i) => total[i] === maior);
      const quem = vencem.length > 1 ? `Empatam ${vencem.join(" e ")}.` : `Vence a ${vencem[0]}.`;
      return {
        texto: `${quem} ${frase(v, vencem.join())}`,
        conta: LOJAS.map((loja, i) => `${loja}: ${base[i]} + ${v} × ${NOTAS[criterio][i]} = ${total[i]}`).map(inteira),
        barras: [barra("Loja B", total[1], maximo, `${total[1]} pontos`), barra("Loja C", total[2], maximo, `${total[2]} pontos`)],
        ys: [total[1], total[2]],
      };
    },
  });
  return motor({
    equipe: cena({ titulo: "Quem a equipe conhece", controle: "Peso de “a equipe já conhece”", valores: faixa(0, 6, 1) }, "equipe", (v, q) => (q === "B" ? "Este critério decide, porque as notas dele são as mais diferentes." : "Com pouco peso para a equipe, a B perde a vantagem que tinha."), 60),
    preco: cena({ titulo: "O preço", controle: "Peso do preço", valores: faixa(0, 12, 1) }, "preco", (v, q) => (q === "B" ? "O preço só empata com peso 10, o dobro do da equipe, e só vira o jogo com 11." : v === 10 ? "O peso é o dobro do da equipe, e ainda assim só empata." : "Só com um peso enorme o preço vira o jogo."), 86),
    regiao: cena({ titulo: "Perto do público", controle: "Peso de “perto do público”", valores: faixa(0, 6, 1) }, "regiao", () => "Todas têm nota 5: mude o peso quanto quiser, e a diferença de pontos entre elas é a mesma.", 72),
  });
})();
