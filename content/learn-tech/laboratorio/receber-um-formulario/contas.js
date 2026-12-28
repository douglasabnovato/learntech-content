// Recarregar depois de gravar, juntar os erros, o que vai no endereço e a data que não existe. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    dobro: {
      titulo: "O aviso em dobro",
      codigo: ["POST: grava o aviso", "responde com uma página", "responde 303: vá ao mural", "a pessoa recarrega"],
      rodar(foto) {
        const ver = (linha, texto, ultimo, avisos, estado = "") => foto(linha, texto, [{ nome: "O último pedido", itens: [item(ultimo, "", "atual")] }, { nome: "No mural", itens: Array.from({ length: avisos }, (_, i) => item("Chaves", "", i ? estado : "")) }], [conta("Avisos gravados", avisos)]);
        ver(0, "A pessoa avisa que achou chaves. O servidor grava.", "POST novo.php", 1);
        ver(1, "Ele responde ali mesmo com “obrigado”. O último pedido do navegador ainda é o POST.", "POST novo.php", 1);
        ver(3, "Ela recarrega e confirma o reenvio. O POST vai de novo: as mesmas chaves, duas vezes.", "POST novo.php", 2, "marcado");
        ver(2, "Agora com o 303. Depois de gravar, o navegador é mandado para o mural, e faz um GET.", "GET index.php", 1);
        ver(3, "Ela recarrega à vontade: repete só a leitura. Continua um aviso.", "GET index.php", 1);
      },
    },
    erros: {
      titulo: "Todos os erros juntos",
      codigo: ["confere o nome", "confere o dia", "há erros? 422 e a página volta", "sem erros? grava e 303"],
      rodar(foto) {
        const ver = (linha, texto, nome, dia, erros, resposta) => foto(linha, texto, [{ nome: "O que chegou", itens: [item(nome || "vazio", "nome", linha === 0 ? "atual" : ""), item(dia, "dia", linha === 1 ? "atual" : "")] }, { nome: "A pessoa lê", itens: erros.map((e) => item(e, "", "marcado")) }], [conta("Resposta", resposta)]);
        const A = "Escreva o que você achou.";
        const B = "Escolha o dia no calendário.";
        ver(0, "O nome veio vazio. Anote o erro e continue conferindo: não pare no primeiro.", "", "2026-02-31", [A], "?");
        ver(1, "E 31 de fevereiro não existe. Segundo erro anotado.", "", "2026-02-31", [A, B], "?");
        ver(2, "A página volta com as duas mensagens. A pessoa conserta tudo de uma vez.", "", "2026-02-31", [A, B], "422");
        ver(3, "Consertado: grava uma vez e manda ao mural.", "Chaves", "2026-02-28", [], "303");
      },
    },
    endereco: {
      titulo: "O que vai no endereço",
      codigo: ["method=\"get\": busca", "form sem method: vale GET", "method=\"post\": entrar"],
      rodar(foto) {
        const ver = (linha, texto, endereco, corpo, estado = "") => foto(linha, texto, [{ nome: "O endereço", itens: [item(endereco, "", estado)] }, { nome: "O corpo do pedido", itens: corpo ? [item(corpo)] : [] }], [conta("Senha no endereço", endereco.includes("senha") ? "sim" : "não")]);
        ver(0, "Na busca, ir no endereço é bom: dá para mandar o link a alguém.", "/procurar?q=chaves", "", "pronto");
        ver(1, "Num login sem method, vale GET. A senha vai no endereço e fica no histórico. (A senha é inventada.)", "/entrar?senha=azul", "", "marcado");
        ver(2, "Com POST, ela vai no corpo. Não fica no histórico, mas ainda se lê na aba Rede.", "/entrar", "senha=azul", "pronto");
        ver(2, "Quem protege no caminho é o HTTPS. O POST só muda o lugar.", "https://mural.exemplo/entrar", "senha=azul", "pronto");
      },
    },
    data: {
      titulo: "O dia que não existe",
      codigo: ["lê o texto como data", "escreve a data de volta", "ficou igual? serve"],
      rodar(foto) {
        const ver = (linha, texto, veio, lida, volta, serve = "?") => foto(linha, texto, [{ nome: "A conferência", itens: [item(veio, "o que veio"), item(lida, "a data lida", linha === 0 ? "atual" : ""), item(volta, "escrita de volta", linha === 1 ? "atual" : "")] }], [conta("Serve?", serve)]);
        ver(0, "O texto diz 31 de fevereiro. Em vez de recusar, a leitura passa os dias que sobram para março.", "2026-02-31", "3 de março", "?");
        ver(1, "Escrita de volta no mesmo formato, a data saiu diferente.", "2026-02-31", "3 de março", "2026-03-03");
        ver(2, "Veio 02-31 e voltou 03-03: esse dia não existe. Peça outro.", "2026-02-31", "3 de março", "2026-03-03", "não");
        ver(2, "Já o dia 28 vai e volta igual. Falta só ver se não é no futuro.", "2026-02-28", "28 de fevereiro", "2026-02-28", "sim");
      },
    },
  });
})();
