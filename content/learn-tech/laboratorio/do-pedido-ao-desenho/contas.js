// A regra que não conhece o banco, a troca da guarda, a seta que sobe e três mudanças. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const criarAgenda = (guarda, limite) => ({
    marcar(dia, bicicleta) {
      if (guarda.listar().filter((c) => c.dia === dia).length >= limite) return "dia cheio";
      guarda.gravar({ dia, bicicleta });
      return "marcado";
    },
  });
  const memoria = () => {
    const lista = [];
    return { listar: () => lista, gravar: (c) => lista.push(c) };
  };
  const NIVEL = { tela: 4, aplicação: 3, regras: 2, serviços: 1 };
  const sobe = ([de, para]) => NIVEL[de] < NIVEL[para];
  return motor({
    regra: {
      titulo: "A regra e a guarda",
      codigo: ["a tela pede: marcar", "a regra lê o que está guardado", "tem vaga: manda gravar", "cheio: recusa"],
      rodar(foto) {
        const guarda = memoria();
        const agenda = criarAgenda(guarda, 2);
        const ver = (linha, texto, pedido, resposta, estado = "") => foto(linha, texto, [{ nome: "Guardado", itens: guarda.listar().map((c) => item(c.bicicleta, c.dia)) }, { nome: "A regra", itens: [item(pedido, resposta || "sábado", resposta ? estado : "atual")] }], [conta("No sábado", `${guarda.listar().length} de 2`)]);
        ver(0, "No teste, o limite é 2 e a guarda é uma lista na memória. Chega a azul.", "azul", "");
        ver(2, "Havia vaga. A regra manda gravar, sem saber onde.", "azul", agenda.marcar("sábado", "azul"), "pronto");
        ver(2, "A vermelha também cabe.", "vermelha", agenda.marcar("sábado", "vermelha"), "pronto");
        ver(1, "Chega a verde. A regra lê a guarda e conta duas.", "verde", "");
        ver(3, "O limite chegou: a verde é recusada, e nada é gravado.", "verde", agenda.marcar("sábado", "verde"), "marcado");
      },
    },
    troca: {
      titulo: "Trocar a guarda",
      codigo: ["guarda na memória", "a mesma regra, outra guarda", "a tela grava direto"],
      rodar(foto) {
        const ver = (linha, texto, pecas, mexer) => foto(linha, texto, [{ nome: "As peças", itens: pecas.map(([n, d, e]) => item(n, d, e)) }], [conta("Peças mexidas agora", mexer)]);
        ver(0, "No teste, a guarda é uma lista. Rápido, e sem banco.", [["tela", "pede", ""], ["regra", "decide", ""], ["memória", "guarda", "atual"]], 0);
        ver(1, "Na oficina, entra um arquivo com as mesmas duas funções. Só esta peça é nova.", [["tela", "igual", "pronto"], ["regra", "igual", "pronto"], ["arquivo", "guarda", "atual"]], 1);
        ver(2, "Agora, alguém fez a tela gravar no arquivo direto, “só desta vez”. O limite foi pulado.", [["tela", "grava direto", "marcado"], ["regra", "pulada", "marcado"], ["arquivo", "guarda", ""]], 1);
        ver(2, "Um ano depois, o arquivo vira banco. Mexe-se em duas peças, e não em uma.", [["tela", "refeita", "marcado"], ["regra", "igual", "pronto"], ["banco", "novo", "atual"]], 2);
      },
    },
    setas: {
      titulo: "A seta que sobe",
      codigo: ["quem usa quem?", "a seta desce: certo", "a seta sobe: inverta"],
      rodar(foto) {
        const vistas = [];
        const ver = (linha, texto, estado = "") => foto(linha, texto, [{ nome: "As camadas, de cima para baixo", itens: Object.keys(NIVEL).map((n) => item(n)) }, { nome: "Quem usa quem", itens: vistas.map(([a, b], i) => item(a, `usa ${b}`, i === vistas.length - 1 ? estado : sobe([a, b]) ? "marcado" : "pronto")) }], [conta("Setas para cima", vistas.filter(sobe).length)]);
        ver(0, "Quatro camadas. Quem está em cima conhece quem está embaixo.");
        vistas.push(["tela", "aplicação"]);
        ver(1, "A tela chama a aplicação. A seta desce.", "pronto");
        vistas.push(["aplicação", "regras"]);
        ver(1, "A aplicação chama as regras. Desce também.", "pronto");
        vistas.push(["regras", "tela"]);
        ver(2, "A regra chama a tela para mostrar um aviso. Agora ela não roda sem tela, nem no teste.", "marcado");
        vistas.pop();
        ver(2, "O conserto: a regra devolve uma resposta, e a tela decide como mostrar.", "pronto");
      },
    },
    mudar: {
      titulo: "Três mudanças prováveis",
      codigo: ["a cor da tela", "o limite por dia", "o banco"],
      rodar(foto) {
        const ver = (linha, texto, junto, toca) => foto(linha, texto, [{ nome: "O que se abre para mudar", itens: junto ? [item("tudo.js", "tela, regra e banco", "marcado")] : ["tela", "regra", "guarda"].map((n, i) => item(n, "", i === toca ? "atual" : "")) }], [conta("Assuntos que podem quebrar", junto ? 3 : 1)]);
        ver(0, "Tudo num arquivo só. Mudar a cor abre também a regra e o banco.", true);
        ver(1, "Mudar o limite, a mesma coisa: um erro de digitação pode quebrar os três.", true);
        ver(0, "Separado por assunto: a cor mexe só na tela.", false, 0);
        ver(1, "O limite mexe só na regra.", false, 1);
        ver(2, "O banco mexe só na guarda. Cada mudança tem um lugar.", false, 2);
      },
    },
  });
})();
