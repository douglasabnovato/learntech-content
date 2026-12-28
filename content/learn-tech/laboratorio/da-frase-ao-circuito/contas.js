// Tabelas-verdade, uma linha por posição da régua. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const um = (v) => (v ? 1 : 0);

  // Cada posição é uma linha da tabela, na ordem de contar em binário.
  // A grade mostra todas as linhas de uma vez, porque entre um caso e outro não há valor do meio.
  function tabela({ titulo, perguntas, colunas, legenda, comparar = true, inicio, texto }) {
    const n = perguntas.length;
    const linhas = Array.from({ length: 2 ** n }, (_, v) => {
      const d = perguntas.map((_, i) => (v >> (n - 1 - i)) & 1);
      return { d, saidas: colunas.map(([, f]) => um(f(...d))) };
    });
    const grade = {
      regras: colunas.map(([rotulo], i) => ({ rotulo, casas: linhas.map((l) => l.saidas[i]) })),
      separa: linhas.map((l) => comparar && new Set(l.saidas).size > 1),
    };
    return {
      titulo,
      controle: "Linha da tabela",
      legenda,
      valores: faixa(1, 2 ** n, 1),
      inicio,
      mostrar: (v) => `Linha ${v}`,
      foto(v) {
        const { d, saidas } = linhas[v - 1];
        return {
          texto: texto(d, saidas),
          conta: perguntas.map((p, i) => `${p}: ${d[i]}`),
          barras: colunas.map(([rotulo], i) => barra(rotulo, saidas[i], 1, String(saidas[i]))),
          grade,
        };
      },
    };
  }

  return motor({
    alarme: tabela({
      titulo: "O alarme, com e sem o parêntese no lugar",
      perguntas: ["P, a porta abriu", "L, está ligado", "B, apertaram o botão"],
      colunas: [["(P e L) ou B", (p, l, b) => (p && l) || b], ["P e (L ou B)", (p, l, b) => p && (l || b)]],
      legenda: "Casa cheia: 1. Casa vazia: 0. O sinal ≠ marca as linhas em que as duas regras se separam.",
      inicio: 1,
      texto: ([p, l, b], [certa, outra]) => {
        const frase = `${p ? "Porta aberta" : "Porta fechada"}, sistema ${l ? "ligado" : "desligado"}, botão ${b ? "apertado" : "solto"}: ${certa ? "toca" : "não toca"}.`;
        return certa === outra ? frase : `${frase} Com o parêntese em outro lugar, não tocaria.`;
      },
    }),
    deMorgan: tabela({
      titulo: "O “não” que entra no parêntese",
      perguntas: ["A, choveu", "B, fez frio"],
      colunas: [["não (A e B)", (a, b) => !(a && b)], ["não A e não B", (a, b) => !a && !b], ["não A ou não B", (a, b) => !a || !b]],
      legenda: "Casa cheia: 1. Casa vazia: 0. O sinal ≠ marca onde aparece o erro mais comum, não A e não B.",
      inicio: 1,
      texto: (_, [certa, erro]) => (certa === erro ? "Aqui as três dão o mesmo. Esta linha, sozinha, não mostra o erro." : "Achou a diferença: “não A e não B” responde 0, e as outras duas, 1."),
    }),
    promessa: tabela({
      titulo: "Se chover, o jogo é cancelado",
      perguntas: ["A, choveu", "B, cancelou"],
      colunas: [["se A então B", (a, b) => !a || b], ["se B então A", (a, b) => !b || a], ["se não B, não A", (a, b) => b || !a]],
      legenda: "Casa cheia: 1. Casa vazia: 0. O sinal ≠ marca onde a volta, se B então A, responde outra coisa.",
      inicio: 1,
      texto: ([a, b]) => (a && !b ? "Choveu, e houve jogo: a promessa foi quebrada. É o único caso." : a ? "Choveu e cancelou: promessa cumprida." : b ? "Cancelou sem chuva. A promessa não foi quebrada, mas a volta não vale." : "Não choveu, e houve jogo. A frase não prometia nada."),
    }),
    somador: tabela({
      titulo: "Portas que somam",
      perguntas: ["A, primeiro bit", "B, segundo bit", "V, veio da outra coluna"],
      colunas: [["Fica", (a, b, v) => (a + b + v) % 2], ["Vai", (a, b, v) => (a && b) || ((a ^ b) && v)]],
      legenda: "Casa cheia: 1. Casa vazia: 0. Em cima, o que fica; embaixo, o que vai para a próxima coluna.",
      comparar: false,
      inicio: 1,
      texto: ([a, b, v], [fica, vai]) => {
        const s = a + b + v;
        return `${a} + ${b} + ${v} = ${s}. ${s < 2 ? "Cabe na coluna, e nada vai." : `Em binário, ${vai}${fica}: fica ${fica} e vai ${vai}.`}`;
      },
    }),
  });
})();
