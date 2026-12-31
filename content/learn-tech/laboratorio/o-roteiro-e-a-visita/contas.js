// O roteiro que fecha a sala, a visita com perguntas novas e a regra que vira árvore. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const roteiro = (titulo, conferir, extra, textos) => ({
    titulo,
    codigo: ["contar", "conferir: cada sala diz como", "anotar", "extra: pode ficar vazio", "apagar a luz"],
    rodar(foto) {
      const feitos = [];
      [["contar"], conferir, ["anotar"], extra, ["apagar a luz"]].forEach((passos, k) => {
        const antes = feitos.length;
        feitos.push(...passos);
        foto(k, textos[k], [{ nome: "Já foi feito", itens: feitos.map((p, i) => item(p, "", i >= antes ? "atual" : "pronto")) }], [conta("Quem decide este passo", k === 1 || k === 3 ? "a sala" : "o roteiro"), conta("Tarefas feitas", feitos.length)]);
      });
    },
  });
  const ACERVO = [["urso", 40, 2019], ["dominó", 25, 2024], ["damas", 30, 2016]];
  return motor({
    pequenos: roteiro("A sala dos pequenos", ["lavar", "secar"], [], ["O roteiro começa igual em toda sala.", "Aqui, conferir é lavar e secar.", "Anotar é igual para todas.", "Esta sala não tem passo extra. O gancho fica vazio, sem erro.", "A luz se apaga no fim. Nenhuma sala consegue esquecer."]),
    jogos: roteiro("A sala dos jogos", ["contar peças"], ["trancar o armário"], ["O roteiro começa igual em toda sala.", "Aqui, conferir é contar as peças de cada jogo.", "Anotar é igual para todas.", "Esta sala usa o gancho para trancar o armário.", "O mesmo fim. Só os passos da sala mudaram, e a ordem ficou."]),
    visita: {
      titulo: "Duas perguntas, um acervo",
      codigo: ["a visita chega com uma pergunta", "brinquedo: diga o tipo e os dados", "caixa: junte as respostas de dentro"],
      rodar(foto) {
        const ver = (linha, texto, k, respostas, pergunta, total) => foto(linha, texto, [
          { nome: "Os brinquedos do acervo", itens: ACERVO.map(([n, valor, ano], i) => item(n, `R$ ${valor}, ${ano}`, i === k ? "atual" : "")) },
          { nome: "Respostas", itens: respostas.length ? respostas.map((r) => item(r, "", linha === 2 ? "pronto" : "")) : [item("nenhuma ainda")] },
        ], [conta("Pergunta", pergunta), conta("Total", total)]);
        const valores = [];
        ver(0, "Dona Célia pergunta: quanto vale o acervo?", -1, valores, "quanto vale", "?");
        ACERVO.forEach(([n, v], i) => { valores.push(v); ver(1, `${n[0].toUpperCase()}${n.slice(1)}: vale R$ ${v}. O brinquedo só entrega os dados dele.`, i, valores, "quanto vale", "?"); });
        ver(2, "Quem soma é a visita: 40 + 25 + 30 = 95.", -1, valores, "quanto vale", `R$ ${valores.reduce((a, b) => a + b, 0)}`);
        const velhos = ACERVO.filter(([, , ano]) => ano < 2020).map(([n]) => n);
        ver(0, "No outro ano, pergunta nova: o que é de antes de 2020?", -1, [], "o que é antigo", "?");
        ver(2, "Urso e damas. Nenhum brinquedo precisou mudar para responder.", -1, velhos, "o que é antigo", velhos.length);
      },
    },
    regra: {
      titulo: "A regra da Marta",
      codigo: ["a regra: até 6 anos e sem pilha", "parte 1: a idade serve?", "parte 2: tem pilha? inverta", "e: as duas partes valem?"],
      rodar(foto) {
        const passou = [];
        const simNao = (v) => (v ? "sim" : "não");
        foto(0, "Cada pedaço da frase é uma peça que sabe responder sim ou não.", [{ nome: "A árvore da regra", itens: [item("e", "junta as duas"), item("até 6 anos"), item("não", "inverte"), item("com pilha")] }], [conta("Brinquedo", "–"), conta("Passaram", 0)]);
        for (const [nome, idade, pilha, texto] of [["urso", 1, false, "Urso: serve para 1 ano e não tem pilha. Passa."], ["robô", 5, true, "Robô: a idade serve, mas ele tem pilha. O “não” inverte, e ele cai."], ["damas", 7, false, "Damas: sem pilha, mas é para 7 anos. A primeira parte falha."]]) {
          const a = idade <= 6, b = !pilha, vale = a && b;
          if (vale) passou.push(nome);
          foto(vale ? 3 : a ? 2 : 1, texto, [{ nome: "A árvore da regra", itens: [item("e", simNao(vale), vale ? "pronto" : ""), item("até 6 anos", simNao(a), a ? "" : "marcado"), item("não", simNao(b), b ? "" : "marcado"), item("com pilha", simNao(pilha))] }], [conta("Brinquedo", nome), conta("Passaram", passou.length)]);
        }
      },
    },
  });
})();
