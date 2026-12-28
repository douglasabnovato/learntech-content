// O grupo fixo, a taxa de quebras, as poucas sessões e a versão comparada como texto. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // Quantos dos 1.000 celulares inventados caem em cada porcentagem. O teste refaz a conta.
  const GRUPO = [58, 98, 152, 205, 250, 301, 357, 405, 443, 485, 533, 586, 622, 674, 720, 766, 838, 890, 945, 1000];
  const LIMITE = 1;
  const decide = (sessoes, quebras) => (quebras >= 3 && (100 * quebras) / sessoes > LIMITE ? "parar" : sessoes < 200 ? "esperar" : (100 * quebras) / sessoes > LIMITE ? "parar" : "aumentar");
  const sinal = (n) => (Number.isInteger(Math.round(n * 1e6) / 1e4) ? "=" : "≈");
  return motor({
    grupo: {
      titulo: "Publicar para poucos",
      controle: "Porcentagem escolhida",
      legenda: "Celulares que recebem, de 1.000 inventados. Tracejada: a porcentagem exata.",
      valores: faixa(5, 100, 5),
      inicio: 5,
      mostrar: (v) => `${v}%`,
      foto(v) {
        const n = GRUPO[v / 5 - 1];
        return {
          texto: v === 5 ? "O sorteio sai do código de cada celular. Por isso não dá 50 em ponto." : v < 100 ? "Quem já tinha recebido continua dentro. O grupo só cresce." : "Todos. Daqui em diante, corrigir é publicar outra versão.",
          conta: [`${v}% de 1.000 = ${numero(v * 10)}`, `no sorteio: ${numero(n)}`].map(inteira),
          barras: [barra("Recebem", n, 1000, numero(n)), barra("Ainda não", 1000 - n, 1000, numero(1000 - n))],
          ys: [n, v * 10],
        };
      },
    },
    quebras: {
      titulo: "Quando parar?",
      controle: "Quebras em 900 sessões",
      legenda: "Quebras a cada 100 sessões. Tracejada: o nosso limite, de 1%.",
      valores: faixa(0, 20, 1),
      inicio: 0,
      mostrar: (v) => (v === 1 ? "1 quebra" : `${v} quebras`),
      foto(v) {
        const taxa = (100 * v) / 900;
        return {
          texto: decide(900, v) === "aumentar" ? (v === 9 ? "Bem no limite. Pela regra, ainda dá para aumentar." : "Dentro do limite combinado: aumentar.") : "Passou do limite: parar e corrigir. Decidir antes evita discutir na hora.",
          conta: [`${v} ÷ 900 ${sinal(v / 900)} ${numero(taxa, 2)}%`].map(inteira),
          barras: [barra("Taxa", taxa, 2.5, `${numero(taxa, 2)}%`), barra("Limite", LIMITE, 2.5, "1%")],
          ys: [taxa, LIMITE],
        };
      },
    },
    sessoes: {
      titulo: "Três quebras em quantas?",
      controle: "Sessões até agora",
      legenda: "Taxa com 3 quebras, em %. Tracejada: o nosso limite, de 1%.",
      valores: faixa(50, 600, 50),
      inicio: 50,
      mostrar: (v) => `${v} sessões`,
      foto(v) {
        const taxa = 300 / v;
        return {
          texto: v < 200 ? "Pouca gente usou, e já quebrou três vezes. Não espere mais: pare." : decide(v, 3) === "parar" ? "Acima do limite: parar e corrigir." : v === 300 ? "Bem no limite: aumentar, e olhar de novo." : "As mesmas três quebras, agora em mais uso. Aumentar.",
          conta: [`3 ÷ ${v} ${sinal(3 / v)} ${numero(taxa, 2)}%`].map(inteira),
          barras: [barra("Taxa", taxa, 6, `${numero(taxa, 2)}%`), barra("Limite", LIMITE, 6, "1%")],
          ys: [taxa, LIMITE],
        };
      },
    },
    texto: {
      titulo: "Número ou texto?",
      controle: "O número do meio da versão",
      legenda: "O número do meio. Tracejada: o 8 da versão mínima, 1.8.0.",
      valores: faixa(5, 20, 1),
      inicio: 5,
      mostrar: (v) => `1.${v}.0`,
      foto(v) {
        const porNumero = v < 8 ? "<" : v === 8 ? "=" : ">";
        const [a, b] = [`1.${v}.0`, "1.8.0"];
        const porTexto = a < b ? "<" : a === b ? "=" : ">";
        return {
          texto: porNumero === porTexto ? (v < 8 ? "Mais velha que a mínima, dos dois jeitos: precisa atualizar para enviar." : "Pode enviar. Os dois jeitos concordam, e o defeito não aparece.") : "É mais nova, mas o texto olha letra por letra: 1 vem antes de 8. A pessoa seria travada à toa.",
          conta: [`por número: ${a} ${porNumero} 1.8.0`, `por texto: ${a} ${porTexto} 1.8.0`],
          barras: [barra("Esta versão", v, 20, String(v)), barra("A mínima", 8, 20, "8")],
          ys: [v, 8],
        };
      },
    },
  });
})();
