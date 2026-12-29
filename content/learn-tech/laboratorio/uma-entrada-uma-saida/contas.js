// O código que tem volta, o quadrado que não tem, a conta por pessoa e o dia que se repete. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const DIGITOS = faixa(0, 9, 1), DIAS = ["sábado", "domingo", "segunda", "terça", "quarta", "quinta", "sexta"];
  return motor({
    volta: {
      titulo: "Este código tem volta?",
      controle: "Número que multiplica o dígito",
      legenda: "Saídas diferentes para os dez dígitos. Tracejada: dez, o preciso para voltar.",
      valores: DIGITOS,
      inicio: 7,
      mostrar: (v) => `Vezes ${v}, mais 5`,
      foto(v) {
        const saidas = DIGITOS.map((n) => (n * v + 5) % 10), n = new Set(saidas).size;
        return {
          texto: v === 0 ? "Tudo vira 5. A saída não diz nada sobre a entrada." : n === 10 ? "Dez entradas, dez saídas: dá para voltar." : `Entradas diferentes dão a mesma saída: ${saidas.filter((s) => s === saidas[0]).length} dígitos viram ${saidas[0]}.`,
          conta: [`fica o último dígito de n × ${v} + 5`, saidas.join(" ")],
          barras: [barra("Saídas diferentes", n, 10, `${n} de 10`)],
          ys: [n, 10],
        };
      },
    },
    quadrado: {
      titulo: "A régua deitada",
      controle: "Entrada da função x²",
      legenda: "A saída, x². A régua deitada toca a curva em dois lugares acima do zero, em um no zero e em nenhum abaixo.",
      valores: faixa(-5, 5, 1),
      inicio: 3,
      mostrar: (v) => `x = ${numero(v)}`,
      foto(v) {
        const s = v * v;
        return {
          texto: v === 0 ? "Só o zero dá zero. É a única saída com uma entrada só." : `A saída ${s} também vem de ${numero(-v)}. Vendo só o ${s}, não dá para saber qual foi.`,
          conta: [`${v < 0 ? `(${numero(v)})` : v}² = ${s}`].map(inteira),
          barras: [barra("Saída", s, 25, String(s))],
          ys: [s],
        };
      },
    },
    pessoas: {
      titulo: "Quanto cada um paga?",
      controle: "Pessoas que dividem R$ 600",
      legenda: "Parte de cada um, em reais. Com zero pessoas, a linha marca 0 só para ter um ponto: não há resposta.",
      valores: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20],
      inicio: 4,
      mostrar: (v) => (v === 1 ? "1 pessoa" : `${v} pessoas`),
      foto(v) {
        const cada = v === 0 ? 0 : 600 / v;
        return {
          texto: v === 0 ? "Zero está fora do domínio. O programa precisa dizer isso, e não calcular." : v === 1 ? "Um só paga tudo." : "Mais gente, parte menor: a função desce, e nunca repete uma saída.",
          conta: v === 0 ? ["600 ÷ 0: sem resposta"] : [`600 ÷ ${v} = ${numero(cada)}`].map(inteira),
          barras: [barra("Cada um", cada, 600, v === 0 ? "sem resposta" : `R$ ${numero(cada)}`)],
          ys: [cada],
        };
      },
    },
    semana: {
      titulo: "Que dia vai ser?",
      controle: "Dias a partir deste sábado",
      legenda: "Posição na semana: sábado é 0, e sexta é 6. O desenho repete a cada 7; os dois últimos pontos são 30 e 100 dias.",
      valores: [...faixa(0, 21, 1), 30, 100],
      inicio: 0,
      mostrar: (v) => (v === 0 ? "Hoje" : v === 1 ? "Daqui a 1 dia" : `Daqui a ${v} dias`),
      foto(v) {
        const r = v % 7;
        return {
          texto: v === 0 ? "Hoje é sábado." : r === 0 ? "Semanas completas: é sábado outra vez." : `Sobram ${r} depois das semanas completas: ${DIAS[r]}.`.replace("Sobram 1 depois", "Sobra 1 depois"),
          conta: [`${v} = ${Math.floor(v / 7)} × 7 + ${r}`],
          barras: [barra("Resto", r, 6, String(r))],
          ys: [r],
        };
      },
    },
  });
})();
