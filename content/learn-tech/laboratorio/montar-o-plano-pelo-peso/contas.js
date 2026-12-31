// Dez horas por semana, divididas pelo que falta em cada matéria. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const h = (n) => `${numero(n, Number.isInteger(n) ? 0 : 1)} h`;
  const sinal = (n) => (Number.isInteger(Math.round(n * 1e6) / 1e5) ? "=" : "≈");
  const tres = (redes, sist, port) => { const soma = redes + sist + port; return [redes, sist, port].map((f) => (10 * f) / soma); };
  const conta = (nomes, faltas, horas) => { const soma = faltas.reduce((a, b) => a + b, 0); return [`falta ao todo: ${faltas.join(" + ")} = ${soma}`, ...nomes.map((n, i) => `${n}: 10 × ${faltas[i]} ÷ ${soma} ${sinal(horas[i])} ${h(horas[i])}`)]; };
  const NOMES = ["Redes", "Sistemas", "Português"];
  return motor({
    treino: {
      titulo: "Melhorei numa matéria",
      controle: "Quanto você acerta em Sistemas",
      legenda: "Sistemas vale 16 pontos. Em Redes faltam 12, e em Português, 6. Linha cheia: horas de Sistemas. Tracejada: de Redes.",
      valores: [25, 50, 75, 100], inicio: 25,
      mostrar: (p) => `${p}%`,
      foto(p) { const f = 16 * (1 - p / 100), horas = tres(12, f, 6); return { texto: p === 25 ? "Em Sistemas faltam 12 pontos, como em Redes. As duas pedem o mesmo tempo." : p === 100 ? "A conta dá zero hora a Sistemas. Guarde um pouco assim mesmo: o que não volta costuma se esquecer." : `Em Sistemas agora faltam ${f} pontos. A hora que sobra vai para Redes e Português.`, conta: conta(NOMES, [12, f, 6], horas), barras: NOMES.map((n, i) => barra(n, horas[i], 7, h(horas[i]))), ys: [horas[1], horas[0]] }; },
    },
    peso: {
      titulo: "E se o peso mudar?",
      controle: "Peso de Português",
      legenda: "Português tem 12 questões, e você acerta metade. Em Redes e em Sistemas faltam 12 pontos. Linha cheia: Português. Tracejada: Redes.",
      valores: [1, 2, 3, 4], inicio: 1,
      mostrar: (p) => `peso ${p}`,
      foto(p) { const f = 6 * p, horas = tres(12, 12, f); return { texto: p === 1 ? "Com peso 1, Português é o que menos pede: faltam só 6 pontos." : p === 2 ? "Com peso 2, faltam 12 pontos em cada uma. As horas se dividem por igual." : "Português passa à frente. Você não piorou em nada: a matéria é que vale mais.", conta: conta(NOMES, [12, 12, f], horas), barras: NOMES.map((n, i) => barra(n, horas[i], 7, h(horas[i]))), ys: [horas[2], horas[0]] }; },
    },
    favorita: {
      titulo: "Só na favorita",
      controle: "Horas na matéria favorita, de 10",
      legenda: "Na favorita faltam 3 pontos, e na evitada, 12. Suponha 1 ponto por hora, até acabar o que falta. Linha cheia: ganho total.",
      valores: faixa(0, 10, 1), inicio: 10,
      mostrar: (n) => h(n),
      foto(n) { const a = Math.min(n, 3), b = Math.min(10 - n, 12); return { texto: n <= 3 ? "Toda hora rende. O ganho total é o maior possível: 10 pontos." : `Depois da terceira hora, a favorita não rende mais: ${n - 3 === 1 ? "1 hora" : `${n - 3} horas`} sem ganho.`, conta: [`favorita: ${n} h, ganha ${a}`, `evitada: ${10 - n} h, ganha ${b}`, `total: ${a} + ${b} = ${a + b}`], barras: [barra("Favorita", a, 10, `+${a}`), barra("Evitada", b, 10, `+${b}`), barra("Ganho total", a + b, 10, `+${a + b}`)], ys: [a + b] }; },
    },
  });
})();
