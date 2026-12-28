// 240 súmulas: combinar, dividir e juntar. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const min = (n) => `${numero(n, Number.isInteger(n) ? 0 : 1)} min`;
  const exato = (n) => `${numero(n, [0, 1].find((c) => Number.isInteger(n * 10 ** c)) ?? 2)} min`;
  const fila = (p) => 4 + 240 / p + 2 * p;
  const parte = (p) => numero(240 / p, Number.isInteger(240 / p) ? 0 : Number.isInteger((240 / p) * 10) ? 1 : 2);
  const rodadas = (p) => Math.ceil(Math.log2(p));
  const pares = (p) => 4 + 240 / p + 2 * rodadas(p);
  const pessoas = (v) => `${v} ${v === 1 ? "pessoa" : "pessoas"}`;
  return motor({
    fila: {
      titulo: "Quantas pessoas chamar?",
      controle: "Pessoas passando a limpo",
      legenda: "O tempo total: cai depressa, para e volta a subir.",
      valores: faixa(1, 40, 1),
      inicio: 1,
      mostrar: pessoas,
      foto(v) {
        const t = fila(v);
        return {
          texto: `${min(t)} no total. ${v === 11 ? "É o menor tempo de todos." : v < 8 ? "Mais uma pessoa ainda ajuda bastante." : v < 11 ? "Mais uma pessoa ajuda, mas já quase nada." : "Mais uma pessoa já atrapalha: juntar toma o tempo que dividir poupou."}`,
          conta: [`combinar 4 + dividir ${min(240 / v)}`, `+ juntar 2 × ${v} = ${2 * v} min`].map(inteira),
          barras: [barra("Dividir", 240 / v, 240, min(240 / v)), barra("Juntar", 2 * v, 240, min(2 * v))],
          ys: [t],
        };
      },
    },
    pares: {
      titulo: "Juntar em pares",
      controle: "Pessoas passando a limpo",
      legenda: "Linha cheia: juntando em pares. Linha tracejada: juntando em fila.",
      valores: [1, 2, 4, 8, 16, 32, 64],
      inicio: 8,
      mostrar: pessoas,
      foto(v) {
        const [a, b] = [pares(v), fila(v)];
        const r = rodadas(v);
        return {
          texto: v === 1 ? "Uma pessoa só não divide. Em pares, não há o que juntar." : v === 2 ? "Com duas pessoas, há só um par: a diferença é pequena." : `Em pares, bastam ${r} rodadas. Em fila, são ${v} entregas, uma depois da outra.`,
          conta: [`em pares: 4 + ${parte(v)} + 2 × ${r} = ${exato(a)}`, `em fila: 4 + ${parte(v)} + 2 × ${v} = ${exato(b)}`].map(inteira),
          barras: [barra("Em pares", a, 246, exato(a)), barra("Em fila", b, 246, exato(b))],
          ys: [a, b],
        };
      },
    },
    nucleos: {
      titulo: "Um forte ou dois simples?",
      controle: "Parte do serviço que se divide",
      legenda: "Quantas vezes mais rápido que um simples. Cheia: dois simples. Tracejada: um forte.",
      valores: faixa(0, 100, 5),
      inicio: 100,
      mostrar: (v) => `${v}% se divide`,
      foto(v) {
        const dois = 1 / (1 - v / 100 + v / 200);
        const forte = Math.sqrt(2);
        return {
          texto: dois > forte ? "Dois núcleos simples ganham: a parte que se divide é grande o bastante." : "Um núcleo forte ganha: ele apressa também a parte que não se divide.",
          conta: [`com dois: ${100 - v} + ${v} ÷ 2 = ${numero(100 - v / 2, v % 2 ? 1 : 0)}% do tempo`, "um com o dobro de peças: √2 = 1,41"].map(inteira),
          barras: [barra("Dois simples", dois, 2, `× ${numero(dois, 2)}`), barra("Um forte", forte, 2, "× 1,41")],
          ys: [dois, forte],
        };
      },
    },
  });
})();
