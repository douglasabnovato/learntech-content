// Da região inteira até quem paga: uma porcentagem em cima da outra. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const regiao = 50000;
  const degraus = [
    ["Ficam sabendo", 20],
    ["Baixam", 15],
    ["Ainda usam", 25],
    ["Compram", 8],
  ];
  const chegam = (d) => degraus.slice(0, d).reduce((n, [, p]) => (n * p) / 100, regiao);
  const compradores = chegam(4);
  const itensDegraus = degraus.map(([rotulo, n]) => ({ rotulo, n }));

  const dobrados = ["Nenhum degrau", "Um degrau", "Dois degraus", "Três degraus", "Os quatro"];
  const itensDobrados = dobrados.map((rotulo, k) => ({ rotulo, n: compradores * 2 ** k }));

  // De cada mil que ficam sabendo, compram três.
  const precisa = (querem) => Math.ceil((querem * 1000) / 3);

  const escolas = 150;
  const visitas = (semana) => Math.min(5 * semana, escolas);

  return motor({
    descer: {
      titulo: "Descer a escada",
      controle: "Degrau",
      legenda: "De cada 100 pessoas que chegam ao degrau, quantas passam. Linha tracejada: 10 em cada 100.",
      valores: faixa(0, 3, 1),
      inicio: 0,
      mostrar: (d) => degraus[d][0],
      foto(d) {
        const [antes, depois] = [chegam(d), chegam(d + 1)];
        const p = degraus[d][1];
        return {
          texto: d === 3 ? "De 50 mil, sobraram 30. O plano contava com 7.800 pacotes por mês." : `Ficam pelo caminho ${numero(antes - depois)} pessoas neste degrau.`,
          conta: [`${numero(antes)} × ${p} ÷ 100 = ${numero(depois)}`].map(inteira),
          barras: [barra("Chegam", antes, antes, numero(antes)), barra("Passam", depois, antes, numero(depois))],
          lista: { itens: itensDegraus, maximo: 100, corte: 10 },
        };
      },
    },
    dobrar: {
      titulo: "Dobrar um degrau, ou todos",
      controle: "Quantos degraus dobram",
      legenda: "Compradores por mês, em cada caso. Linha tracejada: 100 compradores.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (k) => dobrados[k],
      foto(k) {
        const n = compradores * 2 ** k;
        const textos = [
          "É a escada do capítulo, sem mudar nada.",
          "Qualquer um deles leva a 60. Escolha o que custa menos para melhorar.",
          "Dobrar sobre o dobro: 120. Os degraus se multiplicam, e não se somam.",
          "Três melhorias juntas passam de 200 compradores.",
          "Com tudo dobrado, são 480. Ainda é longe dos 7.800 pacotes do plano.",
        ];
        return {
          texto: textos[k],
          conta: [k ? `30${" × 2".repeat(k)} = ${n}` : "sem dobrar: 30"].map(inteira),
          barras: [barra("Compradores", n, 480, numero(n))],
          lista: { itens: itensDobrados, maximo: 600, corte: 100 },
        };
      },
    },
    preciso: {
      titulo: "De trás para a frente",
      controle: "Compradores por mês que você quer",
      legenda: "Linha cheia: quantas pessoas precisam ficar sabendo. Linha tracejada: a região inteira.",
      valores: faixa(10, 200, 10),
      inicio: 100,
      mostrar: (q) => `${q} compradores`,
      foto(q) {
        const n = precisa(q);
        const texto =
          n > regiao
            ? "Passou da região inteira. Com estas taxas, não há gente que chegue."
            : n === regiao
              ? "A região inteira precisa ficar sabendo, só para chegar a 150."
              : n > regiao / 2
                ? "Mais da metade da região precisa ficar sabendo."
                : "Cabe na região, e ainda pede muita divulgação.";
        return {
          texto,
          conta: [`${q} ÷ 0,08 ÷ 0,25 ÷ 0,15 ${q % 30 ? "≈" : "="} ${numero(n)}`].map(inteira),
          barras: [barra("Ficam sabendo", n, precisa(200), numero(n)), barra("Na região", regiao, precisa(200), numero(regiao))],
          ys: [n, regiao],
        };
      },
    },
    escolas: {
      titulo: "O mercado que cabe numa folha",
      controle: "Semanas de visita",
      legenda: "Linha cheia: escolas visitadas. Linha tracejada: contratos fechados, um a cada dez visitas.",
      valores: faixa(0, 36, 2),
      inicio: 4,
      mostrar: (s) => (s ? `${s} semanas` : "O começo"),
      foto(s) {
        const v = visitas(s);
        const texto = !s ? "A lista tem 150 escolas, com nome e telefone." : v < escolas ? `Faltam ${escolas - v} escolas da lista.` : "A lista acabou. O mercado tem fim, e dá para saber quando.";
        return {
          texto,
          conta: [v < escolas ? `${s} × 5 = ${v} visitas` : "150 visitas, e a lista acaba", `${v} ÷ 10 = ${v / 10} contrato${v === 10 ? "" : "s"}`].map(inteira),
          barras: [barra("Visitas", v, escolas, numero(v)), barra("Contratos", v / 10, escolas, numero(v / 10))],
          ys: [v, v / 10],
        };
      },
    },
  });
})();
