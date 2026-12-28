// A pasta à vista, a regra num lugar só, a chave que fica no histórico e a conferência antes de publicar. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    pasta: {
      titulo: "O que fica à vista",
      codigo: ["chega um endereço", "procura na pasta publicada", "achou? entrega", "não achou? 404"],
      rodar(foto) {
        const ver = (linha, texto, pedido, dentro, fora, resposta, estado) => foto(linha, texto, [{ nome: "Pasta publicada", itens: dentro.map((n) => item(n, "", n === pedido.slice(1) ? "atual" : "")) }, { nome: "Fora dela", itens: fora.map((n) => item(n)) }, { nome: "A resposta", itens: [item(resposta, "", estado)] }], [conta("Pedido", pedido)]);
        const P = ["index.php", "estilo.css"];
        ver(2, "Alguém pede o estilo. Ele está na pasta publicada: vai.", "/estilo.css", [...P, "mural.db"], [], "200", "pronto");
        ver(2, "Agora pedem o banco. Está na mesma pasta: vai inteiro, com todos os dados.", "/mural.db", [...P, "mural.db"], [], "200: levou o banco", "marcado");
        ver(1, "Tire o banco dali. Só a pasta publico fica à vista.", "/mural.db", P, ["mural.db", "conectar.php"], "?", "");
        ver(3, "O mesmo pedido não acha nada. O programa continua lendo o banco, por dentro.", "/mural.db", P, ["mural.db", "conectar.php"], "404", "pronto");
      },
    },
    regra: {
      titulo: "Uma busca, duas saídas",
      codigo: ["a página tem a sua busca", "a api tem outra busca", "as duas chamam procurar()"],
      rodar(foto) {
        const ver = (linha, texto, a, b, lugares, estado = "") => foto(linha, texto, [{ nome: "Avisos com mais de 90 dias", itens: [item("index.php", a, linha === 0 || linha === 2 ? "atual" : ""), item("api.php", b, estado || (linha === 2 ? "atual" : ""))] }], [conta("Lugares com a regra", lugares)]);
        ver(0, "Regra nova: aviso com mais de 90 dias some. Você muda a busca da página.", "some", "ainda aparece", 1);
        ver(1, "A busca sem recarregar usa a api, que ninguém lembrou de mudar.", "some", "ainda aparece", 1, "marcado");
        ver(1, "Mudar também a api resolve hoje. Na próxima regra, são dois lugares outra vez.", "some", "some", 2);
        ver(2, "Com uma função só, a regra entra nela, e as duas saídas mudam juntas.", "some", "some", 1);
      },
    },
    chave: {
      titulo: "A senha no histórico",
      codigo: ["a senha entra no código", "a linha é apagada", "a senha é trocada", "a nova vem do ambiente"],
      rodar(foto) {
        const ver = (linha, texto, arquivo, historico, vale, estado = "") => foto(linha, texto, [{ nome: "O arquivo de hoje", itens: [item(arquivo, "", linha === 0 || linha === 3 ? "atual" : "")] }, { nome: "O histórico guarda", itens: historico.map((h) => item(h, "", estado)) }], [conta("A senha vista vale?", vale)]);
        ver(0, "Alguém escreve a senha do banco no arquivo e grava uma versão. (A senha é inventada.)", "senha = azul", ["senha = azul"], "sim", "marcado");
        ver(1, "Apagou a linha e gravou de novo. Quem abre a versão antiga ainda lê.", "sem senha", ["senha = azul"], "sim", "marcado");
        ver(2, "Troque a senha no banco. A que está no histórico deixa de abrir a porta.", "sem senha", ["senha = azul"], "não");
        ver(3, "O programa lê a nova do ambiente. O arquivo diz só o nome da configuração.", "getenv('MURAL_BANCO')", ["senha = azul"], "não");
      },
    },
    antes: {
      titulo: "Antes de pôr no ar",
      codigo: ["desliga o JavaScript e procura", "manda um texto com sinais", "derruba o banco", "restaura a cópia"],
      rodar(foto) {
        const NOMES = ["sem JavaScript", "texto com sinais", "banco fora", "cópia restaurada"];
        const ver = (linha, texto, r) => foto(linha, texto, [{ nome: "A conferência", itens: NOMES.map((n, i) => item(n, r[i] ?? "", r[i] === "ok" ? "pronto" : r[i] ? "marcado" : "")) }], [conta("Passaram", `${r.filter((x) => x === "ok").length} de 4`)]);
        ver(0, "Sem JavaScript, o formulário manda a busca ao servidor, e a lista vem.", ["ok"]);
        ver(1, "O aviso com sinais aparece como foi digitado.", ["ok", "ok"]);
        ver(2, "Com o banco fora do ar, a tela mostrou o nome das pastas. Isso é para o registro, e não para a pessoa.", ["ok", "ok", "falhou"]);
        ver(2, "Consertado: a pessoa lê uma frase, e o detalhe vai para o registro.", ["ok", "ok", "ok"]);
        ver(3, "Cópia que ninguém restaurou é esperança. Restaurada uma vez, vale.", ["ok", "ok", "ok", "ok"]);
      },
    },
  });
})();
