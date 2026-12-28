// Média e mediana, quem desistiu, quantas pessoas chamar e o custo de treinar. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const doMeio = (lista) => [...lista].sort((a, b) => a - b)[(lista.length - 1) / 2];
  return motor({
    media: {
      titulo: "Uma pessoa demora",
      controle: "Segundos da pessoa mais lenta",
      legenda: "Segundos. Linha cheia: a média dos sete. Tracejada: a mediana, o valor do meio.",
      valores: faixa(140, 400, 20),
      inicio: 140,
      mostrar: (v) => `${v} segundos`,
      foto(v) {
        const tempos = [90, 95, 100, 110, 120, 130, v];
        const media = tempos.reduce((a, b) => a + b) / 7;
        return { texto: v < 200 ? "Média e mediana estão perto: as duas descrevem o grupo." : media > 130 ? "A média passou do tempo de seis das sete pessoas. A mediana nem se mexeu." : "Uma pessoa só puxa a média. A mediana continua em 110.", conta: [`(645 + ${v}) ÷ 7 ≈ ${numero(media, 0)}`, "a do meio, em ordem: 110"].map(inteira), barras: [barra("Média", media, 400, numero(media, 0)), barra("Mediana", doMeio(tempos), 400, String(doMeio(tempos))), barra("Mais lenta", v, 400, String(v))], ys: [media, doMeio(tempos)] };
      },
    },
    desistiu: {
      titulo: "Rápido ou desistiu?",
      controle: "Pessoas que desistiram em 60 segundos",
      legenda: "Segundos, em média. Linha cheia: contando todos. Tracejada: só quem terminou.",
      valores: faixa(0, 14, 1),
      inicio: 0,
      mostrar: (v) => `${v} ${v === 1 ? "pessoa" : "pessoas"}`,
      foto(v) {
        const todos = (885 + 60 * v) / (7 + v);
        const eficacia = (700 / (7 + v));
        return { texto: v === 0 ? "Sete terminaram, e ninguém desistiu. As duas médias são a mesma." : v < 7 ? "A média de todos caiu. A tela parece melhor, e menos gente conseguiu." : "Metade ou mais desistiu, e o tempo nunca pareceu tão bom.", conta: [`(885 + ${v} × 60) ÷ ${7 + v} ≈ ${numero(todos, 0)}`, `terminaram: 7 de ${7 + v}`].map(inteira), barras: [barra("Todos", todos, 130, numero(todos, 0)), barra("Terminou", 885 / 7, 130, "126"), barra("Eficácia", eficacia, 100, `${numero(eficacia, 0)}%`)], ys: [todos, 885 / 7] };
      },
    },
    chamar: {
      titulo: "Quantas pessoas chamar?",
      controle: "Pessoas no teste",
      legenda: "Chance de alguém tropeçar, em %. Cheia: pega 3 em 10. Tracejada: 1 em 10.",
      valores: faixa(1, 15, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "pessoa" : "pessoas"}`,
      foto(v) {
        const [comum, raro] = [100 * (1 - 0.7 ** v), 100 * (1 - 0.9 ** v)];
        return { texto: v < 5 ? "Pouca gente: até o tropeço comum pode passar sem ninguém ver." : raro < 50 ? "O tropeço comum quase sempre aparece. O raro ainda escapa muito." : "Agora até o raro aparece na maioria das vezes. Porcentagem do bairro, ainda não.", conta: [`comum: 100 − 100 × 0,7^${v} ≈ ${numero(comum, 1)}%`, `raro: 100 − 100 × 0,9^${v} ≈ ${numero(raro, 1)}%`].map(inteira), barras: [barra("Comum", comum, 100, `${numero(comum, 1)}%`), barra("Raro", raro, 100, `${numero(raro, 1)}%`)], ys: [comum, raro] };
      },
    },
    treinar: {
      titulo: "Treinar ou consertar?",
      controle: "Meses que se passaram",
      legenda: "Dias de trabalho gastos. Linha cheia: treinando. Tracejada: o conserto, 20 dias.",
      valores: faixa(0, 12, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "mês" : "meses"}`,
      foto(v) {
        const gasto = v * 6;
        return { texto: gasto < 20 ? "Por enquanto, treinar gastou menos. É por isso que o conserto vai ficando." : "Treinar já custou mais que o conserto. E o mês que vem tem mais duas pessoas.", conta: [`2 pessoas × 3 dias × ${v} = ${gasto}`].map(inteira), barras: [barra("Treinar", gasto, 72, String(gasto)), barra("Consertar", 20, 72, "20")], ys: [gasto, 20] };
      },
    },
  });
})();
