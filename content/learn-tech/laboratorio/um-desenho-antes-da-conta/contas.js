// Os mesmos números, desenhados de jeitos diferentes. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const [ABRIL, MAIO] = [10000, 10200];
  const VENDAS = [8, 12, 15, 9, 14, 11, 18, 12, 11, 45, 52, 48, 55, 13, 10, 50];
  return motor({
    eixo: {
      titulo: "Onde o eixo começa",
      controle: "Valor em que o eixo começa",
      legenda: "Quantas vezes a barra de maio parece maior que a de abril.",
      valores: faixa(0, 9800, 200),
      inicio: 0,
      mostrar: (v) => `O eixo começa em ${numero(v)}`,
      foto(v) {
        const [a, b] = [ABRIL - v, MAIO - v];
        const parece = b / a;
        return {
          texto: v === 0 ? "A barra de maio parece 2% maior, e é isso mesmo: as vendas cresceram 2%." : v < 2000 ? "Com um corte pequeno, quase não se nota: a barra parece uns 2% maior." : `A barra de maio parece ${numero(100 * (parece - 1), 1)}% maior. As vendas cresceram só 2%.`,
          conta: [`abril: 10.000 − ${numero(v)} = ${numero(a)}`, `maio: 10.200 − ${numero(v)} = ${numero(b)}`].map(inteira),
          barras: [barra("Abril, no desenho", a, b, "10.000"), barra("Maio, no desenho", b, b, "10.200")],
          ys: [parece],
        };
      },
    },
    faixas: {
      titulo: "A largura das faixas",
      controle: "Largura de cada faixa, em reais",
      legenda: "Linha cheia: faixas desenhadas. Linha tracejada: faixas vazias no meio.",
      valores: faixa(1, 40, 1),
      inicio: 10,
      mostrar: (v) => `Faixas de ${v} ${v === 1 ? "real" : "reais"}`,
      foto(v) {
        const cheias = new Set(VENDAS.map((x) => Math.floor(x / v)));
        const [de, ate] = [Math.min(...cheias), Math.max(...cheias)];
        const todas = ate - de + 1;
        const vazias = todas - cheias.size;
        const buraco = Array.from({ length: todas }, (_, i) => de + i).filter((i) => i * v >= 19 && (i + 1) * v <= 45).length;
        const texto = !buraco
          ? "Nenhuma faixa fica vazia: o desenho já não mostra o buraco entre os dois grupos."
          : vazias > buraco
            ? "Faixas estreitas demais: há buracos dentro dos grupos, e o desenho vira ruído."
            : "Os dois grupos aparecem: quem leva pouca coisa e quem leva a lista escolar.";
        return {
          texto,
          conta: ["16 vendas, de 8 a 55 reais", `${todas} faixas, ${vazias} sem nenhuma venda`].map(inteira),
          barras: [barra("Faixas no desenho", todas, 48, String(todas)), barra("Faixas vazias", vazias, 48, String(vazias))],
          ys: [todas, vazias],
        };
      },
    },
    area: {
      titulo: "O desenho que incha",
      controle: "Por quanto o valor foi multiplicado",
      legenda: "Linha cheia: a área do desenho. Linha tracejada: o valor.",
      valores: faixa(1, 4, 0.1),
      inicio: 2,
      mostrar: (v) => `Valor multiplicado por ${numero(v, 1)}`,
      foto(v) {
        return {
          texto: v === 1 ? "Sem crescimento, os dois desenhos são iguais." : `Esticando altura e largura, a área fica multiplicada por ${numero(v * v, 2)}.`,
          conta: [`altura × largura: ${numero(v, 1)} × ${numero(v, 1)} = ${numero(v * v, 2)}`, `justo seria esticar cada lado por ${numero(Math.sqrt(v), 2)}`].map(inteira),
          barras: [barra("O valor", v, 16, `× ${numero(v, 1)}`), barra("O que se vê", v * v, 16, `× ${numero(v * v, 2)}`)],
          ys: [v * v, v],
        };
      },
    },
  });
})();
