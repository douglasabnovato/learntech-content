// As contas do uniforme e das porcentagens. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const casas = (n) => (Math.abs(n - Math.round(n)) < 1e-9 ? 0 : 2);
  const reais = (n) => `${numero(n, casas(n))} reais`;
  const porCento = (n) => `${numero(n, Math.abs(n - Math.round(n)) < 1e-9 ? 0 : 1)}%`;
  return motor({
    vaievolta: {
      titulo: "Sobe e desce igual",
      controle: "Porcentagem que sobe e depois desce",
      legenda: "Linha cheia: preço no fim, que cai cada vez mais depressa. Linha tracejada: preço de antes, 200 reais.",
      valores: faixa(0, 100, 5),
      inicio: 10,
      mostrar: (v) => `${v}%`,
      foto(v) {
        const alto = (200 * (100 + v)) / 100;
        const fim = (alto * (100 - v)) / 100;
        const perda = (v * v) / 100;
        return {
          texto: v === 0 ? "Sem mudança, o preço fica igual." : v === 100 ? "Dobrou e depois perdeu tudo: 100% de 400 é 400." : `O preço termina ${porCento(perda)} abaixo. ${v <= 50 ? "Dobre a porcentagem, e essa perda fica quatro vezes maior." : "Quanto maior a ida e a volta, mais ela tira."}`,
          conta: [`200 + ${v}% de 200 = ${numero(alto, casas(alto))}`, `${numero(alto, casas(alto))} − ${v}% de ${numero(alto, casas(alto))} = ${numero(fim, casas(fim))}`],
          barras: [barra("Antes", 200, 400, "200 reais"), barra("Depois da alta", alto, 400, reais(alto)), barra("Depois do desconto", fim, 400, reais(fim))],
          ys: [fim, 200],
        };
      },
    },
    desfazer: {
      titulo: "O desconto que desfaz",
      controle: "Alta de preço",
      legenda: "Linha cheia: desconto que desfaz a alta. Linha tracejada: a própria alta.",
      valores: faixa(0, 300, 10),
      inicio: 50,
      mostrar: (v) => `${v}%`,
      foto(v) {
        const alto = 2 * (100 + v);
        const desconto = (100 * v) / (100 + v);
        return {
          texto: v === 0 ? "Sem alta, não há o que desfazer." : `Um desconto de ${porCento(desconto)} volta aos 200 reais. A alta pode passar de 100%; o desconto que a desfaz, nunca.`,
          conta: [`200 + ${v}% = ${numero(alto)}`, `${numero(alto - 200)} ÷ ${numero(alto)} = ${porCento(desconto)}`],
          barras: [barra("Alta", v, 300, `${v}%`), barra("Desconto que desfaz", desconto, 300, porCento(desconto))],
          ys: [desconto, v],
        };
      },
    },
    lucro: {
      titulo: "O mesmo lucro, duas bases",
      controle: "Preço de venda de um produto que custa 80",
      legenda: "Linha cheia: lucro sobre o custo. Linha tracejada: lucro sobre o preço.",
      valores: faixa(80, 320, 10),
      inicio: 100,
      mostrar: (v) => `${v} reais`,
      foto(v) {
        const lucro = v - 80;
        const custo = (100 * lucro) / 80;
        const preco = (100 * lucro) / v;
        return {
          texto: lucro === 0 ? "Vendeu pelo custo: não há lucro em base nenhuma." : `Os mesmos ${lucro} reais são ${porCento(custo)} do custo e ${porCento(preco)} do preço. A distância cresce com o lucro.`,
          conta: [`${lucro} ÷ 80 = ${porCento(custo)} do custo`, `${lucro} ÷ ${v} = ${porCento(preco)} do preço`],
          barras: [barra("Sobre o custo", custo, 300, porCento(custo)), barra("Sobre o preço", preco, 300, porCento(preco))],
          ys: [custo, preco],
        };
      },
    },
  });
})();
