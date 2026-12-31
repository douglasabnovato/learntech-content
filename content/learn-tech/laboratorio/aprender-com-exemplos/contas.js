// Os três vizinhos do pote, quantos vizinhos ouvir e a reta que só vale onde houve exemplo. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const CADERNO = [[24, 9, "plástico"], [31, 8, "plástico"], [45, 9, "plástico"], [13, 0, "alumínio"], [15, 0, "alumínio"], [17, 1, "alumínio"], [190, 8, "vidro"], [230, 7, "vidro"], [410, 9, "vidro"]];
  const vizinhos = (peso, transp, k, regua) => [...CADERNO].sort((a, b) => Math.hypot((a[0] - peso) / regua, (a[1] - transp) / 2) - Math.hypot((b[0] - peso) / regua, (b[1] - transp) / 2)).slice(0, k).map((e) => e[2]);
  const votos = (lista) => ["plástico", "alumínio", "vidro"].map((m) => lista.filter((x) => x === m).length);
  const barras = (v, k) => [barra("Plástico", v[0], k, `${v[0]} de ${k}`), barra("Alumínio", v[1], k, `${v[1]} de ${k}`), barra("Vidro", v[2], k, `${v[2]} de ${k}`)];
  const SACOS = [10, 20, 30, 40, 50], QUILOS = [62, 101, 163, 198, 251];
  const A = SACOS.reduce((s, x, i) => s + (x - 30) * (QUILOS[i] - 155), 0) / 1000;
  const B = 155 - A * 30;
  return motor({
    escala: {
      titulo: "A régua do peso",
      controle: "Quantos gramas valem um passo na régua",
      legenda: "Votos para plástico, de 3. O pote pesa 18 g e é bem transparente.",
      valores: [0.5, 1, 2, 3, 4, 5, 10, 20, 50, 100],
      inicio: 0.5,
      mostrar: (v) => `1 passo = ${numero(v, v < 1 ? 1 : 0)} g`,
      foto(v) {
        const n = votos(vizinhos(18, 9, 3, v));
        return {
          texto: n[0] === 3 ? "Três votos para plástico. A transparência voltou a contar." : n[0] === 2 ? "Dois a um: entram os plásticos de 24 g e de 31 g, e ainda um alumínio." : "O pote transparente vira alumínio: os gramas mandam na distância.",
          conta: [`peso, até o plástico de 31 g: 13 ÷ ${numero(v, v < 1 ? 1 : 0)} ${Number.isInteger(1300 / v) ? "=" : "≈"} ${numero(13 / v, 2)}`, `transparência, até o alumínio: 8 ÷ 2 = 4`].map(inteira),
          barras: barras(n, 3),
          ys: [n[0]],
        };
      },
    },
    quantos: {
      titulo: "Quantos vizinhos ouvir?",
      controle: "Vizinhos que votam",
      legenda: "Votos para plástico. Tracejada: metade dos votos.",
      valores: faixa(1, 9, 1),
      inicio: 3,
      mostrar: (v) => (v === 1 ? "1 vizinho" : `${v} vizinhos`),
      foto(v) {
        const n = votos(vizinhos(18, 9, v, 100));
        return {
          texto: v === 9 ? "Votam todos, três de cada. A resposta não depende mais do pote." : v <= 3 ? "Só os parecidos votam: todos de plástico." : n[0] > v / 2 ? "Entram itens distantes. O plástico ainda tem mais da metade." : "O plástico já não tem mais da metade: os de longe pesam tanto quanto os de perto.",
          conta: [`plástico: ${n[0]} de ${v} ${v === 1 ? "voto" : "votos"}`],
          barras: barras(n, v),
          ys: [n[0], v / 2],
        };
      },
    },
    reta: {
      titulo: "Até onde vale a reta",
      controle: "Sacos no caminhão",
      legenda: "Quilos que a reta prevê. Só houve viagens de 10 a 50 sacos.",
      valores: faixa(0, 100, 5),
      inicio: 35,
      mostrar: (v) => `${v} sacos`,
      foto(v) {
        const q = A * v + B;
        const i = SACOS.indexOf(v);
        return {
          texto: v === 0 ? "Zero saco pesando 12,5 kg? Fora dos exemplos, a reta inventa." : v < 10 || v > 50 ? "Nenhuma viagem foi assim. A conta sai, mas é chute." : i >= 0 ? `Nesta viagem vieram ${QUILOS[i]} kg. Erro de ${numero(QUILOS[i] - q, 1)}.` : "Dentro da faixa das cinco viagens: dá para usar.",
          conta: [`4,75 × ${v} + 12,5 = ${numero(q, 2)} kg`].map(inteira),
          barras: [barra("Previsão", q, 500, `${numero(q, 1)} kg`)],
          ys: [q],
        };
      },
    },
  });
})();
