// Trocar de linguagem: o que se ganha, o que se paga e quando empata. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const horas = (n) => `${numero(n, Number.isInteger(n) ? 0 : 1)} h`;
  const vezes = (n) => (n === 1 ? "1 vez" : `${n} vezes`);
  // Exemplo inventado: o relatório leva 4 minutos e passaria a levar 1. Reescrever custa 40 horas.
  const [antes, depois, reescrever] = [4, 1, 40];
  const nascidas = [
    ["Fortran", 1957],
    ["COBOL", 1959],
    ["C", 1972],
    ["Python", 1991],
    ["Rust", 2015],
  ];
  const anos = [1958, 1965, 1980, 1995, 2020];

  return motor({
    trocar: {
      titulo: "Vale trocar para ganhar tempo?",
      controle: "Vezes que roda por mês",
      legenda:
        "Horas em um ano. Linha cheia: o que se ganha. Linha tracejada: as 40 horas de reescrever.",
      valores: [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
      inicio: 1,
      mostrar: (v) => `${vezes(v)} por mês`,
      foto(v) {
        const ganho = ((antes - depois) * v * 12) / 60;
        return {
          texto:
            v === 1
              ? "Ninguém espera por ele. Deixe como está."
              : ganho < reescrever
                ? "Em um ano, ainda não paga a troca."
                : "Em um ano, a troca se paga, se alguém espera por isso.",
          conta: [
            `3 min × ${v} × 12 = ${numero(3 * v * 12)} min`,
            `${numero(3 * v * 12)} ÷ 60 = ${numero(ganho, Number.isInteger(ganho) ? 0 : 1)}`,
          ],
          barras: [
            barra("Ganho", ganho, 60, horas(ganho)),
            barra("Reescrever", reescrever, 60, horas(reescrever)),
          ],
          ys: [ganho, reescrever],
        };
      },
    },
    leitura: {
      titulo: "Escrever menos ou ler melhor?",
      controle: "Vezes que alguém vai ler",
      legenda:
        "Minutos no total. Linha cheia: 10 linhas difíceis. Linha tracejada: 40 linhas claras.",
      valores: faixa(0, 12, 1),
      inicio: 1,
      mostrar: (n) => (n === 0 ? "Ninguém lê" : `Lido ${vezes(n)}`),
      foto(n) {
        const [curto, claro] = [20 + 30 * n, 80 + 20 * n];
        return {
          texto:
            curto < claro
              ? "O curto ainda ganha: foi rápido de escrever."
              : curto === claro
                ? "Empate. A próxima leitura decide."
                : "O claro ganha. O tempo foi embora na leitura.",
          conta: [
            `curto: 20 + 30 × ${n} = ${curto}`,
            `claro: 80 + 20 × ${n} = ${claro}`,
          ],
          barras: [
            barra("Curto", curto, 400, `${curto} min`),
            barra("Claro", claro, 400, `${claro} min`),
          ],
          ys: [curto, claro],
        };
      },
    },
    tipos: {
      titulo: "O que os tipos cobram e aliviam",
      controle: "Erros de tipo por mês",
      legenda:
        "Horas por mês. Linha cheia: sem tipos. Linha tracejada: com tipos.",
      valores: faixa(0, 10, 1),
      inicio: 1,
      mostrar: (n) =>
        n === 0 ? "Nenhum erro" : n === 1 ? "1 erro" : `${n} erros`,
      foto(n) {
        const [sem, com] = [3 * n, 8 + n];
        return {
          texto:
            sem < com
              ? "Escrever os tipos custa mais do que eles poupam."
              : sem === com
                ? "Empate."
                : "O aviso antes de rodar já se paga.",
          conta: [
            `sem tipos: 3 × ${n} = ${sem}`,
            `com tipos: 8 + 1 × ${n} = ${com}`,
          ],
          barras: [
            barra("Sem tipos", sem, 30, horas(sem)),
            barra("Com tipos", com, 30, horas(com)),
          ],
          ys: [sem, com],
        };
      },
    },
    nasceram: {
      titulo: "Quem já existia?",
      controle: "Ano",
      legenda:
        "1 é que a linguagem já existia. O Rust conta da versão 1.0, em 2015.",
      valores: anos,
      inicio: 1958,
      mostrar: (a) => `Em ${a}`,
      foto(a) {
        const ja = nascidas.filter(([, ano]) => ano <= a);
        const [nome, ano] = ja.at(-1);
        return {
          texto:
            a === 2020
              ? "As cinco convivem. A nova não apagou as antigas."
              : `A mais nova da lista é ${nome}, de ${ano}.`,
          conta: [`Fortran: ${a} − 1957 = ${a - 1957}`],
          barras: nascidas.map(([n, quando]) =>
            barra(n, quando <= a ? 1 : 0, 1, quando <= a ? "sim" : "não"),
          ),
          grade: {
            regras: nascidas.map(([rotulo, quando]) => ({
              rotulo,
              casas: anos.map((x) => Number(quando <= x)),
            })),
            separa: anos.map(() => false),
          },
        };
      },
    },
  });
})();
