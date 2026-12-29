// A chance de cada prazo, somando tarefas com três números. Sem sorteio: as curvas são somadas fatia por fatia.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  // Curva triangular: sobe do bom ao provável e desce até o ruim.
  const ate = ([bom, provavel, ruim], dias) => {
    if (dias <= bom) return 0;
    if (dias >= ruim) return 1;
    return dias < provavel ? (dias - bom) ** 2 / ((ruim - bom) * (provavel - bom)) : 1 - (ruim - dias) ** 2 / ((ruim - bom) * (ruim - provavel));
  };

  const FATIA = 0.05;
  const TOTAL = 40 / FATIA;
  const fatias = (tarefa) => Array.from({ length: TOTAL }, (_, i) => ate(tarefa, (i + 1) * FATIA) - ate(tarefa, i * FATIA));
  function somar(a, b) {
    const s = new Array(TOTAL).fill(0);
    a.forEach((p, i) => p && b.forEach((q, j) => q && (s[i + j] += p * q)));
    return s;
  }
  // As duas tarefas correm juntas: o conjunto acaba quando a última acaba.
  const aUltima = (a, b) =>
    Array.from({ length: TOTAL }, (_, i) => ate(a, (i + 1) * FATIA) * ate(b, (i + 1) * FATIA) - ate(a, i * FATIA) * ate(b, i * FATIA));

  // Cada soma de duas fatias anda meia fatia para a frente: com quatro partes, são duas fatias.
  function chances(ruimDoEmprestimo) {
    const p = [fatias([2, 3, 7]), aUltima([3, 5, ruimDoEmprestimo], [2, 4, 9]), fatias([2, 4, 9]), fatias([1, 1.5, 3])].reduce(somar);
    // Só a soma dos piores casos dá certeza. Antes dela, sempre falta um fio.
    return (dias) => (dias >= 7 + ruimDoEmprestimo + 9 + 3 ? 1 : Math.min(p.reduce((s, q, i) => ((i + 2) * FATIA <= dias ? s + q : s), 0), 1 - 1e-9));
  }
  const chance = chances(12);
  const comOitenta = (c) => faixa(8, 40, 0.1).find((d) => c(d) >= 0.8);

  const dias = (n) => `${numero(n, Number.isInteger(n) ? 0 : 1)} dias`;
  // Perto de 100%, arredondar diria uma certeza que não existe.
  const porcento = (p) => {
    if (p === 0) return "0%";
    if (p < 0.001) return "quase 0%";
    if (p > 0.995 && p < 1) return `${numero(Math.floor(p * 1000) / 10, 1)}%`;
    return `${numero(100 * p, p < 0.0095 ? 1 : 0)}%`;
  };

  return motor({
    prometer: {
      titulo: "Que prazo prometer?",
      controle: "Prazo prometido",
      legenda: "Chance de cumprir cada prazo, em %.",
      valores: faixa(8, 31, 0.5),
      inicio: 13.5,
      mostrar: dias,
      foto(n) {
        const p = chance(n);
        return {
          texto:
            n === 8
              ? "É a soma dos melhores casos. Na prática, não acontece."
              : n === 13.5
                ? "É a soma dos mais prováveis: a promessa do capítulo."
                : n === 31
                  ? "É a soma dos piores casos. Com estas faixas, não atrasa."
                  : p < 0.5
                    ? "É mais fácil atrasar do que cumprir."
                    : p < 0.8
                      ? "É mais fácil cumprir do que atrasar."
                      : "No máximo 1 em 5 atrasa. Vale a pena esperar tanto?",
          conta: [`de cada 1.000 projetos assim, acabam até aqui: ${p === 1 ? "1.000" : Math.floor(1000 * p)}`],
          barras: [barra("Chance de cumprir", p, 1, porcento(p))],
          ys: [100 * p],
        };
      },
    },
    juntas: {
      titulo: "Todas até o quinto dia",
      controle: "Tarefas ao mesmo tempo",
      legenda: "Chance de todas acabarem em até 5 dias, em %. Cada uma leva de 2 a 9 dias.",
      valores: faixa(1, 10, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 tarefa" : `${n} tarefas`),
      foto(n) {
        const p = ate([2, 4, 9], 5) ** n;
        return {
          texto: n === 1 ? "Sozinha, tem um pouco mais de metade da chance." : "O conjunto espera a mais atrasada.",
          conta: [`19/35 multiplicado ${n === 1 ? "1 vez" : `${n} vezes`}`],
          barras: [barra("Todas até o dia 5", p, 1, porcento(p))],
          ys: [100 * p],
        };
      },
    },
    azar: {
      titulo: "Um pior caso maior",
      controle: "Pior caso do empréstimo",
      legenda: "Dias. Linha cheia: prazo com 80% de chance. Tracejada: soma dos prováveis.",
      valores: faixa(6, 20, 1),
      inicio: 12,
      mostrar: dias,
      foto(n) {
        const prazo = comOitenta(chances(n));
        return {
          texto:
            n === 12
              ? "É a tabela do capítulo. O melhor e o provável não vão mudar."
              : n < 12
                ? "Tirar um risco do caminho encurta o prazo seguro."
                : "O mais provável nem se mexeu, e o prazo seguro cresceu.",
          conta: ["empréstimo: bom 3, provável 5", `ruim ${n}`],
          barras: [barra("Prazo com 80%", prazo, 26, numero(prazo, 1)), barra("Soma dos prováveis", 13.5, 26, "13,5")],
          ys: [prazo, 13.5],
        };
      },
    },
  });
})();
