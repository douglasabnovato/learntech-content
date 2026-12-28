// O verificador e a pessoa, o conserto na peça, a corrente do mapa e os caminhos para confirmar. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LINHAS = [["foto", '<img src="posto.jpg">'], ["mapa", '<img src="mapa.png" alt="mapa.png">'], ["nome", '<input id="nome" placeholder="Nome">'], ["enviar", '<div onclick="enviar()">Enviar</div>'], ["ajuda", '<a href="/ajuda">clique aqui</a>']];
  // Um verificador pequeno: só vê o que falta escrito no código.
  const REGRAS = [["sem alt", (l) => l.startsWith("<img") && !l.includes("alt=")], ["sem nome", (l) => l.startsWith("<input") && !l.includes("aria-label")], ["não é botão", (l) => l.startsWith("<div") && l.includes("onclick")]];
  const achou = (l) => REGRAS.find(([, regra]) => regra(l))?.[0] ?? "";
  return motor({
    verificar: {
      titulo: "O que ele não vê",
      codigo: ["falta o alt?", "falta o nome do campo?", "um div faz papel de botão?", "a pessoa lê o que está escrito"],
      rodar(foto) {
        const ver = (linha, texto, ate, pessoa) => {
          const defeitos = LINHAS.map(([, l]) => achou(l)).map((d) => (REGRAS.findIndex(([n]) => n === d) < ate ? d : ""));
          const lidos = LINHAS.map(([n], i) => defeitos[i] || (pessoa && n === "mapa" ? "alt não explica" : pessoa && n === "ajuda" ? "aonde vai?" : ""));
          foto(linha, texto, [{ nome: "Cinco pedaços da página", itens: LINHAS.map(([n], i) => item(n, lidos[i] || "sem aviso", lidos[i] ? "marcado" : "")) }], [conta("Defeitos achados", lidos.filter(Boolean).length)]);
        };
        ver(0, "O programa procura imagem sem descrição. Acha a foto.", 1, false);
        ver(1, "O campo tem só um texto de exemplo, que some ao digitar. Falta o nome.", 2, false);
        ver(2, "Um pedaço qualquer da página finge ser botão. O teclado não chega nele.", 3, false);
        ver(3, "A pessoa acha mais dois. O mapa se descreve como “mapa.png”, e o link não diz aonde vai.", 3, true);
      },
    },
    peca: {
      titulo: "Tela por tela ou na peça?",
      codigo: ["4 erros em 35 telas", "conserta uma tela", "conserta a peça que todas usam"],
      rodar(foto) {
        const ERROS = ["cor do botão", "campo sem nome", "div no botão", "janela presa"];
        const ver = (linha, texto, restam, consertos, estado) => foto(linha, texto, [{ nome: "Os quatro erros", itens: ERROS.map((n, i) => item(n, restam[i] ? `em ${restam[i]} telas` : "resolvido", restam[i] ? estado : "pronto")) }], [conta("Defeitos", restam.reduce((a, b) => a + b)), conta("Consertos feitos", consertos)]);
        ver(0, "O relatório mostra 140 defeitos. São quatro, repetidos em 35 telas.", [35, 35, 35, 35], 0, "marcado");
        ver(1, "Tela por tela: quatro consertos arrumam a primeira. Faltam 34 telas.", [34, 34, 34, 34], 4, "marcado");
        ver(1, "Depois de 40 consertos, ainda há 100 defeitos. E uma tela nova nasce com quatro.", [25, 25, 25, 25], 40, "marcado");
        ver(2, "Agora, na peça comum: um conserto na cor do botão tira 35 defeitos.", [0, 35, 35, 35], 1, "marcado");
        ver(2, "Com quatro consertos, zero. E a próxima tela já nasce certa.", [0, 0, 0, 0], 4, "marcado");
      },
    },
    corrente: {
      titulo: "O mapa que não chega",
      codigo: ["quem faz escreve a descrição", "a ferramenta de escrever guarda", "o navegador entrega", "o leitor de tela fala"],
      rodar(foto) {
        const PECAS = ["quem faz", "ferramenta", "navegador", "leitor", "pessoa"];
        const ver = (linha, texto, ate, quebra, chegou) => foto(linha, texto, [{ nome: "A corrente", itens: PECAS.map((n, i) => item(n, i === quebra ? "parou aqui" : i < ate ? "passou" : "espera", i === quebra ? "marcado" : i < ate ? "pronto" : "")) }], [conta("O mapa chegou?", chegou)]);
        ver(0, "A equipe foi treinada, e escreveu uma boa descrição do mapa.", 1, -1, "ainda não");
        ver(1, "O editor de notícias não tem lugar para a descrição. O texto se perde ali.", 1, 1, "não");
        ver(1, "Com o campo novo no editor, ele guarda. Outro treinamento não teria resolvido.", 2, -1, "ainda não");
        ver(2, "O navegador entrega o texto a quem pede.", 3, -1, "ainda não");
        ver(3, "O leitor fala, e a pessoa sabe onde fica o posto. Sem o campo no editor, não saberia.", 5, -1, "sim");
      },
    },
    confirmar: {
      titulo: "Ligue para confirmar",
      codigo: ["um caminho só", "quem fica de fora?", "um segundo caminho", "a regra também muda"],
      rodar(foto) {
        const PESSOAS = [["não ouve", ["mensagem", "balcão"]], ["sem crédito", ["mensagem", "balcão"]], ["não lê bem", ["ligação", "balcão"]], ["no trabalho às 8h", ["mensagem"]], ["só vai com a filha", ["mensagem pela filha"]]];
        const ver = (linha, texto, caminhos) => {
          const passa = PESSOAS.map(([, c]) => c.some((x) => caminhos.includes(x)));
          foto(linha, texto, [{ nome: "Os caminhos", itens: caminhos.map((c) => item(c)) }, { nome: "Quem consegue confirmar", itens: PESSOAS.map(([n], i) => item(n, passa[i] ? "confirma" : "barreira", passa[i] ? "pronto" : "marcado")) }], [conta("Confirmam", `${passa.filter(Boolean).length} de 5`)]);
        };
        ver(0, "A consulta só vale depois de uma ligação, entre 8h e 9h.", ["ligação"]);
        ver(1, "Quatro das cinco param aqui. A barreira está no aviso, e não nas pessoas.", ["ligação"]);
        ver(2, "Com mensagem, três das quatro passam. Nada mudou nelas: mudou o caminho.", ["ligação", "mensagem"]);
        ver(3, "A quinta precisava de uma regra nova: a filha pode confirmar por ela, se ela quiser.", ["ligação", "mensagem", "mensagem pela filha"]);
      },
    },
  });
})();
