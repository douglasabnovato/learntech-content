// O tamanho em que se acreditou, o conserto, a falha aberta e a pergunta que separa defeito de porta. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const MEMORIA = [["oi", "a palavra"], ["recado da Lia", "de outra pessoa"], ["senha do painel", "da rádio"]];
  return motor({
    eco: {
      titulo: "O pedido que pede demais",
      codigo: ["chega uma palavra e um tamanho", "devolve esse tanto da memória"],
      rodar(foto) {
        const ver = (linha, texto, pedido, saem) => foto(linha, texto, [
          { nome: "O pedido", itens: pedido ? [item("palavra", "oi"), item("tamanho", pedido, pedido === "2" ? "" : "marcado")] : [] },
          { nome: "A memória do servidor", itens: MEMORIA.map(([n, d], i) => item(n, d, i < saem ? (i ? "marcado" : "pronto") : "")) },
        ], [conta("Saiu", saem === 0 ? "nada" : saem === 1 ? "só a palavra" : "a palavra e mais")]);
        ver(0, "O site tem um teste de conexão: devolve a palavra que recebeu. Na memória, ela fica ao lado de outras coisas.", "", 0);
        ver(0, "Um pedido honesto: a palavra é “oi”, e o tamanho é 2.", "2", 0);
        ver(1, "Voltam duas letras. Quem fala a verdade nunca vê o defeito, e todos os testes passam.", "2", 1);
        ver(0, "Outro pedido, com a mesma palavra. Só que agora ele diz que o tamanho é 47.", "47", 0);
        ver(1, "O servidor acredita e devolve 47 letras: a palavra, o recado da Lia e o começo da linha da senha.", "47", 3);
      },
    },
    conserto: {
      titulo: "Comparar antes",
      codigo: ["conta as letras que chegaram", "o tamanho dito é esse número?", "sim: devolve", "não: recusa"],
      rodar(foto) {
        const ver = (linha, texto, dito, resposta = "?", estado = "") => foto(linha, texto, [
          { nome: "O pedido", itens: [item("palavra", "oi"), item("tamanho dito", dito)] },
          { nome: "O servidor", itens: [item("contou", linha ? "2" : "?", linha === 1 ? "atual" : ""), item("resposta", resposta, estado)] },
        ], []);
        ver(0, "O conserto não procura ataque. Ele compara o que foi dito com o que chegou.", "2");
        ver(2, "Dito 2, contado 2: devolve.", "2", "oi", "pronto");
        ver(3, "Dito 47, contado 2: recusa. Não importa se foi erro ou maldade.", "47", "recusado", "marcado");
        ver(3, "Dito −1: recusa também. Um teste só com o pedido honesto nunca olharia este caso.", "−1", "recusado", "marcado");
      },
    },
    falha: {
      titulo: "Para que lado cai?",
      codigo: ["pergunta ao banco: pode?", "o banco respondeu", "o banco caiu: e agora?"],
      rodar(foto) {
        const ver = (linha, texto, banco, aberta, fechada, ruim = false) => foto(linha, texto, [
          { nome: "O banco diz", itens: [item(banco, "", banco === "fora do ar" ? "marcado" : "")] },
          { nome: "Quem tenta entrar no painel", itens: [item("versão aberta", aberta, ruim ? "marcado" : ""), item("versão fechada", fechada, fechada === "não entra" && ruim ? "pronto" : "")] },
        ], []);
        ver(0, "Duas versões da mesma conferência. Uma pessoa sem permissão tenta abrir o painel.", "?", "?", "?");
        ver(1, "Com o banco no ar, as duas dizem não. Nos testes, parecem iguais.", "não pode", "não entra", "não entra");
        ver(2, "O banco cai. A versão aberta pensa “não vamos travar ninguém” e deixa entrar.", "fora do ar", "entra", "?", true);
        ver(2, "A versão fechada responde não. Na dúvida, ninguém vira administrador.", "fora do ar", "entra", "não entra", true);
        ver(2, "Há exceção: a saída de incêndio falha aberta, porque ali o pior é prender gente. Decida pelo dano.", "fora do ar", "entra", "não entra", true);
      },
    },
    porta: {
      titulo: "Só defeito, ou porta?",
      codigo: ["alguém consegue provocar?", "a pessoa ganha o quê?", "nada: defeito; algo: vulnerabilidade"],
      rodar(foto) {
        const CASOS = [["relógio atrasado", "nada", "defeito"], ["recado por número", "lê o dos outros", "porta"], ["voto apertado rápido", "muda o resultado", "porta"], ["senha de fábrica", "entra no painel", "porta"]];
        const ver = (linha, texto, n, atual = -1) => foto(linha, texto, [{ nome: "O que a pessoa ganha", itens: CASOS.map(([c, g], i) => item(c, i < n ? g : "?", i === atual ? "atual" : i < n ? (CASOS[i][2] === "porta" ? "marcado" : "pronto") : "")) }], [conta("Vulnerabilidades", CASOS.slice(0, n).filter((c) => c[2] === "porta").length)]);
        ver(1, "Quatro problemas do site da rádio. A pergunta não é “está errado?”, e sim “quem ganha o quê?”.", 0);
        ver(2, "O relógio atrasa um minuto. Incomoda, e ninguém ganha nada: é só defeito.", 1, 0);
        ver(1, "Trocar um número no endereço mostra recados que ainda não foram ao ar. Alguém lê o que não devia.", 2, 1);
        ver(1, "Quem aperta rápido vota duas vezes. Alguém muda o resultado: também é porta.", 3, 2);
        ver(1, "A senha de fábrica continua valendo. Aqui não há linha errada: a porta está na configuração.", 4, 3);
      },
    },
  });
})();
