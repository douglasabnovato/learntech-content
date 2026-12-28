// O porteiro das regras, a pasta com duas coisas e a chave que vazou. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    porteiro: {
      titulo: "O porteiro das regras",
      codigo: ["quais regras servem ao pedido?", "alguma proíbe: não entra", "alguma permite: entra", "nenhuma serve: não entra"],
      rodar(foto) {
        const REGRAS = [
          { efeito: "permite", quem: "fotógrafo", acao: "ler", onde: "fotos/" },
          { efeito: "permite", quem: "Luzia", acao: "*", onde: "" },
          { efeito: "proíbe", quem: "*", acao: "apagar", onde: "copias/" },
        ];
        const NOMES = ["fotógrafo lê fotos/", "Luzia faz tudo", "ninguém apaga copias/"];
        const serve = (padrao, valor) => padrao === "*" || padrao === valor;
        let [sim, nao] = [0, 0];
        const ver = (linha, texto, p, valem = [], marca = "atual") => foto(linha, texto, [
          { nome: "O pedido", itens: p ? p.map((x) => item(x)) : [] },
          { nome: "As regras", itens: REGRAS.map((r, i) => item(NOMES[i], r.efeito, valem.includes(i) ? marca : "")) },
        ], [conta("Entraram", sim), conta("Barrados", nao)]);
        ver(0, "Três regras na porta. Chegam cinco pedidos. Quais passam?", null);
        const PEDIDOS = [
          [["fotógrafo", "ler", "fotos/leao.jpg"], "A primeira regra é dele, e nenhuma proíbe. Entra."],
          [["fotógrafo", "ler", "listas/convidados.csv"], "Não há regra para ele nas listas. Sem regra, a resposta é não."],
          [["fotógrafo", "apagar", "fotos/leao.jpg"], "Ele pode ler as fotos. Apagar é outra coisa, e nenhuma regra permite."],
          [["Luzia", "ler", "listas/convidados.csv"], "A segunda regra deixa a Luzia fazer tudo. Entra."],
          [["Luzia", "apagar", "copias/maio.zip"], "Uma regra permite tudo, e outra proíbe apagar cópias. A que proíbe vence."],
        ];
        for (const [p, frase] of PEDIDOS) {
          const valem = REGRAS.map((_, i) => i).filter((i) => serve(REGRAS[i].quem, p[0]) && serve(REGRAS[i].acao, p[1]) && p[2].startsWith(REGRAS[i].onde));
          ver(0, `${p[0] === "Luzia" ? "A Luzia" : "O fotógrafo"} quer ${p[1]} ${p[2]}. ${valem.length === 0 ? "Nenhuma regra serve." : valem.length === 1 ? "Uma regra serve." : "Duas regras servem."}`, p, valem);
          const proibe = valem.filter((i) => REGRAS[i].efeito === "proíbe");
          const passa = !proibe.length && valem.length > 0;
          if (passa) sim++; else nao++;
          ver(proibe.length ? 1 : passa ? 2 : 3, frase, p, proibe.length ? proibe : valem, passa ? "pronto" : "marcado");
        }
      },
    },
    pasta: {
      titulo: "Duas coisas, uma pasta",
      codigo: ["quem entra em cada pasta?", "fecha primeiro", "separa por quem pode ver", "abre só o que precisa", "testa o não"],
      rodar(foto) {
        const ver = (linha, texto, pastas, lista, atual = -1, marca = "atual") => foto(linha, texto, [{ nome: "As pastas do circo", itens: pastas.map(([n, d], i) => item(n, d, i === atual || atual === "todas" ? marca : "")) }], [conta("Quem lê a lista?", lista)]);
        ver(0, "Uma pasta guarda as fotos e a lista de convidados. O fotógrafo precisa das fotos.", [["estreia/", "só a Luzia"]], "a Luzia");
        ver(0, "A Luzia marca a pasta como pública. As fotos abrem. A lista também, com telefone e tudo.", [["estreia/", "todo mundo"]], "todo mundo", 0, "marcado");
        ver(0, "“Mas o endereço é difícil de adivinhar.” Endereço vaza em histórico e em mensagem. Público é público.", [["estreia/", "todo mundo"]], "todo mundo", 0, "marcado");
        ver(1, "Primeiro, fechar. A pasta volta a ser só da Luzia.", [["estreia/", "só a Luzia"]], "a Luzia", 0);
        ver(2, "Depois, separar: fotos de um lado, listas do outro.", [["fotos/", "só a Luzia"], ["listas/", "só a Luzia"]], "a Luzia", "todas");
        ver(3, "O fotógrafo ganha acesso no nome dele: só ler, só nas fotos, só até sexta.", [["fotos/", "Luzia e fotógrafo"], ["listas/", "só a Luzia"]], "a Luzia", 0);
        ver(4, "Falta testar o não: entrar como o fotógrafo e pedir a lista. A resposta foi não, como devia.", [["fotos/", "Luzia e fotógrafo"], ["listas/", "só a Luzia"]], "a Luzia", 1, "pronto");
      },
    },
    chave: {
      titulo: "A chave vazou",
      codigo: ["a chave foi parar no repositório", "apagar o arquivo", "criar outra chave", "desativar a que vazou", "ler o registro"],
      rodar(foto) {
        const ver = (linha, texto, velha, nova, historico, entra, atual = "", marca = "atual") => foto(linha, texto, [
          { nome: "As chaves do programa", itens: [item("chave velha", velha, atual === "velha" ? marca : ""), item("chave nova", nova, atual === "nova" ? marca : "")] },
          { nome: "O repositório", itens: [item("arquivo", historico[0], atual === "repo" ? marca : ""), item("histórico", historico[1], atual === "hist" ? marca : "")] },
        ], [conta("A chave copiada abre?", entra)]);
        ver(0, "A chave do programa foi parar no repositório público. Já faz cinco minutos.", "ativa", "não existe", ["com a chave", "com a chave"], "sim", "repo", "marcado");
        ver(1, "O primeiro impulso é apagar o arquivo. Resolve?", "ativa", "não existe", ["apagado", "com a chave"], "sim", "repo");
        ver(1, "Não. O histórico guarda, e alguém já pode ter copiado. A chave ainda abre a porta.", "ativa", "não existe", ["apagado", "com a chave"], "sim", "hist", "marcado");
        ver(2, "Cria outra chave e põe no programa, desta vez fora do código.", "ativa", "ativa", ["apagado", "com a chave"], "sim", "nova");
        ver(3, "Agora sim: desativa a que vazou. Com ela, ninguém entra mais.", "desativada", "ativa", ["apagado", "com a chave"], "não", "velha", "pronto");
        ver(4, "Falta ler o registro: alguém usou a chave velha nesses minutos? Se usou, procure o que essa pessoa criou.", "desativada", "ativa", ["apagado", "com a chave"], "não");
        ver(4, "Melhor ainda é uma credencial que vence sozinha. Roubada hoje, amanhã já não vale.", "desativada", "vence em 1 hora", ["apagado", "com a chave"], "não", "nova");
      },
    },
  });
})();
