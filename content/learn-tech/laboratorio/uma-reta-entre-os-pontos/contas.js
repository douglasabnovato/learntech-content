// Dez semanas de folhetos e vendas: a reta, o erro dela e o que a estraga. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const FOLHETOS = [50, 100, 150, 200, 250, 300, 350, 400, 450, 500];
  const VENDAS = [620, 640, 710, 700, 790, 850, 830, 930, 940, 1050];
  const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
  function reta(x, y) {
    const [mx, my] = [media(x), media(y)];
    const inclina = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0) / x.reduce((s, v) => s + (v - mx) ** 2, 0);
    return { inclina, comeco: my - inclina * mx };
  }
  // Toda reta desta cena passa pelo ponto das duas médias: 275 folhetos e 806 reais.
  const erro = (inclina) => FOLHETOS.reduce((s, x, i) => s + (VENDAS[i] - (806 + inclina * (x - 275))) ** 2, 0);
  const melhor = reta(FOLHETOS, VENDAS);
  const reais = (n) => `R$\u00a0${numero(n)}`;
  return motor({
    inclinacao: {
      titulo: "A reta que erra menos",
      controle: "Reais a mais por folheto",
      legenda: "A soma dos quadrados dos erros: desce, para e volta a subir.",
      valores: faixa(0.5, 1.3, 0.01),
      inicio: 0.5,
      mostrar: (v) => `Cada folheto, ${numero(v, 2)} real`,
      foto(v) {
        const aqui = Math.abs(v - melhor.inclina) < 0.005;
        // Na posição mais próxima, vale a inclinação sem arredondar: é a reta do capítulo.
        const inclina = aqui ? melhor.inclina : v;
        const e = erro(inclina);
        return {
          texto: aqui ? "É a reta que erra menos. Para qualquer lado, a soma dos erros² cresce." : `A reta está ${v < melhor.inclina ? "deitada" : "inclinada"} demais. Procure o ponto mais baixo da curva.`,
          conta: [`vendas = ${numero(806 - inclina * 275)} + ${numero(v, 2)} × folhetos`, `soma dos erros² = ${numero(e)}`],
          barras: [barra("Esta reta", e, 45000, numero(e)), barra("A melhor", erro(melhor.inclina), 45000, numero(erro(melhor.inclina)))],
          ys: [e],
        };
      },
    },
    estranha: {
      titulo: "Um ponto manda na reta",
      controle: "Vendas da última semana, em reais",
      legenda: "Reais a mais por folheto, conforme a última semana.",
      valores: faixa(200, 1900, 50),
      inicio: 1050,
      mostrar: (v) => `Última semana: ${reais(v)}`,
      foto(v) {
        const y = [...VENDAS.slice(0, 9), v];
        const r = reta(FOLHETOS, y);
        const semEla = reta(FOLHETOS.slice(0, 9), y.slice(0, 9));
        const perto = Math.abs(r.inclina - semEla.inclina) < 0.1;
        return {
          texto: perto
            ? "Aqui, a última semana segue as outras, e quase não muda a reta."
            : `Uma semana só leva a reta a ${numero(r.inclina, 2)} por folheto. Sem ela, seriam ${numero(semEla.inclina, 2)}.`,
          conta: [`com as 10 semanas: ${numero(r.inclina, 2)}`, `sem a última: ${numero(semEla.inclina, 2)}`],
          barras: [barra("Com a última", r.inclina, 2.2, numero(r.inclina, 2)), barra("Sem a última", semEla.inclina, 2.2, numero(semEla.inclina, 2))],
          ys: [r.inclina, semEla.inclina],
        };
      },
    },
    longe: {
      titulo: "Longe do que se mediu",
      controle: "Folhetos numa semana",
      legenda: "O que a reta responde. Só houve medida de 50 a 500 folhetos.",
      valores: faixa(0, 10000, 250),
      inicio: 250,
      mostrar: (v) => `${numero(v)} folhetos`,
      foto(v) {
        const p = melhor.comeco + melhor.inclina * v;
        const texto =
          v > 8000
            ? "Há mais folhetos que moradores: são 8 mil no bairro. A reta não sabe disso."
            : v > 500
              ? `A reta responde, mas ninguém mediu nada aqui. O máximo medido foi 500.`
              : v < 50
                ? "Fica logo abaixo do que se mediu, que começa em 50."
                : "Dentro do que se mediu, de 50 a 500. A previsão vale.";
        return {
          texto,
          conta: [`${numero(melhor.comeco, 1)} + ${numero(melhor.inclina, 4)} × ${numero(v)}`, `cerca de ${numero(p)} reais`],
          barras: [barra("Previsto", p, 10000, reais(p)), barra("Maior venda vista", 1050, 10000, reais(1050))],
          ys: [p],
        };
      },
    },
  });
})();
