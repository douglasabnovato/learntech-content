// O cartão deslocado, as voltas da prova e a conta do relógio. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CADERNO = ["b", "d", null, "a", "c", "b"];
  return motor({
    cartao: {
      titulo: "O cartão deslocado",
      codigo: ["passe a resposta ao cartão", "pulou? pule no cartão", "confira o número"],
      rodar(foto) {
        const cartao = Array(6).fill(null);
        const ver = (l, t, i, corrige = false) => {
          const certa = (k) => cartao[k] !== null && cartao[k] === CADERNO[k];
          foto(l, t, [
            { nome: "No caderno, tudo certo", itens: CADERNO.map((r, k) => item(k + 1, r ?? "pulou", k === i ? "atual" : "")) },
            { nome: "No cartão", itens: cartao.map((r, k) => item(k + 1, r ?? "–", r === null ? "" : corrige ? (certa(k) ? "pronto" : "marcado") : k === cartao.findLastIndex((x) => x !== null) ? "atual" : "")) },
          ], [conta("Certas no cartão", cartao.filter((_, k) => certa(k)).length)]);
        };
        ver(0, "Cinco respostas certas e a questão 3 em branco. O que pode dar errado ao passar?", -1);
        cartao[0] = "b"; ver(0, "Questão 1: b. No cartão, linha 1.", 0);
        cartao[1] = "d"; ver(0, "Questão 2: d. No cartão, linha 2.", 1);
        cartao[2] = "a"; ver(0, "A 3 ficou em branco. A resposta da 4 foi para a linha 3. Percebeu?", 3);
        cartao[3] = "c"; ver(0, "A resposta da 5 vai para a linha 4.", 4);
        cartao[4] = "b"; ver(0, "A da 6 vai para a linha 5. Sobrou uma linha no fim: esse é o aviso.", 5);
        ver(2, "Só as duas primeiras valem. Três acertos se perderam, e a 3, que era branco, virou erro.", -1, true);
        cartao.splice(0, 6, "b", "d", null, "a", "c", "b"); ver(1, "O jeito certo: a linha 3 fica em branco, como no caderno. Valem as cinco.", -1, true);
      },
    },
    voltas: {
      titulo: "Em ordem ou em voltas?",
      codigo: ["em ordem, sem pular", "primeira volta: só as rápidas", "segunda volta: o resto que couber"],
      rodar(foto) {
        const Q = [2, 9, 3, 2, 10, 4]; let estado = Array(6).fill("");
        const ver = (l, t, i, feitas, resta) => foto(l, t, [{ nome: "Questões e minutos", itens: Q.map((m, k) => item(k + 1, `${m} min`, k === i ? "atual" : estado[k])) }], [conta("Feitas", feitas), conta("Restam", `${resta} min`)]);
        ver(0, "Seis questões e 20 minutos. Em ordem, quantas dá para fazer?", -1, 0, 20);
        estado = ["pronto", "", "", "", "", ""]; ver(0, "A 2 é demorada: 20 − 2 − 9 = 9.", 1, 2, 9);
        estado = ["pronto", "pronto", "pronto", "pronto", "", ""]; ver(0, "Depois da 3 e da 4, restam 4. A 5 pede 10, e o tempo acaba nela.", 4, 4, 4);
        estado = ["pronto", "pronto", "pronto", "pronto", "marcado", "marcado"]; ver(0, "Quatro feitas. A 6 levava 4 minutos e nem foi lida.", -1, 4, 0);
        estado = Array(6).fill(""); ver(1, "De novo, em voltas: passe adiante o que não sai logo. Quais são as rápidas?", -1, 0, 20);
        estado = ["pronto", "marcado", "pronto", "pronto", "marcado", "pronto"]; ver(1, "1, 3, 4 e 6: 2 + 3 + 2 + 4 = 11. Restam 9.", -1, 4, 9);
        estado[1] = "pronto"; ver(2, "A 2 pede 9 e cabe certinho. Só a 5 ficou.", -1, 5, 0);
      },
    },
    relogio: {
      titulo: "A conta do relógio",
      codigo: ["tire o cartão e a revisão", "divida pelas questões", "marque a metade"],
      rodar(foto) {
        const total = 180, livres = total - 20 - 10;
        const ver = (l, t, e, a, b) => foto(l, t, [{ nome: "Três horas de prova", itens: [item("cartão", "20 min", e[0]), item("revisão", "10 min", e[1]), item("questões", l || a !== "…" ? `${livres} min` : "…", e[2])] }], [conta("Por questão", a), conta("Na metade", b)]);
        ver(0, "São 40 questões em 3 horas. Dá 4,5 minutos para cada uma?", ["", "", ""], "…", "…");
        ver(0, "Não: o cartão leva 20, e a revisão, 10. 180 − 20 − 10 = 150.", ["atual", "atual", ""], "…", "…");
        ver(1, "150 ÷ 40 = 3,75. São 3 minutos e 45 segundos.", ["pronto", "pronto", "atual"], "3,75 min", "…");
        ver(2, "Aos 75 minutos de questões, o ritmo pede a 20. Atrasou? Passe adiante o que trava.", ["pronto", "pronto", "pronto"], "3,75 min", "questão 20");
      },
    },
  });
})();
