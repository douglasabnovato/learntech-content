// O dado da época, que pega o resto por 6 de dez valores, e o dado de fatias iguais. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const faces = [1, 2, 3, 4, 5, 6];
  const vezes = (n) => `${numero(n)} ${n === 1 ? "vez" : "vezes"}`;
  const cento = (n) => `${numero(100 * n, 1)}%`;
  const viciado = (x) => (Math.floor(x * 10) % 6) + 1;
  const honesto = (x) => Math.floor(x * 6) + 1;

  // Gerador próprio, com começo fixo: assim as jogadas são sempre as mesmas e dá para conferir. Não serve para segredo.
  function gerador(semente) {
    let a = semente;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const paradas = [20, 100, 600, 6000, 60000];
  function jogar(dado) {
    const sorteio = gerador(2016);
    const conta = [0, 0, 0, 0, 0, 0];
    const fotos = {};
    for (let i = 1; i <= 60000; i++) {
      conta[dado(sorteio()) - 1]++;
      if (paradas.includes(i)) fotos[i] = [...conta];
    }
    return fotos;
  }

  function jogadas(titulo, dado, textos) {
    const contas = jogar(dado);
    return {
      titulo,
      controle: "Jogadas",
      legenda: "Linha cheia: quanto a face 1 sai. Linha tracejada: quanto a face 6 sai.",
      valores: paradas,
      inicio: 20,
      mostrar: (v) => `${numero(v)} jogadas`,
      foto(v) {
        const c = contas[v];
        return {
          texto: textos[paradas.indexOf(v)],
          conta: [`face 1: ${vezes(c[0])}`, `face 6: ${vezes(c[5])}`],
          barras: faces.map((f) => barra(`Face ${f}`, c[f - 1] / v, 0.4, cento(c[f - 1] / v))),
          ys: [c[0] / v, c[5] / v],
        };
      },
    };
  }

  return motor({
    dezValores: {
      titulo: "Dez valores em seis faces",
      controle: "Valores já colocados",
      legenda: "Linha cheia: entradas da face 1. Linha tracejada: entradas da face 6.",
      valores: faixa(1, 10, 1),
      inicio: 1,
      mostrar: (v) => `Valor ${v - 1}`,
      foto(v) {
        const conta = [0, 0, 0, 0, 0, 0];
        for (let i = 0; i < v; i++) conta[i % 6]++;
        const face = ((v - 1) % 6) + 1;
        return {
          texto: v < 6 ? `Cai na face ${face}. Até aqui, cada face tem no máximo uma entrada.` : v === 6 ? "Cai na face 6. Uma entrada para cada face: se parasse aqui, seria honesto." : v < 10 ? `Volta para a face ${face}, que agora tem duas entradas.` : "Volta para a face 4. As faces 5 e 6 ficaram com uma entrada só: metade da chance.",
          conta: [`resto de ${v - 1} por 6 = ${(v - 1) % 6}`, `${(v - 1) % 6} + 1 = face ${face}`],
          barras: faces.map((f) => barra(`Face ${f}`, conta[f - 1], 2, `${conta[f - 1]} ${conta[f - 1] === 1 ? "entrada" : "entradas"}`)),
          ys: [conta[0], conta[5]],
        };
      },
    },
    quantosValores: {
      titulo: "Quando o resto é honesto?",
      controle: "Quantidade de valores",
      legenda: "Linha cheia: a chance da face 1. Linha tracejada: a da face 6. Onde se tocam, o dado é honesto.",
      valores: faixa(6, 36, 1),
      inicio: 10,
      mostrar: (v) => `${v} valores`,
      foto(v) {
        const sobra = v % 6;
        const um = Math.ceil(v / 6) / v;
        const seis = Math.floor(v / 6) / v;
        return {
          texto: sobra === 0 ? "Não sobra nada: todas as faces têm a mesma chance." : sobra === 1 ? "Sobra 1 valor, e ele vai para a face 1." : `Sobram ${sobra} valores, e eles vão para as faces de 1 a ${sobra}.`,
          conta: [`${v} = ${Math.floor(v / 6)} × 6 + ${sobra}`],
          barras: [barra("Face 1", um, 0.3, cento(um)), barra("Face 6", seis, 0.3, cento(seis))],
          ys: [um, seis],
        };
      },
    },
    jogarViciado: jogadas("Jogar o dado da época", viciado, [
      "A face 4 saiu mais, e a 1 saiu pouco. Com 20 jogadas, isso não prova nada.",
      "As faces 5 e 6 saíram menos. Pode ser acaso: ainda são poucas jogadas.",
      "As faces 5 e 6 continuam atrás. Já dá para desconfiar.",
      "As quatro primeiras ficam perto de 20%, e as duas últimas, de 10%.",
      "O dobro da chance, sem dúvida: cerca de 12.000 vezes contra 6.000.",
    ]),
    jogarHonesto: jogadas("Jogar o dado de fatias iguais", honesto, [
      "Este dado é honesto, e a face 3 saiu a metade da 1. Vinte jogadas não provam nada.",
      "A face 4 saiu 21 vezes, e a 1, 12. Num dado honesto, isso também acontece.",
      "As faces se aproximam, e a 4 ainda está na frente.",
      "Todas perto de 16,7%, que é uma parte em seis.",
      "As seis ficam quase iguais. Nenhuma se afasta 400 vezes das 10.000 esperadas.",
    ]),
  });
})();
