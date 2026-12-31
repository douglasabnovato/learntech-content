// As cenas desta demonstração: a ficha em roda, o pedido a todos e o dono que dormiu com a ficha.
globalThis.Oficina = Memoria(
  (() => {
    const lista = (v) => ({
      toString: () => (v.length ? v.join(", ") : "ninguém"),
    });

    return {
      anel: {
        titulo: "A ficha dá uma volta",
        codigo: ["a ficha chega", "quer usar? use e depois passe", "não quer? passe logo"],
        rodar(m, foto) {
          const v = m.variaveis;
          const querem = [1, 3];
          const falas = [
            "O 0 não quer. A ficha segue.",
            "O 1 quer: imprime e só depois passa.",
            "O 2 não quer. Passa logo.",
            "O 3 também queria. Agora é a vez dele.",
            "O 4 passa, e a ficha volta ao 0. Uma volta: 5 mensagens, 2 usos.",
          ];
          Object.assign(v, { ficha: 0, mensagens: 0, usaram: lista([]) });
          foto(0, "A ficha está no 0. O 1 e o 3 querem a impressora.", {
            olha: ["ficha"],
          });
          const usaram = [];
          for (let quem = 0; quem < 5; quem++) {
            const usa = querem.includes(quem);
            if (usa) usaram.push(quem);
            Object.assign(v, {
              ficha: (quem + 1) % 5,
              mensagens: quem + 1,
              usaram: lista(usaram),
            });
            foto(usa ? 1 : 2, falas[quem], {
              muda: usa ? ["ficha", "mensagens", "usaram"] : ["ficha", "mensagens"],
            });
          }
        },
      },
      todos: {
        titulo: "Pedir a todos",
        codigo: [
          "peça a todos, com um número",
          "não quer, ou pediu depois? responda já",
          "pediu antes? responda só depois de usar",
          "tem todas as respostas? use",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { mensagens: 8 });
          const um = m.criar("Computador 1", { pedido: 7, respostas: 0 });
          const tres = m.criar("Computador 3", { pedido: 5, respostas: 0 });
          foto(0, "Os dois pedem ao mesmo tempo, cada um aos outros quatro.", {
            muda: ["mensagens", "1.pedido", "2.pedido"],
          });
          um.campos.respostas = 3;
          tres.campos.respostas = 3;
          v.mensagens += 6;
          foto(1, "O 0, o 2 e o 4 não querem usar. Respondem aos dois.", {
            muda: ["mensagens", "1.respostas", "2.respostas"],
          });
          tres.campos.respostas = 4;
          v.mensagens++;
          foto(1, "O 1 vê que o pedido 5 é mais antigo que o seu 7, e responde.", {
            muda: ["mensagens", "2.respostas"],
            olha: ["1.pedido", "2.pedido"],
          });
          foto(2, "O 3 guarda a resposta ao 1, porque pediu antes.", {
            olha: ["1.respostas", "2.pedido"],
          });
          foto(3, "O 3 tem as quatro respostas. Usa a impressora.", {
            olha: ["2.respostas"],
          });
          um.campos.respostas = 4;
          v.mensagens++;
          foto(2, "Terminou, e agora responde ao 1. É a vez dele: 16 mensagens ao todo.", { muda: ["mensagens", "1.respostas"] });
        },
      },
      dormiu: {
        titulo: "Erro: o dono que dormiu",
        codigo: ["dê a ficha com validade", "venceu? crie outra", "grave", "# o certo", "recuse número menor que o último"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, {
            "ficha válida": 33,
            "último a gravar": "ninguém",
          });
          const dado = m.criar("Arquivo", { valor: "antigo" });
          foto(0, "O dono da ficha 33 começa o trabalho e congela.", {
            olha: ["ficha válida"],
          });
          v["ficha válida"] = 34;
          foto(1, "A validade passa. Outro computador ganha a ficha 34.", {
            muda: ["ficha válida"],
          });
          v["último a gravar"] = 34;
          dado.campos.valor = "do 34";
          foto(2, "O 34 grava o trabalho dele.", {
            muda: ["último a gravar", "1.valor"],
          });
          v["último a gravar"] = 33;
          dado.campos.valor = "do 33";
          foto(2, "O 33 acorda, acha que ainda tem a vez e grava por cima.", {
            errado: ["último a gravar", "1.valor"],
            olha: ["ficha válida"],
            falha: "o trabalho do 34 sumiu",
          });
          v["último a gravar"] = 34;
          dado.campos.valor = "do 34";
          foto(4, "Se o arquivo lembra que já viu o 34, ele recusa o 33.", {
            muda: ["último a gravar", "1.valor"],
          });
        },
      },
    };
  })(),
);
