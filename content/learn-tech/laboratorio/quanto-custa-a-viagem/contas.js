// As contas da viagem da banda. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const CAIXA = 3900;
  const ONIBUS = 1800;
  return motor({
    musicos: {
      titulo: "Quantos músicos cabem",
      controle: "Músicos na viagem",
      legenda: "Linha cheia: gasto. Linha tracejada: dinheiro em caixa.",
      valores: faixa(0, 80, 1),
      inicio: 50,
      mostrar: (v) => `${v} ${v === 1 ? "músico" : "músicos"}`,
      foto(v) {
        const gasto = ONIBUS + 35 * v;
        const sobra = CAIXA - gasto;
        const fim = sobra === 0 ? "Empatou: os dois lados valem o mesmo. É a solução da equação." : sobra > 0 ? `Sobram ${numero(sobra)} reais: ainda cabe gente.` : `Faltam ${numero(-sobra)} reais: é gente demais.`;
        return {
          texto: fim,
          conta: ["1.800 + 35 × músicos = 3.900", `1.800 + 35 × ${v} = ${numero(gasto)}`].map(inteira),
          barras: [barra("Gasto", gasto, 4600, `${numero(gasto)} reais`), barra("Em caixa", CAIXA, 4600, "3.900 reais")],
          ys: [gasto, CAIXA],
        };
      },
    },
    empresas: {
      titulo: "Qual ônibus é mais barato",
      controle: "Distância",
      legenda: "Linha cheia: Serra Azul. Linha tracejada: Boa Estrada.",
      valores: faixa(0, 600, 20),
      inicio: 100,
      mostrar: (v) => `${v} quilômetros`,
      foto(v) {
        const azul = 900 + 6 * v;
        const boa = 300 + 8 * v;
        const dif = Math.abs(azul - boa);
        return {
          texto: dif === 0 ? "Empate: aqui, tanto faz. Antes dele ganha uma empresa; depois, a outra." : `${azul < boa ? "Serra Azul" : "Boa Estrada"} sai ${numero(dif)} reais mais barata.`,
          conta: [`Serra Azul: 900 + 6 × ${v} = ${numero(azul)}`, `Boa Estrada: 300 + 8 × ${v} = ${numero(boa)}`].map(inteira),
          barras: [barra("Serra Azul", azul, 5100, `${numero(azul)} reais`), barra("Boa Estrada", boa, 5100, `${numero(boa)} reais`)],
          ys: [azul, boa],
        };
      },
    },
    almoco: {
      titulo: "E se o almoço encarecer?",
      controle: "Preço do almoço",
      legenda: "Linha cheia: músicos que viajam.",
      valores: faixa(20, 70, 1),
      inicio: 35,
      mostrar: (v) => `${v} reais`,
      foto(v) {
        const vao = Math.floor((CAIXA - ONIBUS) / v);
        const sobra = CAIXA - ONIBUS - vao * v;
        return {
          texto: `Viajam ${vao} músicos, e ${sobra === 1 ? "sobra 1 real" : sobra ? `sobram ${sobra} reais` : "não sobra nada"}. No começo da régua, cada real a mais tira mais gente do que no fim.`,
          conta: [`1.800 + ${v} × músicos = 3.900`, `2.100 ÷ ${v} = ${numero(2100 / v, 2)}, e vão ${vao}`].map(inteira),
          barras: [barra("Músicos que viajam", vao, 105, String(vao))],
          ys: [vao],
        };
      },
    },
  });
})();
