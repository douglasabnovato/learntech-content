// Dez mil pessoas fazem um teste inventado, que pega 90% dos doentes. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  const PESSOAS = 10000;
  // Quantos positivos vêm de doentes e de saudáveis. As duas porcentagens entram inteiras, para a conta sair exata.
  const contar = (doentesEm100, falsosEm1000) => {
    const doentes = (PESSOAS * doentesEm100) / 100;
    const certos = (doentes * 9) / 10;
    const falsos = ((PESSOAS - doentes) * falsosEm1000) / 1000;
    return { certos, falsos, vale: certos + falsos ? certos / (certos + falsos) : 0 };
  };
  const deNovo = (antes) => (antes * 0.9) / (antes * 0.9 + (1 - antes) * 0.05);
  const lista = (d, f) => {
    const { certos, falsos, vale } = contar(d, f);
    const n = (x) => numero(x, x % 1 ? 1 : 0);
    return {
      conta: [`doentes com positivo: ${numero(certos)}`, `saudáveis com positivo: ${n(falsos)}`, `${numero(certos)} em ${n(certos + falsos)} = ${parte(vale)}`],
      barras: [barra("Doentes", vale, 1, parte(vale)), barra("Saudáveis", 1 - vale, 1, parte(1 - vale))],
    };
  };

  return motor({
    antes: {
      titulo: "Quantos já estão doentes?",
      controle: "Doentes em cada 100",
      legenda: "Linha cheia: chance depois do positivo. Linha tracejada: chance antes do teste.",
      valores: faixa(1, 50, 1),
      inicio: 1,
      mostrar: (d) => `${d} em 100`,
      foto(d) {
        const { vale } = contar(d, 50);
        return {
          texto: vale < 0.5 ? "A maior parte dos positivos é de gente saudável." : "Com mais doentes na fila, o mesmo positivo passa a valer mais.",
          ...lista(d, 50),
          ys: [100 * vale, d],
        };
      },
    },
    falso: {
      titulo: "E com menos alarme falso?",
      controle: "Alarme falso",
      legenda: "Chance de estar doente depois do positivo, com 1 doente em cada 100.",
      valores: faixa(0, 100, 5),
      inicio: 50,
      mostrar: (f) => `${numero(f / 10, 1)}% de alarme falso`,
      foto: (f) => ({
        texto: f === 0 ? "Sem alarme falso, todo positivo é de alguém doente." : f <= 10 ? "Agora o positivo pesa. O acerto nos doentes não mudou." : "Pouco de muita gente ainda é muita gente.",
        ...lista(1, f),
        ys: [100 * contar(1, f).vale],
      }),
    },
    seguidos: {
      titulo: "Positivo de novo",
      controle: "Positivos seguidos",
      legenda: "Linha cheia: testes independentes. Linha tracejada: testes que erram juntos.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (n) => (n === 1 ? "1 positivo" : `${n} positivos`),
      foto(n) {
        const passos = [0.01];
        for (let i = 0; i < n; i++) passos.push(deNovo(passos[i]));
        const junto = passos[Math.min(n, 1)];
        const texto = ["Antes de qualquer teste, 1 em 100.", "O primeiro positivo já muda muito, e ainda é pouco.", "O segundo parte de 15,4%, e não de 1%."][n] ?? "Só vale se um erro não puxa o outro.";
        return {
          texto,
          conta: n === 0 ? [`antes do teste: ${parte(passos[0])}`, "nenhum positivo ainda"] : [`antes deste: ${parte(passos[n - 1])}`, `depois deste: ${parte(passos[n])}`],
          barras: [barra("Independentes", passos[n], 1, parte(passos[n])), barra("Erram juntos", junto, 1, parte(junto))],
          ys: [100 * passos[n], 100 * junto],
        };
      },
    },
  });
})();
