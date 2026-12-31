// A tarefa inteira contra a tela, os sinais de uma observação, os minutos de cada parte e quem usa quanto. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toLocaleString("pt-BR");
  const soma = (l) => l.reduce((a, b) => a + b, 0);
  // Os minutos são inventados para o exercício.
  const PARTES = [["saber se pode", 6], ["achar datas e preços", 9], ["preencher", 4], ["acompanhar", 5], ["prestar contas", 6]];
  return motor({
    tarefa: {
      titulo: "O que a tela nova resolve?",
      codigo: ["a tarefa tem cinco partes", "o que o conserto resolve?"],
      rodar(foto) {
        const PROBLEMA = ["mensagem ao chefe", "papel e três sites", "formulário ruim", "“e aí?” duas vezes", "caça aos recibos"];
        const resolvidos = new Set();
        const ver = (linha, texto, novo) => { if (novo !== undefined) resolvidos.add(novo); foto(linha, texto, [{ nome: "As partes da tarefa", itens: PARTES.map(([nome], i) => item(nome, resolvidos.has(i) ? "resolvido" : PROBLEMA[i], i === novo ? "atual" : resolvidos.has(i) ? "pronto" : "")) }], [conta("Problemas de pé", PARTES.length - resolvidos.size)]); };
        ver(0, "Pedir uma viagem tem cinco partes. Vai chegar um formulário lindo. Quantos problemas ele resolve?");
        ver(1, "Um: preencher. Os outros quatro continuam de pé.", 2);
        ver(1, "Mostrar com quem está o pedido acaba com o “e aí?”.", 3);
        ver(1, "Mostrar a regra da viagem no começo poupa a mensagem ao chefe.", 0);
        ver(0, "Três mudanças, e duas partes ainda pedem ajuda. Só olhando a tarefa isso aparece.");
      },
    },
    sinais: {
      titulo: "O que a cena revela",
      codigo: ["o que a pessoa fez?", "o que isso revela?"],
      rodar(foto) {
        const CENAS = [["papel no monitor", "falta informação", "Um papel colado no monitor: uma informação que o sistema não dá."], ["copia e cola", "sistemas sem conversa", "Copia de uma tela para outra: dois sistemas que não se falam."], ["“faço sempre assim”", "defeito contornado", "“Aqui eu sempre faço assim”: um defeito que ela já aprendeu a contornar."], ["liga para o colega", "decisão sem apoio", "Para e pergunta a alguém: uma decisão que a tela não ajuda a tomar."]];
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Cenas", itens: CENAS.map(([nome, revela], i) => item(nome, i < ate ? revela : "?", i === ate - 1 ? "atual" : "")) }], [conta("Cenas explicadas", `${ate} de ${CENAS.length}`)]);
        ver(0, "Meia hora ao lado de quem pede viagens, e quatro cenas. O que cada uma revela?", 0);
        CENAS.forEach((c, i) => ver(1, c[2], i + 1));
      },
    },
    minutos: {
      titulo: "Onde está o tempo?",
      codigo: ["total = soma das partes", "que parte vale encurtar?"],
      rodar(foto) {
        const ver = (linha, texto, muda = {}, sabe = true) => { const agora = PARTES.map(([nome, m]) => [nome, muda[nome] ?? m]); foto(linha, texto, [{ nome: "Minutos de cada parte", itens: agora.map(([nome, m]) => item(nome, `${br(m)} min`, nome in muda ? "atual" : "")) }], [conta("Ao todo", sabe ? `${br(soma(agora.map((p) => p[1])))} min` : "…")]); };
        ver(0, "Estes são os minutos de cada parte, inventados. Quanto leva o pedido inteiro?", {}, false);
        ver(0, "São 30 minutos. Preencher é a menor parte.");
        ver(1, "Formulário duas vezes mais rápido: 28. Dois minutos de ganho.", { preencher: 2 });
        ver(1, "Sem ter de perguntar ao chefe: 24. A tela nem mudou, só mostrou a regra.", { "saber se pode": 0 });
      },
    },
    pessoas: {
      titulo: "Quem usa quanto?",
      codigo: ["pedidos = pessoas × vezes por ano", "que ajuda serve a quem?"],
      rodar(foto) {
        const raros = 100 * 1;
        const frequentes = 2 * 10 * 50;
        const ver = (linha, texto, sabe, atual = "") => foto(linha, texto, [{ nome: "Quem pede", itens: [item("100 pessoas, 1 vez", sabe ? `${br(raros)} pedidos` : "?", atual === "raros" ? "atual" : ""), item("2 pessoas, toda semana", sabe ? `${br(frequentes)} pedidos` : "?", atual === "frequentes" ? "atual" : "")] }], [conta("Pedidos no ano", sabe ? br(raros + frequentes) : "…")]);
        ver(0, "Cem pessoas pedem uma viagem por ano. Duas pedem 10 por semana, em 50 semanas. Quem pesa mais?", false);
        ver(0, "As duas: 1.000 pedidos, contra 100. Dez em cada onze.", true, "frequentes");
        ver(1, "Para elas, um atalho: “repetir este pedido”.", true, "frequentes");
        ver(1, "Mas são 100 pessoas que esquecem tudo de um ano para o outro. Para elas, explicação.", true, "raros");
      },
    },
  });
})();
