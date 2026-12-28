// Números de oito bits em complemento de 2: a volta, a soma e o oposto. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const bits = (n, casas = 8) => (((n % 2 ** casas) + 2 ** casas) % 2 ** casas).toString(2).padStart(casas, "0");
  const comSinal = (texto) => parseInt(texto, 2) - (texto[0] === "1" ? 2 ** texto.length : 0);
  const guardado = (n) => comSinal(bits(n));
  const inverter = (texto) => [...texto].map((b) => (b === "0" ? "1" : "0")).join("");

  const doze = bits(12);
  const passos = [
    { bits: doze, rotulo: "Escreva o 12", texto: "Começa com 0: é positivo. Não esqueça os zeros da frente." },
    { bits: inverter(doze), rotulo: "Inverta todos", texto: "Cada 0 virou 1, e cada 1 virou 0. Ainda falta um passo." },
    { bits: bits(-12), rotulo: "Some 1", texto: "Este é o −12. O caminho serve também para voltar." },
    { bits: bits(5 - 12), rotulo: "Some com o 5", texto: "O circuito somou 5 com −12, e deu −7. Ninguém precisou subtrair." },
  ];

  return motor({
    volta: {
      titulo: "Somar 1 até dar a volta",
      controle: "Quantas vezes somei 1",
      legenda: "Linha cheia: lido com sinal. Linha tracejada: os mesmos bits, lidos sem sinal.",
      valores: faixa(0, 14, 1),
      inicio: 0,
      mostrar: (v) => `120 + ${v}`,
      foto(v) {
        const b = bits(120 + v);
        const s = comSinal(b);
        return {
          texto: v < 7 ? "O primeiro bit é 0. As duas leituras dão o mesmo número." : v === 7 ? "É o maior que cabe com sinal. Some mais 1 e veja." : v === 8 ? "Deu a volta! O primeiro bit virou 1, e a leitura com sinal foi parar em −128." : "Com sinal, sobe a partir de −128. Sem sinal, continua como se nada houvesse.",
          conta: [`bits: ${b}`, `com sinal: ${numero(s)}   sem sinal: ${numero(120 + v)}`],
          barras: [barra("Com sinal", s + 128, 255, numero(s)), barra("Sem sinal", 120 + v, 255, numero(120 + v))],
          ys: [s, 120 + v],
        };
      },
    },
    soma: {
      titulo: "100 mais quanto?",
      controle: "Quanto somar a 100",
      legenda: "Linha cheia: o que ficou guardado. Linha tracejada: a conta certa. Onde se separam, passou do limite.",
      valores: faixa(1, 60, 1),
      inicio: 20,
      mostrar: (v) => `100 + ${v}`,
      foto(v) {
        const certo = 100 + v;
        const g = guardado(certo);
        return {
          texto: certo < 127 ? "Cabe. O resultado é positivo, como os dois números." : certo === 127 ? "Cabe, e é o último: não há lugar para mais 1." : "Passou. Dois positivos deram um negativo: esse é o sinal de que não coube.",
          conta: [`${bits(100)} + ${bits(v)}`, `guardou: ${bits(certo)} = ${numero(g)}`],
          barras: [barra("Conta certa", certo + 128, 288, numero(certo)), barra("Guardado", g + 128, 288, numero(g))],
          ys: [g, certo],
        };
      },
    },
    oposto: {
      titulo: "5 menos 12, sem subtrair",
      controle: "Passo",
      legenda: "Linha cheia: quanto valem os bits, lidos com sinal.",
      valores: faixa(1, 4, 1),
      inicio: 1,
      mostrar: (v) => passos[v - 1].rotulo,
      foto(v) {
        const p = passos[v - 1];
        const s = comSinal(p.bits);
        return { texto: p.texto, conta: [`bits: ${p.bits}`, `com sinal: ${numero(s)}`], barras: [barra("Valor", s + 128, 255, numero(s))], ys: [s] };
      },
    },
    quantos: {
      titulo: "Quantos bits para 1.000?",
      controle: "Bits",
      legenda: "Linha cheia: o maior número que cabe. Linha tracejada: o 1.000 que se quer guardar.",
      valores: faixa(8, 13, 1),
      inicio: 8,
      mostrar: (v) => `${v} bits`,
      foto(v) {
        const maior = 2 ** (v - 1) - 1;
        return {
          texto: maior < 1000 ? `Não basta: o 1.000 não cabe. Faltam ${numero(1000 - maior)}.` : v === 11 ? "Agora cabe, dos dois lados: do −1.000 ao 1.000." : "Cabe com folga. Cada bit a mais dobra o espaço.",
          conta: [`de ${numero(-maior - 1)} a ${numero(maior)}`],
          barras: [barra("Maior que cabe", maior, 4095, numero(maior))],
          ys: [maior, 1000],
        };
      },
    },
  });
})();
