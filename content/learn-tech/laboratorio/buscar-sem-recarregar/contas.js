// A resposta que chega atrasada, as quatro situações da rede, a espera antes de pedir e o caminho da chave. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    atraso: {
      titulo: "A resposta atrasada",
      codigo: ["cada pedido ganha um número", "a resposta chega", "é o último pedido? desenha", "não é? joga fora"],
      rodar(foto) {
        const ver = (linha, texto, pedidos, tela, estado = "") => foto(linha, texto, [{ nome: "Os pedidos", itens: pedidos.map(([n, d, e = ""]) => item(n, d, e)) }, { nome: "A tela", itens: tela ? [item(tela, "", estado)] : [] }], [conta("Digitado", pedidos.at(-1)[0].replace(/^\d /, ""))]);
        ver(0, "A pessoa digita “ch”. Sai o pedido 1, e a rede está lenta.", [["1 ch", "a caminho", "atual"]], "");
        ver(0, "Ela continua: “chave”. Sai o pedido 2.", [["1 ch", "a caminho"], ["2 chave", "a caminho", "atual"]], "");
        ver(2, "A resposta 2 chega primeiro. É a do último pedido: pode desenhar.", [["1 ch", "a caminho"], ["2 chave", "chegou", "atual"]], "lista de “chave”", "pronto");
        ver(3, "Agora chega a 1, atrasada. Não é a última: vai fora, e a tela não muda.", [["1 ch", "jogada fora", "atual"], ["2 chave", "chegou"]], "lista de “chave”", "pronto");
        ver(1, "Sem os números, a última a chegar venceria: a caixa diria “chave”, e a lista seria a de “ch”.", [["1 ch", "chegou"], ["2 chave", "chegou"]], "lista de “ch”", "marcado");
      },
    },
    quatro: {
      titulo: "As quatro situações",
      codigo: ["esperando", "chegou, com itens", "chegou, vazia", "falhou"],
      rodar(foto) {
        const ver = (linha, texto, veio, tela, estado = "") => foto(linha, texto, [{ nome: "Da rede", itens: [item(veio)] }, { nome: "A pessoa lê", itens: [item(tela, "", estado)] }], [conta("A pessoa sabe o que houve", tela !== "tela em branco" ? "sim" : "não")]);
        ver(0, "O pedido saiu e ainda não voltou. Diga que está procurando, ou a pessoa aperta de novo.", "nada ainda", "Procurando…");
        ver(1, "Voltou com itens. É o caso em que todo mundo pensa.", "200, 2 avisos", "2 avisos com “praça”", "pronto");
        ver(2, "Voltou vazia. Não é erro: conte o que foi procurado.", "200, 0 avisos", "Nada com “bola”.", "pronto");
        ver(3, "O servidor falhou. O fetch não reclama: para ele, 500 também é resposta. Sem conferir o ok, vem confusão.", "500", "tela em branco", "marcado");
        ver(3, "Com o ok conferido, a falha vira uma frase e uma saída.", "500", "Não consegui procurar. Tentar de novo?", "pronto");
      },
    },
    espera: {
      titulo: "Esperar a pessoa parar",
      codigo: ["uma letra: zera o relógio", "300 ms sem letra? pede"],
      rodar(foto) {
        const PALAVRA = [..."guarda"];
        const ver = (linha, texto, n, com) => foto(linha, texto, [{ nome: "As letras", itens: PALAVRA.slice(0, n).map((l, i) => item(l, "", i === n - 1 && !linha ? "atual" : "")) }], [conta("Pedidos sem esperar", n), conta("Pedidos esperando", com)]);
        ver(0, "A primeira letra. Sem espera, já sai um pedido. Com espera, o relógio começa a contar.", 1, 0);
        ver(0, "A segunda chega antes dos 300 milésimos: o relógio volta ao zero.", 2, 0);
        ver(0, "Seis letras seguidas. Quantos pedidos cada jeito fez?", 6, 0);
        ver(1, "Ela parou de digitar. Passam 300 milésimos, e sai um pedido só, com a palavra inteira.", 6, 1);
      },
    },
    chave: {
      titulo: "O caminho da chave",
      codigo: ["a página chama o serviço com a chave", "a página chama o seu servidor", "o servidor põe a chave e chama", "devolve só o que a página usa"],
      rodar(foto) {
        const ver = (linha, texto, naPagina, noServidor, viu) => foto(linha, texto, [{ nome: "Na página", itens: naPagina.map(([n, e = ""]) => item(n, "", e)) }, { nome: "No seu servidor", itens: noServidor.map(([n, e = ""]) => item(n, "", e)) }], [conta("O visitante vê a chave?", viu)]);
        ver(0, "A chave está na página. O visitante abre a aba Rede e copia: ela vai inteira no pedido.", [["busca"], ["chave", "marcado"]], [], "sim");
        ver(1, "Mude o caminho: a página pede as fotos ao seu servidor, sem chave nenhuma.", [["busca", "atual"]], [["chave"]], "não");
        ver(2, "O servidor põe a chave e faz o pedido ao serviço de fotos.", [["busca"]], [["chave", "atual"]], "não");
        ver(3, "Volta só o título e o endereço da foto. A chave e os dados da conta ficam no servidor.", [["busca"], ["título e foto", "pronto"]], [["chave"], ["dados da conta"]], "não");
      },
    },
  });
})();
