// Que protótipo basta, o pedido pelos estados, o que ainda pode ser aprovado e a tarde de papel. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LEVA = { "em preparo": { enviar: "enviado", apagar: "apagado" }, enviado: { voltar: "em preparo", aprovar: "aprovado", recusar: "recusado" }, recusado: { corrigir: "em preparo" }, aprovado: { cancelar: "cancelado" }, apagado: { voltar: "em preparo" }, cancelado: {} };
  const ESTADOS = Object.keys(LEVA);
  return motor({
    basta: {
      titulo: "Que protótipo basta?",
      codigo: ["qual é a pergunta?", "o mais barato que responde"],
      rodar(foto) {
        const PERGUNTAS = [["ordem das telas", "papel", "A ordem das telas faz sentido? Folhas de papel já respondem."], ["o nome do botão", "uma folha", "Entendem este nome? Uma folha com o botão, e “onde você clicaria?”."], ["cabe no celular?", "tamanho real", "Cabe no celular? Uma tela no tamanho de verdade."], ["mil itens, lento?", "código", "A lista de mil itens fica lenta? Aí, só código. Pode ser feio."]];
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Perguntas", itens: PERGUNTAS.map(([nome, basta], i) => item(nome, i < ate ? basta : "?", i === ate - 1 ? "atual" : "")) }], [conta("Pedem código", PERGUNTAS.slice(0, ate).filter((p) => p[1] === "código").length)]);
        ver(0, "Quatro perguntas sobre a tela nova. Quantas pedem programar?", 0);
        PERGUNTAS.forEach((p, i) => ver(1, p[2], i + 1));
      },
    },
    estados: {
      titulo: "Que botões aparecem?",
      codigo: ["o estado diz que botões existem", "a ação leva a outro estado"],
      rodar(foto) {
        let agora = "em preparo";
        const ver = (linha, texto) => { const botoes = Object.keys(LEVA[agora]); foto(linha, texto, [{ nome: "O pedido", itens: ESTADOS.map((e) => item(e, e === agora ? "aqui" : "", e === agora ? "atual" : "")) }], [conta("Botões na tela", botoes.length ? botoes.join(", ") : "nenhum")]); };
        const faz = (acao, texto) => { const para = LEVA[agora][acao]; if (!para) throw new Error(`${agora} não aceita ${acao}`); agora = para; ver(1, texto); };
        ver(0, "O pedido está em preparo, com dois botões. Depois de enviar, quais aparecem?");
        faz("enviar", "Enviado: quem pediu ainda pode voltar. A chefia pode aprovar ou recusar.");
        faz("recusar", "Recusado. A tela diz o motivo e oferece um caminho só: corrigir.");
        faz("corrigir", "Voltou a em preparo, com tudo o que já estava escrito.");
        faz("enviar", "Enviado de novo.");
        faz("aprovar", "Aprovado: não há mais voltar. A passagem pode estar comprada.");
        faz("cancelar", "Cancelado: nenhum botão. É o fim, e a tela deve dizer isso.");
      },
    },
    volta: {
      titulo: "Ainda pode ser aprovado?",
      codigo: ["começa em aprovado", "quem chega até ele?", "repete até não achar mais"],
      rodar(foto) {
        const chegam = ["aprovado"];
        const ver = (linha, texto, novos = [], acabou = false) => foto(linha, texto, [{ nome: "Estados", itens: ESTADOS.map((e) => item(e, chegam.includes(e) ? "chega" : acabou ? "não chega" : "?", novos.includes(e) ? "atual" : acabou && !chegam.includes(e) ? "marcado" : "")) }], [conta("Chegam a aprovado", `${chegam.length} de ${ESTADOS.length}`)]);
        ver(0, "De quais estados um pedido ainda pode chegar a aprovado? Ande de trás para a frente.", ["aprovado"]);
        const TEXTOS = ["De enviado, num passo só.", "De em preparo, enviando.", "De recusado, corrigindo. E de apagado, voltando: nada se perdeu."];
        for (let i = 0; ; i++) {
          const novos = ESTADOS.filter((e) => !chegam.includes(e) && Object.values(LEVA[e]).some((p) => chegam.includes(p)));
          if (!novos.length) break;
          chegam.push(...novos);
          ver(1, TEXTOS[i], novos);
        }
        ver(2, "Só cancelado ficou de fora. É a única ação que merece uma pergunta antes.", [], true);
      },
    },
    tarde: {
      titulo: "Uma tarde de papel",
      codigo: ["desenhar as folhas", "testar com uma pessoa", "trocar o que travou"],
      rodar(foto) {
        const tempo = { desenhar: 0, testar: 0, trocar: 0 };
        let achados = 0;
        const ver = (linha, texto, qual) => foto(linha, texto, [{ nome: "Minutos gastos", itens: Object.entries(tempo).map(([n, m]) => item(n, `${m} min`, n === qual ? "atual" : "")) }], [conta("Ao todo", `${Object.values(tempo).reduce((a, b) => a + b, 0)} min`), conta("Problemas achados", achados)]);
        const gasta = (linha, qual, minutos, texto, acha = 0) => { tempo[qual] += minutos; achados += acha; ver(linha, texto, qual); };
        ver(0, "Cinco folhas, três pessoas, consertos no meio. Cabe numa tarde? Tempos e achados são inventados.");
        gasta(0, "desenhar", 5 * 3, "Cinco folhas, três minutos cada: 15.");
        gasta(1, "testar", 15, "A primeira pessoa pergunta: “e se eu for para duas cidades?”.", 1);
        gasta(2, "trocar", 2 * 3, "Duas folhas novas, em 6 minutos. Em código, seriam dias.");
        gasta(1, "testar", 15, "A segunda passa dali e trava adiante, no nome de um botão.", 1);
        gasta(2, "trocar", 3, "Uma folha, um nome novo.");
        gasta(1, "testar", 15, "A terceira chega ao fim. Menos de 70 minutos, e dois problemas a menos.");
      },
    },
  });
})();
