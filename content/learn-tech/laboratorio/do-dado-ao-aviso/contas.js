// As 600 casas do capítulo: o corte, os dois erros e o custo de cada um. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  let semente = 11;
  const sorteio = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
  const casas = Array.from({ length: 600 }, () => {
    const vaza = sorteio() < 0.05;
    const base = sorteio() < 0.15 ? sorteio() * 12 : sorteio() * 3;
    return { vaza, minimo: +(base + (vaza ? 4 + sorteio() * 14 : 0)).toFixed(1) };
  });
  const [treino, teste] = [casas.slice(0, 300), casas.slice(300)];
  const medir = (grupo, corte) => {
    const avisadas = grupo.filter((c) => c.minimo >= corte);
    const certos = avisadas.filter((c) => c.vaza).length;
    return { avisos: avisadas.length, certos, falsos: avisadas.length - certos, perdidos: grupo.filter((c) => c.vaza).length - certos };
  };
  const custo = (m, perder) => m.falsos * 20 + m.perdidos * perder;
  const parte = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const CORTES = faixa(1, 15, 0.5);
  const mostrar = (v) => `Avisa a partir de ${numero(v, 1)}`;
  const reais = (n) => `${numero(n)} reais`;
  const dinheiro = (perder, maximo) => (v) => {
    const m = medir(treino, v);
    const total = custo(m, perder);
    const melhor = Math.min(...CORTES.map((c) => custo(medir(treino, c), perder)));
    const primeiro = CORTES.find((c) => custo(medir(treino, c), perder) === melhor);
    return {
      texto: total === melhor ? "É o menor custo: aqui os dois erros, somados, pesam menos." : v < primeiro ? "Corte baixo demais: paga-se muita visita à toa." : "Corte alto demais: passa vazamento sem aviso, e ele custa caro.",
      conta: [`${m.falsos} visitas à toa × 20 = ${numero(m.falsos * 20)}`, `${m.perdidos} perdidos × ${numero(perder)} = ${numero(m.perdidos * perder)}`].map(inteira),
      barras: [barra("À toa", m.falsos * 20, maximo, reais(m.falsos * 20)), barra("Perdidos", m.perdidos * perder, maximo, reais(m.perdidos * perder)), barra("Total", total, maximo, reais(total))],
      ys: [total],
    };
  };
  const erros = (grupo, fala) => (v) => {
    const m = medir(grupo, v);
    const [p, c] = [parte(m.certos, m.avisos), parte(m.certos, m.certos + m.perdidos)];
    return {
      texto: fala(m, v),
      conta: [`${m.certos} certos de ${m.avisos} avisos`, `${m.certos} avisados de ${m.certos + m.perdidos} vazamentos`],
      barras: [barra("Precisão", p, 100, `${p}%`), barra("Cobertura", c, 100, `${c}%`)],
      ys: [p, c],
    };
  };
  const legenda = "Em %. Cheia: precisão. Tracejada: cobertura.";
  return motor({
    corte: {
      titulo: "Dois erros que brigam", controle: "Menor consumo da madrugada", legenda, valores: CORTES, inicio: 5, mostrar,
      foto: erros(treino, (m) => m.perdidos ? `Visitas à toa: ${m.falsos}. Vazamentos sem aviso: ${m.perdidos}. Menos incômodo, e mais gente sem saber.` : `Visitas à toa: ${m.falsos}. Nenhum vazamento ficou sem aviso.`),
    },
    custo: { titulo: "O corte mais barato", controle: "Menor consumo da madrugada", legenda: "Custo dos erros, em reais, nas casas do treino.", valores: CORTES, inicio: 2, mostrar, foto: dinheiro(150, 4020) },
    caro: { titulo: "Se perder custar 1.000", controle: "Menor consumo da madrugada", legenda: "Custo dos erros, em reais. Agora cada vazamento perdido custa 1.000.", valores: CORTES, inicio: 6, mostrar, foto: dinheiro(1000, 11000) },
    novas: {
      titulo: "Nas casas novas", controle: "Menor consumo da madrugada", legenda, valores: CORTES, inicio: 6, mostrar,
      foto: erros(teste, (m, v) => `À toa: ${m.falsos}. Perdidos: ${m.perdidos}. ${v === 6 ? "É o corte escolhido no treino: só ele vale como prova, e com apenas 9 vazamentos." : "Só para olhar: escolher o corte por aqui estragaria o teste."}`),
    },
  });
})();
