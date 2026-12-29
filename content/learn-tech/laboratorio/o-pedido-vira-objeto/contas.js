// Desfazer e refazer, a foto lacrada e o conserto de mão em mão. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const linha3 = (casas) => casas.map((c) => c || "·").join(" ");
  return motor({
    desfazer: {
      titulo: "Desfaz, desfaz!",
      codigo: ["execute: faça, guarde e limpe o refazer", "desfaça: tire o último e volte", "refaça: pegue o desfeito e faça de novo"],
      rodar(foto) {
        const situacao = { urso: "emprestado", pipa: "emprestado" }, feitos = [], desfeitos = [];
        const baixa = (nome) => { let antes; return { nome, fazer() { antes = situacao[nome]; situacao[nome] = "prateleira"; }, desfazer() { situacao[nome] = antes; } }; };
        const pilha = (l) => (l.length ? l.map((c, i) => item(`baixa: ${c.nome}`, "", i === l.length - 1 ? "pronto" : "")) : [item("vazio")]);
        const ver = (linha, texto, quem) => foto(linha, texto, [
          { nome: "Os brinquedos", itens: Object.keys(situacao).map((n) => item(n, situacao[n], n === quem ? "atual" : "")) },
          { nome: "Dá para desfazer", itens: pilha(feitos) },
          { nome: "Dá para refazer", itens: pilha(desfeitos) },
        ], [conta("Ações guardadas", feitos.length + desfeitos.length)]);
        const executar = (c) => { c.fazer(); feitos.push(c); desfeitos.length = 0; };
        ver(0, "Os dois estão emprestados. Nenhuma ação foi guardada ainda.", "");
        executar(baixa("pipa")); ver(0, "Baixa da pipa. A ação virou objeto e ficou guardada.", "pipa");
        let c = feitos.pop(); c.desfazer(); desfeitos.push(c); ver(1, "Era o brinquedo errado. A ação sabe voltar: a pipa está emprestada de novo.", "pipa");
        c = desfeitos.pop(); c.fazer(); feitos.push(c); ver(2, "Refazer repete a mesma ação, sem ninguém digitar outra vez.", "pipa");
        c = feitos.pop(); c.desfazer(); desfeitos.push(c); ver(1, "Desfeito de novo. A baixa da pipa espera no refazer.", "pipa");
        executar(baixa("urso")); ver(0, "Ação nova: baixa do urso. O refazer foi esvaziado, porque a pipa já não combina.", "urso");
      },
    },
    foto: {
      titulo: "A foto lacrada",
      codigo: ["jogue no tabuleiro", "tire uma foto: copie as casas", "peça para voltar à foto"],
      rodar(foto) {
        let casas = ["", "", ""], guardada = null;
        const ver = (linha, texto, nova, estado = "atual") => foto(linha, texto, [
          { nome: "O tabuleiro", itens: casas.map((c, i) => item(c || "·", `casa ${i + 1}`, nova.includes(i) ? estado : "")) },
          { nome: "A foto", itens: [item(guardada ? "lacrada" : "não tirada", "", linha === 1 ? "atual" : "")] },
        ], [conta("Quem segura a foto pode", guardada ? "só voltar" : "nada"), conta("Tabuleiro", linha3(casas))]);
        casas[0] = "X"; ver(0, "Primeira jogada: X na casa 1.", [0]);
        guardada = [...casas]; ver(1, "Foto tirada. Por fora, ninguém lê nem muda o que há nela.", []);
        casas[1] = "O"; casas[2] = "X"; ver(0, "Mais duas jogadas. A foto não mudou, porque é uma cópia.", [1, 2]);
        casas = [...guardada]; ver(2, "O tabuleiro abriu a própria foto e voltou. As duas jogadas saíram.", [0, 1, 2], "pronto");
      },
    },
    cadeia: {
      titulo: "De mão em mão",
      codigo: ["chegou um brinquedo com defeito", "sabe consertar? resolva e pare", "não sabe: passe adiante", "acabou a fila: diga que ninguém conserta"],
      rodar(foto) {
        const ELOS = [["Davi", ["descolado"]], ["Seu Olavo", ["rasgado", "sem olho"]], ["oficina", ["motor"]]];
        const ver = (linha, texto, k, estado, defeito, resposta) => foto(linha, texto, [{ nome: "A fila do conserto", itens: ELOS.map(([n, sabe], i) => item(n, sabe.join(", "), i === k ? estado : "")) }], [conta("Defeito", defeito), conta("Resposta", resposta)]);
        ver(0, "Quem entrega o brinquedo não precisa saber quem resolve.", -1, "", "sem olho", "…");
        const levar = (defeito, textos) => {
          for (const [k, [nome, sabe]] of ELOS.entries()) {
            const resolve = sabe.includes(defeito);
            ver(resolve ? 1 : 2, textos[k], k, resolve ? "pronto" : "atual", defeito, resolve ? nome : "…");
            if (resolve) return;
          }
          ver(3, textos.at(-1), -1, "", defeito, "ninguém conserta");
        };
        levar("sem olho", ["Davi resolve o que é de cola. Passa adiante.", "Seu Olavo costura. O pedido para aqui, e a oficina nem fica sabendo."]);
        levar("derretido", ["Outro brinquedo, derretido. Davi passa adiante.", "Seu Olavo também não resolve.", "A oficina só troca motor. É a última da fila.", "A fila acabou. Uma resposta clara é melhor do que silêncio."]);
      },
    },
  });
})();
