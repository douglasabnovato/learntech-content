// A média das médias, os pares que viajam e o teto de Amdahl. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const ganho = (parte, maquinas) => 1 / (1 - parte + parte / maquinas);
  const vezes = (n) => `${numero(n, 1)} ${n < 2 ? "vez" : "vezes"}`;
  return motor({
    media: {
      titulo: "A média das médias",
      controle: "Casas na caixa da Iolanda",
      legenda: "Cheia: a média certa. Tracejada: a média das três médias.",
      valores: faixa(1, 20, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "casa" : "casas"}`,
      foto(v) {
        const [soma, n] = [80 + 60 + 60 * v, 8 + 3 + v];
        const certa = soma / n;
        return {
          texto: `A média das médias diz sempre 30. ${certa < 30 ? "A certa é menor: a caixa cheia de papéis pesa mais." : "A certa já passou dela: agora a caixa da Iolanda pesa mais."}`,
          conta: ["(10 + 20 + 60) ÷ 3 = 30", `${numero(soma)} ÷ ${n} ≈ ${numero(certa, 1)}`].map(inteira),
          barras: [barra("Média certa", certa, 60, numero(certa, 1)), barra("Média das médias", 30, 60, "30")],
          ys: [certa, 30],
        };
      },
    },
    adiantar: {
      titulo: "Adiantar antes de viajar",
      controle: "Máquinas, com 10 mil leituras cada",
      legenda: "Pares na rede. Cheia: sem adiantar. Tracejada: adiantando, quase no chão.",
      valores: faixa(1, 20, 1),
      inicio: 3,
      mostrar: (v) => `${v} ${v === 1 ? "máquina" : "máquinas"}`,
      foto(v) {
        const [sem, com] = [10000 * v, 5 * v];
        return {
          texto: `Adiantando, cada máquina manda só um par por bairro. O resultado é igual, e viajam ${com} pares.`,
          conta: [`sem adiantar: ${v} × 10.000 = ${numero(sem)}`, `adiantando: ${v} × 5 bairros = ${com}`].map(inteira),
          barras: [barra("Sem adiantar", sem, 200000, numero(sem)), barra("Adiantando", com, 200000, numero(com))],
          ys: [sem, com],
        };
      },
    },
    teto: {
      titulo: "O teto do ganho",
      controle: "Máquinas trabalhando juntas",
      legenda: "Vezes mais rápido. Cheia: 95% se divide. Tracejada: metade se divide.",
      valores: [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000],
      inicio: 10,
      mostrar: (v) => `${numero(v)} ${v === 1 ? "máquina" : "máquinas"}`,
      foto(v) {
        const [a, b] = [ganho(0.95, v), ganho(0.5, v)];
        return {
          texto: v === 1 ? "Uma máquina sozinha é o ponto de partida." : v < 100 ? `${numero(v)} máquinas não rendem ${numero(v)} vezes: sempre sobra a parte que ninguém divide.` : "Daqui para a frente, quase nada muda. Os tetos são 20 vezes e 2 vezes.",
          conta: [`95%: 1 ÷ (0,05 + 0,95 ÷ ${numero(v)}) ≈ ${numero(a, 1)}`, `50%: 1 ÷ (0,5 + 0,5 ÷ ${numero(v)}) ≈ ${numero(b, 1)}`].map(inteira),
          barras: [barra("95% se divide", a, 20, vezes(a)), barra("Metade se divide", b, 20, vezes(b))],
          ys: [a, b],
        };
      },
    },
  });
})();
