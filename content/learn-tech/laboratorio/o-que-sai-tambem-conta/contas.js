// Escapar para o lugar, escapar duas vezes, a resposta que fala demais e a linha falsa. Sem tela, e sem executar nada.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TROCAS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const escapar = (t) => t.replace(/[&<>"']/g, (c) => TROCAS[c]);
  return motor({
    escapar: {
      titulo: "O negrito que vazou",
      codigo: ["pega o recado", "é um dos cinco sinais? troca", "junta na página"],
      rodar(foto) {
        const PARTES = ["<", "b", ">", "gol"];
        const ver = (linha, texto, n, marca, tela, estado) => foto(linha, texto, [{ nome: "O recado, em pedaços", itens: PARTES.map((p, i) => item(p, i < n ? escapar(p) : "", i === marca ? "atual" : "")) }, { nome: "O que a pessoa vê", itens: [item(tela, "", estado)] }], []);
        ver(0, "Um torcedor manda <b>gol. No HTML, <b> liga o negrito. Quem o desliga?", 0, -1, "?", "");
        ver(2, "Sem troca, o navegador obedece, e o resto da página fica em negrito. Podia ser um programa.", 0, -1, "tudo em negrito", "marcado");
        ver(1, "Agora com a troca. O sinal < vira &lt;, que o navegador mostra como a letra <.", 1, 0, "?", "");
        ver(1, "A letra b não é um dos cinco sinais: fica igual. O > vira &gt;.", 3, 2, "?", "");
        ver(2, "Na tela aparece o que a pessoa escreveu, letra por letra. Nada foi apagado, e nada foi obedecido.", 4, -1, "<b>gol", "pronto");
      },
    },
    duas: {
      titulo: "Escapar duas vezes",
      codigo: ["guarda no banco", "escapa ao mostrar", "o navegador desfaz uma troca"],
      rodar(foto) {
        const ver = (linha, texto, banco, html, tela, estado = "") => foto(linha, texto, [{ nome: "O recado D'Ávila & filhos, no caminho", itens: [item("banco", banco, linha === 0 ? "atual" : ""), item("página", html, linha === 1 ? "atual" : ""), item("tela", tela, estado)] }], []);
        ver(0, "Alguém resolveu escapar já ao guardar. Parece mais seguro.", "&amp;", "?", "?");
        ver(1, "A página escapa outra vez, como deve. O & do código também é trocado.", "&amp;", escapar("&amp;"), "?");
        ver(2, "O navegador desfaz uma troca só. A pessoa lê um código no lugar do sinal.", "&amp;", escapar("&amp;"), "&amp;", "marcado");
        ver(0, "O certo: guardar o original. O banco não é uma página.", "&", "?", "?");
        ver(2, "Uma troca na saída, uma volta no navegador. E o e-mail e a planilha continuam lendo o original.", "&", escapar("&"), "&", "pronto");
      },
    },
    resposta: {
      titulo: "A resposta fala demais",
      codigo: ["busca o recado", "manda a linha inteira", "ou monta só o que foi pedido"],
      rodar(foto) {
        const CAMPOS = [["nome", "Lia"], ["recado", "oi, mãe"], ["telefone", "0000-0000"], ["ip", "192.0.2.10"]];
        const ver = (linha, texto, manda, tela) => foto(linha, texto, [{ nome: "A resposta do servidor", itens: CAMPOS.filter(([c]) => manda.includes(c)).map(([c, v]) => item(c, v, ["telefone", "ip"].includes(c) ? "marcado" : linha === 2 ? "pronto" : "")) }, { nome: "O que a tela mostra", itens: tela ? [item("Lia: oi, mãe")] : [] }], [conta("Campos a mais", manda.filter((c) => ["telefone", "ip"].includes(c)).length)]);
        ver(0, "A página do recado precisa de dois campos: o nome e o texto. O banco guarda mais do que isso.", [], false);
        ver(1, "O servidor manda a linha inteira. A tela mostra só dois campos, e parece tudo bem.", ["nome", "recado", "telefone", "ip"], true);
        ver(1, "Mas o telefone chegou ao navegador. Quem abre as ferramentas dele o lê. Esconder na tela não desfaz.", ["nome", "recado", "telefone", "ip"], true);
        ver(2, "Montando campo a campo, sai só o que foi pedido.", ["nome", "recado"], true);
        ver(2, "E, se amanhã a tabela ganhar o CPF, ele não sai sozinho.", ["nome", "recado"], true);
      },
    },
    registro: {
      titulo: "A linha falsa",
      codigo: ["chega um nome com quebra de linha", "escreve como texto", "ou escreve como JSON"],
      rodar(foto) {
        const ver = (linha, texto, linhas, marca = -1) => foto(linha, texto, [{ nome: "O registro, linha por linha", itens: linhas.map((l, i) => item(`linha ${i + 1}`, l, i === marca ? "marcado" : linha === 2 ? "pronto" : "")) }], [conta("Recados de verdade", linhas.length ? 1 : 0), conta("Linhas no registro", linhas.length)]);
        ver(0, "O nome que chegou é “Zé”, uma quebra de linha e “admin entrou”. O que o registro vai mostrar?", []);
        ver(1, "Escrito como texto, a quebra é obedecida. Aparece uma segunda linha.", ["recado de Zé", "admin entrou"], 1);
        ver(1, "Quem lê o registro acredita que o administrador entrou. Ninguém entrou.", ["recado de Zé", "admin entrou"], 1);
        ver(2, "Em JSON, a quebra vira dois sinais escritos, \\n. O nome continua numa linha só.", ["Zé\\nadmin entrou"]);
        ver(2, "A mesma ideia do HTML: o texto é escrito do jeito que aquele lugar lê como texto.", ["Zé\\nadmin entrou"]);
      },
    },
  });
})();
