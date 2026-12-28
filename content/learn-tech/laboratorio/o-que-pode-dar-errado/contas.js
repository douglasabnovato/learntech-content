// Chance vezes estrago, quando vale a pena responder e quanto cobre a folga. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const curto = (n) => numero(n, Number.isInteger(n) ? 0 : 2);
  const RISCOS = [[10, 20], [25, 10], [50, 4], [75, 1]];
  // Chance, em %, de a perda caber na folga: soma as 16 combinações, com riscos independentes.
  const cobre = (folga) => {
    let total = 0;
    for (let caso = 0; caso < 16; caso++) {
      let chance = 1;
      let perda = 0;
      RISCOS.forEach(([c, dias], i) => {
        const veio = (caso >> i) & 1;
        chance *= (veio ? c : 100 - c) / 100;
        perda += veio ? dias : 0;
      });
      if (perda <= folga) total += chance * 100;
    }
    return total;
  };
  const compara = (peso, v) => (v === 0 ? "" : peso < 2.5 ? "Pesa menos que o do celular, que vale 2,5." : peso === 2.5 ? "Empatou com o do celular. O número não decide sozinho." : "Passou o do celular: vai para o alto da lista.");
  return motor({
    chance: {
      titulo: "O caderno se perde",
      controle: "Chance de o caderno se perder",
      legenda: "Peso do risco, em dias. Tracejada: o risco de ninguém usar o celular, 2,5.",
      valores: faixa(0, 50, 5),
      inicio: 10,
      mostrar: (v) => `${v}%`,
      foto(v) {
        const peso = (v * 20) / 100;
        return { texto: v === 0 ? "Sem chance nenhuma, não é risco." : compara(peso, v), conta: [`${numero(v / 100, 2)} × 20 dias = ${numero(peso, 1)}`].map(inteira), barras: [barra("Caderno", peso, 10, numero(peso, 1)), barra("Celular", 2.5, 10, "2,5")], ys: [peso, 2.5] };
      },
    },
    estrago: {
      titulo: "A viagem do Caio",
      controle: "Dias perdidos se ele viajar",
      legenda: "Peso do risco, em dias. Tracejada: o risco de ninguém usar o celular, 2,5.",
      valores: faixa(0, 12, 1),
      inicio: 4,
      mostrar: (v) => `${v} ${v === 1 ? "dia" : "dias"}`,
      foto(v) {
        const peso = v / 2;
        return { texto: v === 0 ? "Se não faz falta, não precisa de resposta." : compara(peso, v), conta: [`0,5 × ${v} = ${numero(peso, 1)}`].map(inteira), barras: [barra("Viagem", peso, 6, numero(peso, 1)), barra("Celular", 2.5, 6, "2,5")], ys: [peso, 2.5] };
      },
    },
    resposta: {
      titulo: "Vale a pena prevenir?",
      controle: "Custo de alguém acompanhar o Caio",
      legenda: "Custo em dias. Linha cheia: prevenindo. Tracejada: aceitando o risco, 2.",
      valores: faixa(0, 12, 1).map((x) => x / 4),
      inicio: 1,
      mostrar: (v) => `${curto(v)} ${v > 0 && v <= 1 ? "dia" : "dias"}`,
      foto(v) {
        const total = v + 0.5;
        return { texto: total < 2 ? "Prevenir sai mais barato: se ele viajar, a perda cai de 4 dias para 1." : total === 2 ? "Dá no mesmo. Olhe o que o número não mostra." : "Prevenir custa mais que o estrago esperado. Aceite, e escreva que aceitou.", conta: ["aceitar: 0,5 × 4 = 2 dias", `prevenir: ${curto(v)} + 0,5 × 1 = ${curto(total)}`].map(inteira), barras: [barra("Prevenindo", total, 3.5, curto(total)), barra("Aceitando", 2, 3.5, "2")], ys: [total, 2] };
      },
    },
    folga: {
      titulo: "Quanta folga guardar?",
      controle: "Dias de folga no prazo",
      legenda: "Chance de a folga bastar para os quatro riscos da oficina, em %.",
      valores: faixa(0, 35, 1),
      inicio: 7,
      mostrar: (v) => `${v} ${v === 1 ? "dia" : "dias"} de folga`,
      foto(v) {
        const c = cobre(v);
        return { texto: v < 4 ? "Pouca folga: basta o Caio viajar, e ela não cobre." : v < 15 ? "A perda média é 7,25 dias. Guardar só a média ainda deixa a oficina na mão." : v < 20 ? "Falta cobrir o caderno perdido. Esse se evita, e não se espera." : v < 35 ? "Cobre até o caderno perdido sozinho. Falta o dia em que ele vem com outros." : "Só com 35 dias a folga cobre os quatro juntos. Cara demais: melhor tratar os riscos.", conta: ["2,5 + 2 + 2 + 0,75 = 7,25 de perda média", `a folga basta em ${numero(c, 1)}% dos casos`], barras: [barra("Basta", c, 100, `${numero(c, 1)}%`), barra("Não basta", 100 - c, 100, `${numero(100 - c, 1)}%`)], ys: [c] };
      },
    },
  });
})();
