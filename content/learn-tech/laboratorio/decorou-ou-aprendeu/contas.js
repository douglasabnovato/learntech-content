// Treino contra validação, o corte dos votos, o defeito raro e o teto dos rótulos trocados. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // Os 600 fardos do capítulo, com a mesma semente.
  let semente = 2024;
  const sorteio = () => (semente = (semente * 48271) % 2147483647) / 2147483647;
  const FARDOS = Array.from({ length: 600 }, () => {
    const u = sorteio() * 100, s = sorteio() * 100;
    const ruim = u + s > 120;
    return { u, s, ruim: sorteio() < 0.15 ? !ruim : ruim };
  });
  const TREINO = FARDOS.slice(0, 200), VALIDACAO = FARDOS.slice(200, 400);
  const ordenar = (novo) => TREINO.map((e) => ({ d: (e.u - novo.u) ** 2 + (e.s - novo.s) ** 2, ruim: e.ruim })).sort((a, b) => a.d - b.d).map((e) => e.ruim);
  const PERTO = [TREINO, VALIDACAO].map((monte) => monte.map((f) => ({ ruim: f.ruim, votos: ordenar(f) })));
  const ruins = (f, k) => f.votos.slice(0, k).filter(Boolean).length;
  const acerto = (qual, k) => PERTO[qual].filter((f) => ruins(f, k) > k / 2 === f.ruim).length / 2;
  return motor({
    vizinhos: {
      titulo: "Decorou ou aprendeu?",
      controle: "Vizinhos que votam (k)",
      legenda: "Acerto no treino, em %. Tracejada: acerto na validação, que o programa nunca viu.",
      valores: [1, 3, 5, 7, 9, 15, 25, 35, 45, 65, 85, 105, 125, 151, 175, 199],
      inicio: 1,
      mostrar: (v) => `k = ${v}`,
      foto(v) {
        const t = acerto(0, v), n = acerto(1, v);
        return {
          texto: v === 1 ? "Decorou: cada fardo do treino é vizinho de si mesmo." : v === 35 ? "O maior acerto na validação entre estes, mas por pouco: k = 9 e k = 25 chegam perto." : v >= 151 ? "Quase todos votam sempre, e a maioria ganha. Não aprendeu." : t - n > 5 ? "O treino ainda promete mais do que a validação entrega." : "Os dois números andam perto. Escolha pela validação.",
          conta: [`treino ${numero(t, 1)} − validação ${numero(n, 1)} = ${numero(t - n, 1)}`].map(inteira),
          barras: [barra("Treino", t, 100, `${numero(t, 1)}%`), barra("Validação", n, 100, `${numero(n, 1)}%`)],
          ys: [t, n],
        };
      },
    },
    aviso: {
      titulo: "Que erro custa mais?",
      controle: "Votos de 15 para chamar o fardo de ruim",
      legenda: "Precisão, em %. Tracejada: revocação. Medidas na validação.",
      valores: faixa(1, 12, 1),
      inicio: 8,
      mostrar: (v) => (v === 1 ? "Basta 1 voto" : `${v} votos ou mais`),
      foto(v) {
        const disse = PERTO[1].filter((f) => ruins(f, 15) >= v);
        const achou = disse.filter((f) => f.ruim).length;
        const total = PERTO[1].filter((f) => f.ruim).length;
        const p = (100 * achou) / disse.length, r = (100 * achou) / total;
        return {
          texto: `${achou} ruins achados, ${disse.length - achou} alarmes falsos, ${total - achou} ruins que passaram.${v <= 2 ? " Poucos escapam." : v >= 11 ? " Quase todo aviso é certo." : ""}`.replace(/\b1 ruins achados/, "1 ruim achado").replace(/\b1 alarmes falsos/, "1 alarme falso").replace(/\b1 ruins que passaram/, "1 ruim que passou"),
          conta: [`precisão: ${achou} ÷ ${disse.length} ≈ ${numero(p / 100, 2)}`, `revocação: ${achou} ÷ ${total} ≈ ${numero(r / 100, 2)}`].map(inteira),
          barras: [barra("Precisão", p, 100, `${numero(p)}%`), barra("Revocação", r, 100, `${numero(r)}%`)],
          ys: [p, r],
        };
      },
    },
    raro: {
      titulo: "O raro engana",
      controle: "Peças com defeito em cada mil",
      legenda: "Acerto de quem diz sempre “boa”, sem olhar nada, em %.",
      valores: [1, 5, 10, 20, 50, 100, 200, 300, 400, 500],
      inicio: 1,
      mostrar: (v) => `${v} em mil`,
      foto(v) {
        return {
          texto: v <= 10 ? "Sem olhar nada, passa de 98%. E não acha defeito nenhum." : v < 500 ? "O acerto cai, mas continua sem achar um só defeito." : "Metade a metade: agora o acerto sozinho já denuncia.",
          conta: [`(1.000 − ${v}) ÷ 1.000 = ${numero((1000 - v) / 10, 1)}%`].map(inteira),
          barras: [barra("Acerto", 1000 - v, 1000, `${numero((1000 - v) / 10, 1)}%`), barra("Defeitos achados", 0, 1000, "nenhum")],
          ys: [(1000 - v) / 10],
        };
      },
    },
    teto: {
      titulo: "O teto do rótulo errado",
      controle: "Rótulos trocados, em %",
      legenda: "Acerto esperado da regra verdadeira, em %, quando os rótulos são trocados ao acaso.",
      valores: faixa(0, 50, 5),
      inicio: 15,
      mostrar: (v) => `${v}% trocados`,
      foto(v) {
        return {
          texto: v === 0 ? "Sem rótulo trocado, a regra verdadeira tira 100%." : v === 50 ? "Metade trocada: o rótulo virou cara ou coroa." : `Nem a regra verdadeira passa muito de ${100 - v}%. Quem promete bem mais precisa explicar como mediu.`,
          conta: [`100 − ${v} = ${100 - v}%`].map(inteira),
          barras: [barra("Teto do acerto", 100 - v, 100, `${100 - v}%`), barra("Rótulos trocados", v, 100, `${v}%`)],
          ys: [100 - v],
        };
      },
    },
  });
})();
