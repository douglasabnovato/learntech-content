// Duas contas, o círculo, quem encerrar e a conta do banqueiro. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const contas = (titulo, pedidos, ordem, frases) => ({
    titulo,
    codigo: ["pegue a primeira conta", "pegue a segunda", "transfira e solte as duas"],
    rodar(foto) {
      const dono = { X: null, Y: null };
      const passo = [0, 0];
      const presa = [false, false];
      const ver = (linha, texto, i) => foto(linha, texto, [{ nome: "Trancas", itens: Object.entries(dono).map(([c, d]) => item(`conta ${c}`, d === null ? "livre" : `da linha ${d + 1}`, d === null ? "" : d === i ? "atual" : "marcado")) }, { nome: "Linhas", itens: passo.map((p, k) => item(`linha ${k + 1}`, p === 3 ? "acabou" : presa[k] ? "espera" : p ? "andando" : "vai começar", p === 3 ? "pronto" : "")) }], [conta("Transferências feitas", passo.filter((p) => p === 3).length), conta("Travou?", presa.every(Boolean) ? "sim" : "não")]);
      ver(0, frases[0], -1);
      ordem.forEach((i, n) => {
        let linha = passo[i];
        if (passo[i] < 2) {
          const quer = pedidos[i][passo[i]];
          presa[i] = dono[quer] !== null;
          if (!presa[i]) {
            dono[quer] = i;
            passo[i]++;
          }
        } else {
          passo[i] = 3;
          linha = 2;
          for (const c of Object.keys(dono)) if (dono[c] === i) dono[c] = null;
        }
        ver(linha, frases[n + 1], i);
      });
    },
  });
  const ESPERA = { A: ["B"], B: ["C"], C: ["A", "D"], D: ["C"] };
  const CUSTO = { A: 5, B: 2, C: 4, D: 3 };
  function temCirculo(fora) {
    const visita = (n, trilha) => !fora.includes(n) && (trilha.includes(n) || ESPERA[n].some((m) => visita(m, [...trilha, n])));
    return Object.keys(ESPERA).some((n) => visita(n, []));
  }
  const banqueiro = (titulo, livre, tem, frases) => ({
    titulo,
    codigo: ["quem consegue terminar com o que está livre?", "empreste, espere e receba tudo de volta", "todos terminaram? é segura"],
    rodar(foto) {
      const MAXIMO = { P: 9, Q: 5, R: 11 };
      let l = livre;
      const ordem = [];
      const ver = (linha, texto, quem, resposta) => foto(linha, texto, [{ nome: "Ainda pode pedir", itens: Object.keys(tem).map((p) => item(p, ordem.includes(p) ? "terminou" : `até mais ${MAXIMO[p] - tem[p]}`, p === quem ? "atual" : ordem.includes(p) ? "pronto" : resposta === "não" ? "marcado" : "")) }], [conta("Livres", l), conta("Segura?", resposta)]);
      ver(0, frases[0], null, "…");
      for (let n = 1; ; n++) {
        const p = Object.keys(tem).find((x) => !ordem.includes(x) && MAXIMO[x] - tem[x] <= l);
        if (!p) {
          ver(2, frases[n], null, ordem.length === 3 ? "sim" : "não");
          return;
        }
        l += tem[p];
        ordem.push(p);
        ver(1, frases[n], p, "…");
      }
    },
  });
  return motor({
    trocada: contas("Cada uma na sua ordem", [["X", "Y"], ["Y", "X"]], [0, 1, 0, 1], ["A linha 1 transfere de X para Y, e a 2, de Y para X.", "A linha 1 pega a conta X.", "A linha 2 pega a conta Y.", "A linha 1 quer a Y. Está com a outra: espera.", "A linha 2 quer a X. Também espera. As setas fecham um círculo, e ninguém mais anda."]),
    combinada: contas("As duas pegam X primeiro", [["X", "Y"], ["X", "Y"]], [0, 1, 0, 0, 1, 1, 1], ["A regra agora: a conta X sempre antes da Y, em qualquer direção.", "A linha 1 pega a X.", "A linha 2 também quer a X, e espera de mãos vazias.", "A linha 1 pega a Y, que está livre.", "Transfere e solta as duas.", "A linha 2 pega a X.", "E a Y.", "Transfere e solta. Nenhuma ordem de chegada trava."]),
    encerrar: {
      titulo: "Quem encerrar?",
      codigo: ["ache todos os círculos", "tire o mais barato de cada um", "compare com quem está em todos"],
      rodar(foto) {
        const ver = (linha, texto, fora) => foto(linha, texto, [{ nome: "Processos", itens: Object.keys(ESPERA).map((p) => item(p, fora.includes(p) ? "encerrado" : `espera ${ESPERA[p].join(" e ")}, custa ${CUSTO[p]}`, fora.includes(p) ? "marcado" : "")) }], [conta("Custo", fora.reduce((s, p) => s + CUSTO[p], 0)), conta("Ainda há círculo?", temCirculo(fora) ? "sim" : "não")]);
        ver(0, "Há dois círculos: A, B, C e também C, D. O C está nos dois.", []);
        ver(1, "No primeiro, o mais barato é o B, que custa 2. Falta o outro.", ["B"]);
        ver(1, "No segundo, o mais barato é o D, que custa 3. Acabou, por 5.", ["B", "D"]);
        ver(2, "E se sair só o C? Os dois círculos se abrem, por 4.", ["C"]);
      },
    },
    segura: banqueiro("O banqueiro: 4 livres", 4, { P: 3, Q: 2, R: 4 }, ["P tem 3, Q tem 2 e R tem 4. Existe uma ordem em que todos terminam?", "Q pede até mais 3: cabe. Termina e devolve os 2 que tinha.", "Agora P cabe: pede até mais 6. Termina e devolve 3.", "R pede até mais 7: cabe. Termina.", "Q, P, R: há um final certo. A situação é segura."]),
    insegura: banqueiro("R pede mais 1", 3, { P: 3, Q: 2, R: 5 }, ["R recebeu 1: sobram 3 livres. Ainda existe uma ordem?", "Q cabe, termina e devolve. São 5 livres.", "P e R precisam de até 6. Ninguém cabe: insegura. O banqueiro não teria emprestado."]),
  });
})();
