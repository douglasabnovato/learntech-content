// O pedido inteiro por uma porta e a contagem de caixas dentro de caixas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    pedido: {
      titulo: "Três pedidos, uma porta",
      codigo: ["alguém pede o urso à recepção", "cadastro: está em dia?", "estoque: está na prateleira?", "anote na agenda e mude o estoque"],
      rodar(foto) {
        const estoque = { urso: "prateleira" }, emDia = { Bia: true, Rui: false }, agenda = [];
        const ver = (linha, texto, quem, estados, resposta) => foto(linha, texto, [
          { nome: "O que a recepção consulta", itens: [item("cadastro", quem ? `${quem}: ${emDia[quem] ? "em dia" : "deve"}` : "–", estados[0]), item("estoque", `urso: ${estoque.urso}`, estados[1]), item("agenda", `${agenda.length} ${agenda.length === 1 ? "linha" : "linhas"}`, estados[2])] },
        ], [conta("Quem pede vê", resposta)]);
        ver(0, "Atrás do balcão há três peças. Quem pede não precisa conhecê-las.", "", ["", "", ""], "um balcão");
        ver(1, "Rui tem algo atrasado. A recepção para aqui, e o estoque nem é consultado.", "Rui", ["marcado", "", ""], "devolva antes");
        ver(1, "Agora é a Bia. O cadastro está em dia.", "Bia", ["atual", "", ""], "…");
        ver(2, "O urso está na prateleira. Pode sair.", "Bia", ["pronto", "atual", ""], "…");
        agenda.push("urso"); estoque.urso = "emprestado";
        ver(3, "Primeiro a agenda, depois o estoque. A ordem certa está escrita uma vez só.", "Bia", ["pronto", "pronto", "pronto"], "urso com a Bia");
        ver(2, "Bia pede o urso outra vez. Ele já não está na prateleira.", "Bia", ["pronto", "marcado", ""], "não está aqui");
      },
    },
    caixas: {
      titulo: "Quantas peças vieram?",
      codigo: ["pergunte à doação: quantas peças?", "brinquedo: responda o seu número", "caixa: pergunte a cada um de dentro", "caixa: some as respostas"],
      rodar(foto) {
        const NOMES = ["doação", "urso", "jogos", "dominó", "damas", "vazia"], SABE = {};
        const mapaDe = { doação: "3 dentro", urso: "solto", jogos: "2 dentro", dominó: "em jogos", damas: "em jogos", vazia: "0 dentro" };
        const ver = (linha, texto, quem) => foto(linha, texto, [
          { nome: "Caixas", itens: ["doação", "jogos", "vazia"].map((n) => item(n, SABE[n] ?? mapaDe[n], n === quem ? "atual" : n in SABE ? "pronto" : "")) },
          { nome: "Brinquedos", itens: ["urso", "dominó", "damas"].map((n) => item(n, SABE[n] ?? mapaDe[n], n === quem ? "atual" : n in SABE ? "pronto" : "")) },
        ], [conta("Já responderam", `${Object.keys(SABE).length} de ${NOMES.length}`), conta("Peças na doação", SABE.doação ?? "?")]);
        ver(0, "A mesma pergunta vale para caixa e para brinquedo: quantas peças?", "doação");
        SABE.urso = 1; ver(1, "O urso é uma peça só. Ele responde por si.", "urso");
        ver(2, "Jogos é uma caixa. Ela repassa a pergunta para quem está dentro.", "jogos");
        SABE.dominó = 28; ver(1, "O dominó responde 28.", "dominó");
        SABE.damas = 24; ver(1, "As damas respondem 24.", "damas");
        SABE.jogos = SABE.dominó + SABE.damas; ver(3, "A caixa de jogos soma 28 e 24, e responde 52.", "jogos");
        SABE.vazia = 0; ver(3, "A caixa vazia responde zero, sem caso especial.", "vazia");
        SABE.doação = SABE.urso + SABE.jogos + SABE.vazia; ver(3, "A doação soma 1, 52 e 0. São 53 peças.", "doação");
      },
    },
  });
})();
