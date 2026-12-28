// O viés que muda a regra, o treino do neurônio, a regra impossível e as ativações. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const E_REGRA = [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]];
  const SO_UM = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
  const sinal = (n) => numero(n);
  function treinar(exemplos, voltas) {
    let p = [0, 0], vies = 0;
    const fotos = [{ p, vies, erros: null }];
    for (let v = 0; v < voltas; v++) {
      let erros = 0;
      for (const [a, b, certo] of exemplos) {
        const ajuste = certo - (p[0] * a + p[1] * b + vies > 0 ? 1 : 0);
        p = [p[0] + ajuste * a, p[1] + ajuste * b];
        vies += ajuste;
        erros += Math.abs(ajuste);
      }
      fotos.push({ p, vies, erros });
    }
    return fotos;
  }
  const certos = (exemplos, { p, vies }) => exemplos.filter(([a, b, certo]) => (p[0] * a + p[1] * b + vies > 0 ? 1 : 0) === certo).length;
  const TREINO_E = treinar(E_REGRA, 6), TREINO_UM = treinar(SO_UM, 12);
  const sigmoide = (z) => 1 / (1 + Math.exp(-z));
  return motor({
    vies: {
      titulo: "Mude só o viés",
      controle: "Viés, com pesos 1 e 1",
      legenda: "Em quantos dos quatro casos o neurônio responde sim.",
      valores: faixa(-2.5, 1, 0.5),
      inicio: 0,
      mostrar: (v) => `Viés ${numero(v, 1)}`,
      foto(v) {
        const saidas = [["Nenhuma acesa", 0], ["Só uma acesa", 1], ["As duas acesas", 2]].map(([n, s]) => [n, s + v]);
        const sim = [1, 2, 1].reduce((t, quantos, i) => t + (saidas[i][1] > 0 ? quantos : 0), 0);
        return {
          texto: { 0: "Nunca responde sim: o viés segura até as duas juntas.", 1: "Só com as duas acesas. Esta é a regra “e”.", 3: "Basta uma acesa. Esta é a regra “ou”.", 4: "Responde sim até sem nada aceso." }[sim],
          conta: [`uma acesa: 1 + 0 ${v < 0 ? "−" : "+"} ${numero(Math.abs(v), 1)} = ${numero(1 + v, 1)}`, `duas acesas: 1 + 1 ${v < 0 ? "−" : "+"} ${numero(Math.abs(v), 1)} = ${numero(2 + v, 1)}`].map(inteira),
          barras: saidas.map(([n, s]) => barra(n, s > 0 ? 1 : 0, 1, s > 0 ? "sai 1" : "sai 0")),
          ys: [sim],
        };
      },
    },
    aprende: {
      titulo: "Errou, mexa um pouco",
      controle: "Voltas de treino pela regra “seco e limpo”",
      legenda: "Correções feitas em cada volta. Elas sobem antes de cair.",
      valores: faixa(1, 6, 1),
      inicio: 1,
      mostrar: (v) => `Volta ${v}`,
      foto(v) {
        const f = TREINO_E[v];
        const n = certos(E_REGRA, f);
        return {
          texto: f.erros === 0 ? "Passou pelos quatro sem corrigir nada. Achou a regra." : `${f.erros === 1 ? "Corrigiu 1 vez" : `Corrigiu ${f.erros} vezes`}. ${n === 4 ? "Já acerta os quatro; falta uma volta para confirmar." : `Agora acerta ${n} dos 4 casos.`}`,
          conta: [`pesos ${sinal(f.p[0])} e ${sinal(f.p[1])}, viés ${sinal(f.vies)}`, `seco e limpo: ${sinal(f.p[0])} + ${sinal(f.p[1])} ${f.vies < 0 ? "−" : "+"} ${Math.abs(f.vies)} = ${sinal(f.p[0] + f.p[1] + f.vies)}`].map(inteira),
          barras: [barra("Casos certos", n, 4, `${n} de 4`), barra("Correções na volta", f.erros, 4, String(f.erros))],
          ys: [f.erros],
        };
      },
    },
    impossivel: {
      titulo: "A regra impossível",
      controle: "Voltas de treino pela regra “só um aceso”",
      legenda: "Correções feitas em cada volta. Nunca chegam a zero.",
      valores: faixa(1, 12, 1),
      inicio: 1,
      mostrar: (v) => `Volta ${v}`,
      foto(v) {
        const f = TREINO_UM[v];
        const n = certos(SO_UM, f);
        return {
          texto: v < 3 ? `Corrigiu ${f.erros} vezes. Será que chega lá?` : v < 12 ? "Conserta um caso e estraga outro. Os quatro foram corrigidos." : "Doze voltas, e nada. Uma reta só não separa cantos opostos.",
          conta: [`pesos ${sinal(f.p[0])} e ${sinal(f.p[1])}, viés ${sinal(f.vies)}`, `acerta ${n} dos 4 casos`],
          barras: [barra("Casos certos", n, 4, `${n} de 4`), barra("Correções na volta", f.erros, 4, String(f.erros))],
          ys: [f.erros],
        };
      },
    },
    ativacao: {
      titulo: "O que sai da soma",
      controle: "Soma que chegou ao neurônio",
      legenda: "Sigmoide, suave. Tracejada: degrau, que pula de 0 para 1.",
      valores: faixa(-4, 4, 0.5),
      inicio: 0.5,
      mostrar: (v) => `Soma ${numero(v, 1)}`,
      foto(v) {
        const s = sigmoide(v), d = v > 0 ? 1 : 0;
        return {
          texto: v === 0 ? "Soma zero: o degrau diz 0, e a sigmoide fica no meio." : Math.abs(v) < 1.5 ? `O degrau já decidiu: ${d}. A sigmoide mostra que foi por pouco.` : v > 0 ? "Longe do zero, sigmoide e degrau quase concordam. A ReLU repete a soma." : "Longe do zero, sigmoide e degrau quase concordam. A ReLU zera.",
          conta: [`degrau ${d} · sigmoide ${numero(s, 2)}`, `ReLU ${numero(Math.max(0, v), 1)} · tangente hiperbólica ${numero(Math.tanh(v), 2)}`],
          barras: [barra("Degrau", d, 1, String(d)), barra("Sigmoide", s, 1, numero(s, 2)), barra("ReLU (até 4)", Math.max(0, v), 4, numero(Math.max(0, v), 1))],
          ys: [s, d],
        };
      },
    },
  });
})();
