// O aviso do prazo, o que cada mudança obriga a abrir e a filha que não serve. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PARTES = ["conta dos dias", "frase", "entrega"];
  const mudancas = (titulo, junto, textos) => ({
    titulo,
    codigo: ["mudou: 15 dias viram 20", "mudou: a frase do aviso", "chegou: o mural", "o que cada mudança abriu?"],
    rodar(foto) {
      const pecas = junto ? [...PARTES] : [...PARTES.slice(0, 2), "mensagem"];
      let total = 0, k = 0;
      const ver = (linha, aberto, risco) => {
        total += aberto.length ? 1 : 0;
        foto(linha, textos[k++], [{ nome: junto ? "Um arquivo só" : "Um arquivo para cada parte", itens: pecas.map((p) => item(p, "", aberto.includes(p) ? "atual" : risco.includes(p) ? "marcado" : p === "mural" ? "pronto" : "")) }], [conta("Vezes que se abriu código antigo", total), conta("Partes em risco agora", new Set([...aberto, ...risco]).size)]);
      };
      ver(0, [], []);
      ver(0, ["conta dos dias"], junto ? PARTES : []);
      ver(1, ["frase"], junto ? PARTES : []);
      if (junto) ver(2, ["entrega"], PARTES);
      else { pecas.push("mural"); ver(2, [], []); }
      ver(3, [], []);
    },
  });
  const pote = (titulo, certo, textos) => ({
    titulo,
    codigo: ["pergunte a todos: podeSair?", "retire de cada um", "o pedido terminou?"],
    rodar(foto) {
      const itens = [{ nome: "feijão", pacotes: 10, pode: true, quebra: false }, { nome: "pote de mostra", pacotes: 1, pode: !certo, quebra: true }], marcas = {}, falas = {};
      let k = 0, resposta = "…";
      const ver = (linha) => foto(linha, textos[k++], [{ nome: "O pedido de Ivo", itens: itens.map((l) => item(l.nome, falas[l.nome] ?? "", marcas[l.nome] ?? "")) }], [conta("Empréstimo", resposta), conta("Pacotes de feijão", itens[0].pacotes)]);
      ver(0);
      for (const l of itens) { falas[l.nome] = l.pode ? "diz que pode" : "diz que não"; marcas[l.nome] = l.pode ? "pronto" : "marcado"; }
      ver(0);
      if (itens.every((l) => l.pode)) {
        itens[0].pacotes--;
        falas.feijão = "saiu 1";
        marcas.feijão = "atual";
        ver(1);
        falas["pote de mostra"] = "quebrou";
        marcas.feijão = "";
        marcas["pote de mostra"] = "marcado";
        resposta = "não há";
        ver(1);
      } else resposta = "recusado";
      ver(2);
    },
  });
  return motor({
    dias: {
      titulo: "O dia do aviso",
      codigo: ["o prazo é daqui a 15 dias?", "escreva a frase", "entregue pela peça escolhida"],
      rodar(foto) {
        const SOCIOS = [{ nome: "Rute", telefone: "3232-0000", dia: 40 }, { nome: "Bia", dia: 40 }];
        const mensagem = (s) => (s.telefone ? "entregue" : "na fila"), mural = () => "na fila";
        const ver = (linha, texto, hoje, avisar, peca) => {
          const saiu = (s) => s.dia + 240 - hoje === 15;
          foto(linha, texto, [{ nome: "Sócias", itens: SOCIOS.map((s) => item(s.nome, saiu(s) ? avisar(s) : "sem aviso", saiu(s) ? (avisar(s) === "entregue" ? "atual" : "pronto") : "")) }], [conta("Hoje", `dia ${hoje}`), conta("Faltam", `${280 - hoje} dias`), conta("Peça", peca)]);
        };
        ver(0, "Rute e Bia levaram feijão no dia 40. O prazo é o dia 280, e faltam 16 dias.", 264, mensagem, "mensagem");
        ver(2, "Faltam 15. Rute tem telefone: entregue. Bia não tem: vai para a fila.", 265, mensagem, "mensagem");
        ver(2, "O mesmo dia, com a peça mural. A conta e a frase são as mesmas.", 265, mural, "mural");
        ver(0, "Se o servidor ficou desligado no 265, ninguém avisa no 266: a conta pede exatamente 15.", 266, mensagem, "mensagem");
      },
    },
    junto: mudancas("3 mudanças, 1 classe", true, ["Uma classe conta os dias, escreve a frase e entrega. Chegam três pedidos.", "A turma quer 20 dias. O arquivo abre, e as três partes correm risco.", "Alguém melhora a frase. O mesmo arquivo, as três partes outra vez.", "Chegou o mural: mais um else if, no meio da conta e da frase.", "Três pedidos, três vezes o mesmo arquivo, e sempre com tudo em risco."]),
    dividida: mudancas("3 mudanças, 3 partes", false, ["As mesmas tarefas, uma em cada arquivo. Os mesmos três pedidos.", "Só a conta dos dias abre.", "Só a frase abre.", "O mural é um arquivo novo. Nenhuma das três partes abre; só a partida escolhe a peça.", "Duas partes antigas abertas, uma de cada vez. A terceira mudança só acrescentou."]),
    quebra: pote("A filha que quebra", false, ["Ivo pede 1 de feijão e o pote de mostra. O pote herda podeSair da mãe.", "Os dois dizem que podem sair. O pote herdou a resposta.", "O feijão saiu: ficaram 9.", "O pote quebra ao retirar. A Casa confiou na resposta.", "Não há empréstimo, e falta 1 feijão. A filha desmentiu a mãe."]),
    verdade: pote("A filha que diz a verdade", true, ["O mesmo pedido. Agora o pote só muda a resposta de podeSair.", "O pote diz que não. A mãe já podia dizer não, e a Casa sabe o que fazer.", "Recusado antes de retirar. O feijão continua com 10."]),
  });
})();
