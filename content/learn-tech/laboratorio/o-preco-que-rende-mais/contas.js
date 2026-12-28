// As contas do ingresso da festa. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const reais = (n) => `${numero(n)} reais`;
  const comCentavos = (n) => numero(n, Math.abs(n - Math.round(n)) < 1e-9 ? 0 : 2);
  return motor({
    ingresso: {
      titulo: "Que preço cobrar?",
      controle: "Preço do ingresso",
      legenda: "Linha cheia: arrecadação, que sobe até 15 reais e depois desce. Linha tracejada: custo do salão, 1.200 reais.",
      valores: faixa(0, 30, 1),
      inicio: 5,
      mostrar: (v) => `${v} ${v === 1 ? "real" : "reais"}`,
      foto(v) {
        const pessoas = 180 - 6 * v;
        const total = v * pessoas;
        const proximo = (v + 1) * (pessoas - 6) - total;
        const texto = v === 15 ? "É o vértice: subir ou baixar 1 real perde 6 reais. O máximo é 1.350." : v === 30 ? "Ninguém vem. De graça ou caro demais, a arrecadação é a mesma: zero." : `Cobrar 1 real a mais ${proximo > 0 ? "rende" : "perde"} ${Math.abs(proximo)} reais. ${total === 1200 ? "O salão se paga, sem sobra." : total > 1200 ? "O salão se paga." : "Ainda não paga o salão."}`;
        return {
          texto,
          conta: [`pessoas: 180 − 6 × ${v} = ${pessoas}`, `arrecadação: ${v} × ${pessoas} = ${numero(total)}`].map(inteira),
          barras: [barra("Pessoas", pessoas, 180, String(pessoas)), barra("Arrecadação", total, 1350, reais(total)), barra("Custo do salão", 1200, 1350, "1.200 reais")],
          ys: [total, 1200],
        };
      },
    },
    fuga: {
      titulo: "Se o público fugir mais",
      controle: "Pessoas que desistem a cada real",
      legenda: "Linha cheia: melhor preço, que cai depressa e depois devagar.",
      valores: faixa(3, 18, 1),
      inicio: 6,
      mostrar: (v) => `${v} pessoas`,
      foto(v) {
        const preco = 90 / v;
        return {
          texto: `O melhor preço é ${comCentavos(preco)}. Mude a régua: o preço muda, e o público, não. No melhor preço, vêm sempre 90, a metade dos 180.`,
          conta: [`180 ÷ (2 × ${v}) ${Number.isInteger(preco * 100) ? "=" : "≈"} ${comCentavos(preco)}`, `90 pessoas × ${comCentavos(preco)} ${Number.isInteger(preco * 100) ? "=" : "≈"} ${comCentavos(90 * preco)}`].map(inteira),
          barras: [barra("Melhor preço", preco, 30, `${comCentavos(preco)} reais`), barra("Público nesse preço", 90, 180, "90 pessoas"), barra("Arrecadação", 90 * preco, 2700, `${comCentavos(90 * preco)} reais`)],
          ys: [preco],
        };
      },
    },
    salao: {
      titulo: "Que salão dá para pagar",
      controle: "Custo do salão",
      legenda: "Linha cheia: maior preço que paga o salão. Linha tracejada: menor preço. Elas se encontram em 15 reais.",
      valores: faixa(0, 1500, 50),
      inicio: 1200,
      mostrar: reais,
      foto(v) {
        const delta = 180 * 180 - 4 * 6 * v;
        const raiz = delta >= 0 ? Math.sqrt(delta) : null;
        const [menor, maior] = raiz === null ? [null, null] : [(180 - raiz) / 12, (180 + raiz) / 12];
        const texto = raiz === null ? "Delta negativo: nenhum preço paga este salão. Mude de salão." : raiz === 0 ? "Delta zero: só um preço paga, 15 reais." : `Delta positivo: qualquer preço entre ${comCentavos(menor)} e ${comCentavos(maior)} paga o salão.`;
        return {
          texto,
          conta: [`6 × preço² − 180 × preço + ${numero(v)} = 0`, `delta: 180² − 4 × 6 × ${numero(v)} = ${numero(delta)}`].map(inteira),
          barras: raiz === null ? [barra("Menor preço", 0, 30, "não existe"), barra("Maior preço", 0, 30, "não existe")] : [barra("Menor preço", menor, 30, `${comCentavos(menor)} reais`), barra("Maior preço", maior, 30, `${comCentavos(maior)} reais`)],
          ys: [maior, menor],
        };
      },
    },
  });
})();
