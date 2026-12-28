// A mesma notícia para três leitores, a palavra que liga, o que se pede de verdade e o convite completo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    noticia: {
      titulo: "A mesma notícia",
      codigo: ["o que aconteceu", "o público: vai ter filme?", "a diretoria: o que decidir?", "a oficina: o que fazer?", "alguém ficou sem saber?"],
      rodar(foto) {
        const FATOS = [["o projetor quebrou", [1, 2, 3]], ["liga e apaga em 2 minutos", [3]], ["o conserto custa 800", [2, 3]], ["há 500 em caixa", [2]], ["volta prevista: dia 26", [1]]];
        const TEXTOS = ["Cinco fatos. Quem precisa de quais? Diga antes de avançar.", "Ao público: “O projetor quebrou. Nesta quinta não há sessão; a volta está prevista para o dia 26.”", "À diretoria: “O projetor quebrou. O conserto custa 800, e temos 500. Proponho um bazar. De acordo?”", "À oficina: “O projetor liga e apaga em 2 minutos. Se aprovarem os 800, quando fica pronto?”", "Nada foi inventado. E o que se cortou para um foi dito a quem precisava."];
        TEXTOS.forEach((texto, n) => foto(n, texto, [{ nome: "Os fatos", itens: FATOS.map(([f, quem]) => item(f, "", n === 4 ? "pronto" : quem.includes(n) ? "atual" : "")) }], [conta(n === 4 ? "Fatos ditos a alguém" : "Fatos nesta mensagem", n === 4 ? FATOS.filter(([, q]) => q.length).length : FATOS.filter(([, q]) => q.includes(n)).length)]));
      },
    },
    ligar: {
      titulo: "A palavra que liga",
      codigo: ["“e”: soma", "“mas”: contraria o esperado", "“portanto”: consequência", "“embora”: não impediu"],
      rodar(foto) {
        const ver = (linha, texto, palavra, a, b, diz, estado) => foto(linha, texto, [{ nome: "A frase", itens: [item(a, ""), item(palavra, "a ligação", estado), item(b, "")] }], [conta("O que a ligação diz", diz)]);
        ver(0, "Duas qualidades, lado a lado.", "e", "ele é novo", "é bom", "as duas coisas valem", "atual");
        ver(1, "Mudou só uma palavra. Agora parece que os novos não costumam ser bons.", "mas", "ele é novo", "é bom", "é uma surpresa", "atual");
        ver(2, "As palavras estão certas, e a ideia não anda. Chuva não faz sessão boa.", "portanto", "choveu", "a sessão foi ótima", "a chuva causou isso", "marcado");
        ver(3, "Com “embora”, a chuva atrapalharia, e não atrapalhou. (Aqui, “choveu” vira “tenha chovido”.)", "embora", "a sessão foi ótima", "tenha chovido", "a chuva não impediu", "pronto");
      },
    },
    pedido: {
      titulo: "O que se pede de verdade?",
      codigo: ["o que as palavras dizem", "quem disse, onde e para quê", "responda ao que se quer"],
      rodar(foto) {
        const ver = (linha, texto, frase, onde, provavel, resposta, estado) => foto(linha, texto, [{ nome: "A frase", itens: [item(frase, onde, "atual")] }, { nome: "O que se quer", itens: ["informar", "pedir a janela aberta", "reclamar"].map((q) => item(q, "", q === provavel ? "atual" : "")) }, { nome: "A resposta", itens: resposta ? [item(resposta, "", estado)] : [] }], [conta("O mais provável", provavel || "não dá para saber")]);
        ver(0, "Só com as palavras, cabem três leituras.", "“Está calor aqui”", "sem situação", "", "", "");
        ver(1, "Quem diz está longe da janela e olha para você, que está ao lado dela.", "“Está calor aqui”", "olhando para a janela", "pedir a janela aberta", "", "");
        ver(2, "“Está mesmo” responde às palavras. A pessoa continua com calor.", "“Está calor aqui”", "olhando para a janela", "pedir a janela aberta", "“está mesmo”", "marcado");
        ver(2, "Esta responde ao pedido. E, como é uma pergunta, deixa a pessoa corrigir.", "“Está calor aqui”", "olhando para a janela", "pedir a janela aberta", "“quer que eu abra?”", "pronto");
      },
    },
    convite: {
      titulo: "O que falta no convite?",
      codigo: ["o quê", "quando", "onde", "quanto custa", "dá para eu ir?"],
      rodar(foto) {
        const PARTES = [["Um filme de detetive", "o quê"], ["quinta, dia 12, às 19h", "quando"], ["salão da praça", "onde"], ["de graça", "quanto custa"], ["rampa e filme com legenda", "acesso"]];
        const TEXTOS = ["“Venha ao nosso cinema!” Com o filme, já dá vontade. Falta quase tudo.", "O dia da semana e o número. Quem lê uma semana depois não se engana.", "Quem mora no bairro talvez saiba. O convite é também para quem não sabe.", "Sem isso, alguém deixa de ir por achar que é caro.", "Sem isso, quem usa cadeira de rodas ou não ouve precisa perguntar. Muita gente desiste."];
        TEXTOS.forEach((texto, n) => foto(n, texto, [{ nome: "O convite", itens: PARTES.slice(0, n + 1).map(([p, d], i) => item(p, d, i === n ? "atual" : "")) }, { nome: "Ainda falta", itens: PARTES.slice(n + 1).map(([, d]) => item(d, "", "marcado")) }], [conta("Falta dizer", PARTES.length - n - 1)]));
      },
    },
  });
})();
