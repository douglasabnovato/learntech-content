// Códigos, equipes, pastéis e pombos: quantos há, sem listar. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const vezes = (de, quantos) => Array.from({ length: quantos }, (_, i) => de - i);
  const produto = (l) => l.reduce((a, b) => a * b, 1);
  return motor({
    codigos: {
      titulo: "Quatro lugares no código",
      controle: "Quantos dos quatro lugares são letras",
      legenda: "Códigos possíveis. Tracejada: as 50 mil fichas da festa.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (v) => `${v} ${v === 1 ? "letra" : "letras"}`,
      foto(v) {
        const partes = [...Array(v).fill(26), ...Array(4 - v).fill(10)], n = produto(partes);
        return {
          texto: n < 50000 ? "Não chega às 50 mil fichas." : v === 2 ? "Duas letras e dois números: dá, com alguma folga." : "Dá com sobra. Trocar um número por uma letra multiplica por 2,6.",
          conta: [`${partes.join(" × ")} = ${numero(n)}`].map(inteira),
          barras: [barra("Códigos", n, 456976, numero(n)), barra("Fichas", 50000, 456976, "50.000")],
          ys: [n, 50000],
        };
      },
    },
    equipe: {
      titulo: "Cargos ou equipe?",
      controle: "Quantas pessoas escolher, entre dez",
      legenda: "Equipes diferentes, quando a ordem não importa.",
      valores: faixa(1, 10, 1),
      inicio: 3,
      mostrar: (v) => `Escolher ${v}`,
      foto(v) {
        const cargos = produto(vezes(10, v)), ordens = produto(vezes(v, v)), n = cargos / ordens;
        return {
          texto: v === 1 ? "Com uma pessoa, cargo e equipe dão o mesmo: 10." : v === 10 ? "Todos vão: há uma equipe só." : v === 5 ? "É o maior número de equipes. Daqui em diante, ele cai." : v < 5 ? `Cada equipe aparece ${numero(ordens)} vezes entre os cargos.` : `Escolher quem vai ou escolher ${10 - v === 1 ? "quem fica" : `os ${10 - v} que ficam`} dá o mesmo número.`,
          conta: [`com cargos: ${numero(cargos)}`, `${numero(cargos)} ÷ ${numero(ordens)} = ${numero(n)}`].map(inteira),
          barras: [barra("Equipes", n, 252, numero(n))],
          ys: [n],
        };
      },
    },
    pasteis: {
      titulo: "Bolinhas e barras",
      controle: "Pastéis no pacote, de três sabores",
      legenda: "Misturas possíveis de carne, queijo e palmito.",
      valores: faixa(1, 12, 1),
      inicio: 8,
      mostrar: (v) => `${v} ${v === 1 ? "pastel" : "pastéis"}`,
      foto(v) {
        let n = 0;
        for (let carne = 0; carne <= v; carne++) for (let queijo = 0; carne + queijo <= v; queijo++) n++;
        return {
          texto: v === 1 ? "Um pastel, três sabores: três pacotes." : `${v} bolinhas e 2 barras fazem ${v + 2} lugares. Escolha os 2 das barras.`,
          conta: [`${v + 2} × ${v + 1} ÷ 2 = ${n}`].map(inteira),
          barras: [barra("Misturas", n, 91, String(n))],
          ys: [n],
        };
      },
    },
    pombos: {
      titulo: "Mais gente que meses",
      controle: "Pessoas na festa",
      legenda: "Quantos aniversários o mês mais cheio tem, com certeza, no mínimo.",
      valores: [1, 6, 11, 12, 13, 14, 18, 23, 24, 25, 30, 36, 37],
      inicio: 12,
      mostrar: (v) => (v === 1 ? "1 pessoa" : `${v} pessoas`),
      foto(v) {
        const n = Math.ceil(v / 12);
        return {
          texto: v === 1 ? "Uma pessoa só: não há com quem repetir." : n === 1 ? "Pode repetir, mas não é certo: ainda cabe um em cada mês." : `Certo, sem perguntar a ninguém: algum mês tem ${n} ou mais.`,
          conta: [`${v} ÷ 12 ${Number.isInteger((v * 100) / 12) ? "=" : "≈"} ${numero(v / 12, 2)}`, `arredonde para cima: ${n}`].map((l, i) => (i ? l : inteira(l))),
          barras: [barra("No mês mais cheio", n, 4, `${n} ou mais`)],
          ys: [n],
        };
      },
    },
  });
})();
