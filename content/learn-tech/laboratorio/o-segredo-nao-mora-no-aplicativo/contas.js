// A chave no pacote, cada dado no seu lugar, a rede de estranhos e quem decide. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    chave: {
      titulo: "A chave no pacote",
      codigo: ["a chave vai dentro do app", "alguém abre o pacote", "troca a chave", "o app pede ao seu servidor"],
      rodar(foto) {
        const ver = (linha, texto, app, servidor, estranho, estado = "") => foto(linha, texto, [{ nome: "Dentro do app", itens: [item(app, "", estado)] }, { nome: "No seu servidor", itens: servidor ? [item(servidor, "", linha === 3 ? "pronto" : "")] : [] }], [conta("Um estranho usa a chave?", estranho)]);
        ver(0, "A chave do serviço de mapas vai junto em cada celular. Aqui ela é inventada.", "chave K1", "", "ainda não", "atual");
        ver(1, "Um rapaz abre o pacote e procura por “chave”. Embaralhar só atrasa.", "chave K1", "", "sim", "marcado");
        ver(0, "O Téo apaga a chave da versão nova. Quem copiou ainda a tem, e ela ainda vale.", "nenhuma chave", "", "sim");
        ver(2, "Trocar resolve: a K1 deixa de valer. A K2 não vai para o app.", "nenhuma chave", "chave K2", "não");
        ver(3, "O app pede o mapa ao servidor, e o servidor usa a chave. Limite os pedidos de cada um.", "nenhuma chave", "chave K2", "não");
      },
    },
    lugar: {
      titulo: "Cada coisa no lugar",
      codigo: ["senha: em lugar nenhum", "código de sessão: cofre do sistema", "anotações: banco do app", "tema escuro: chave e valor"],
      rodar(foto) {
        const COISAS = ["senha", "código de sessão", "anotações", "tema escuro"];
        const LUGARES = ["não guarda", "cofre", "banco", "chave e valor"];
        const ver = (linha, texto, certos, fora) => foto(linha, texto, [{ nome: "Onde está", itens: COISAS.map((c, i) => item(c, i < certos ? LUGARES[i] : "chave e valor", i < certos ? (i === linha ? "atual" : "pronto") : i < 2 ? "marcado" : "")) }], [conta("Segredos sem proteção", fora)]);
        ver(3, "Tudo em chave e valor. O AsyncStorage não é cifrado: serve para o tema, e não para segredo.", 0, 2);
        ver(0, "A senha não fica. Ela é trocada por um código de sessão, e o app a esquece.", 1, 1);
        ver(1, "O código de sessão vai para o cofre. Quem o tem entra como a pessoa.", 2, 0);
        ver(2, "As anotações vão para o banco: são muitas, e o app busca nelas. O ninho exato pede mais cuidado.", 3, 0);
      },
    },
    rede: {
      titulo: "O Wi-Fi do quiosque",
      codigo: ["conversa em http://", "conversa em https://", "exceção para tudo", "exceção só para o teste"],
      rodar(foto) {
        const ver = (linha, texto, vai, estranho, estado, le) => foto(linha, texto, [{ nome: "O app envia", itens: [item(vai)] }, { nome: "Quem está na rede vê", itens: [item(estranho, "", estado)] }], [conta("Dá para ler?", le)]);
        ver(0, "O Wi-Fi do quiosque é uma rede de estranhos. Sem HTTPS, o que passa pode ser lido.", "ninho no lago", "ninho no lago", "marcado", "sim");
        ver(1, "Com HTTPS, passa embaralhado. Quem escuta vê que há conversa, e não o que ela diz.", "ninho no lago", "x8#f2…", "pronto", "não");
        ver(2, "O teste falha em http, e alguém libera tudo. A versão publicada já pode falar aberto.", "ninho no lago", "ninho no lago", "marcado", "sim");
        ver(3, "A exceção vale só para o endereço de teste, e só na versão de teste.", "ninho no lago", "x8#f2…", "pronto", "não");
      },
    },
    decide: {
      titulo: "Quem decide?",
      codigo: ["a sessão vale agora?", "a anotação é desta pessoa?", "apaga"],
      rodar(foto) {
        const sessoes = { "s-77": { pessoa: "Bete", vence: 200 }, "s-90": { pessoa: "Iara", vence: 200 } };
        const responde = (sessao, agora) => {
          const s = sessoes[sessao];
          if (!s || s.vence <= agora) return 401;
          return s.pessoa === "Iara" ? 204 : 404;
        };
        const ver = (linha, texto, quem, pedido, resposta) => foto(linha, texto, [{ nome: "O pedido", itens: [item(quem, "", "atual"), item(pedido)] }, { nome: "A garça da Iara", itens: resposta === 204 ? [] : [item("garça")] }], [conta("Resposta", resposta)]);
        ver(0, "O app da Bete nem mostra o botão “apagar”. Mas ela mandou o pedido por fora do app.", "sessão da Bete", "“sou a dona”", "?");
        ver(1, "O servidor ignora o que o pedido afirma. Quem é a dona sai da sessão.", "sessão da Bete", "“sou a dona”", responde("s-77", 100));
        ver(0, "Mais tarde, a sessão venceu. Nem chega a olhar a anotação.", "sessão da Bete", "apagar garça", responde("s-77", 300));
        ver(2, "A Iara apaga a dela: sessão boa, e a anotação é sua.", "sessão da Iara", "apagar garça", responde("s-90", 100));
      },
    },
  });
})();
