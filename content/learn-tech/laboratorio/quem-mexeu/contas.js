// A chance de algo falhar quando as mudanças vão juntas, e a de um defeito aparecer para poucos. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  // Ao menos uma vez, em tantas tentativas.
  const aoMenosUma = (chance, vezes) => 1 - (1 - chance) ** vezes;
  // Perto de 100%, arredondar diria uma certeza que não existe.
  const porcento = (p) => (p > 0.995 ? "> 99%" : p < 0.095 ? `${numero(100 * p, 1)}%` : `${numero(100 * p)}%`);
  const PARTES = [1, 2, 5, 10, 25, 50, 100];

  function poucos(titulo, em, texto) {
    return {
      titulo,
      controle: "Parte das visitas",
      legenda: `Chance de o defeito aparecer num dia de 10 mil visitas. Ele atinge ${em}.`,
      valores: PARTES,
      inicio: 1,
      mostrar: (n) => (n === 100 ? "Para todos" : `Para ${n}%`),
      foto(n) {
        const chance = em === "2 em 100" ? 0.02 : 0.0001;
        const visitas = 100 * n;
        const p = aoMenosUma(chance, visitas);
        const atingidas = visitas * chance;
        return {
          texto: texto(n),
          conta: [`${numero(visitas)} visitas; com erro, em média: ${numero(atingidas, atingidas < 1 ? 2 : 0)}`],
          barras: [barra("O defeito aparece", p, 1, porcento(p)), barra("Pessoas com erro", atingidas, 10000 * chance, numero(atingidas, atingidas < 1 ? 2 : 0))],
          ys: [100 * p],
        };
      },
    };
  }

  return motor({
    juntas: {
      titulo: "Tudo num dia só",
      controle: "Mudanças juntas",
      legenda: "Chance de alguma falhar, em %. Cada uma falha 5 vezes em 100.",
      valores: faixa(1, 20, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 mudança" : `${n} mudanças`),
      foto(n) {
        const p = aoMenosUma(0.05, n);
        return {
          texto: n === 1 ? "Se falhar, você já sabe qual foi." : `Se falhar, são ${n} suspeitas, e as boas voltam atrás junto.`,
          conta: [`1 − 0,95 multiplicado ${n === 1 ? "1 vez" : `${n} vezes`}`],
          barras: [barra("Alguma falha", p, 1, `${numero(100 * p)}%`)],
          ys: [100 * p],
        };
      },
    },
    canario: poucos("Mostrar a poucos primeiro", "2 em 100", (n) =>
      n === 1 ? "Quase sempre dá para descobrir com 100 visitas, e umas 2 pessoas atingidas." : n < 100 ? "A chance de descobrir melhora pouco, e o estrago cresce." : "O defeito é o mesmo, e atingiu umas 200 pessoas.",
    ),
    raro: poucos("Um defeito raro", "1 em 10 mil", (n) =>
      n === 1 ? "Quase nunca aparece. Um começo calmo não prova que está tudo bem." : n < 100 ? "Ainda é mais fácil não ver do que ver." : "Nem com todos, num dia inteiro, é certo que apareça.",
    ),
    quantas: {
      titulo: "Quantas visitas bastam?",
      controle: "Visitas",
      legenda: "Chance de ver um defeito que atinge 1 em 100, em %.",
      valores: faixa(50, 500, 50),
      inicio: 100,
      mostrar: (n) => `${n} visitas`,
      foto(n) {
        const p = aoMenosUma(0.01, n);
        return {
          texto: n < 300 ? "Ainda falta para os 95%." : n === 300 ? "Passou de 95%. É a regra prática: 3 dividido pela chance." : "Daqui em diante, cada visita ajuda pouco.",
          conta: [`1 − 0,99 multiplicado ${n} vezes`],
          barras: [barra("O defeito aparece", p, 1, porcento(p))],
          ys: [100 * p],
        };
      },
    },
  });
})();
