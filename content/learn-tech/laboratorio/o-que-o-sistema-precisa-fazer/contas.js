// O pedido vago, o dia cheio, o desvio esquecido e o requisito sem teste. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const REQUISITOS = { R1: "marcar", R2: "recusar o 5º", R3: "avisar", R4: "abrir em 2 s" };
  const TESTES = [["aparece na lista", ["R1"]], ["quinto recusado", ["R1", "R2"]], ["cem consertos", ["R4"]], ["botão azul", []]];
  return motor({
    vago: {
      titulo: "Vago ou conferível?",
      codigo: ["o que a pessoa disse", "o que ela quer evitar?", "como alguém confere?"],
      rodar(foto) {
        const ver = (linha, texto, pedido, criterio, estado, da) => foto(linha, texto, [{ nome: "O pedido", itens: [item(pedido, "", linha < 2 ? "atual" : "")] }, { nome: "Como se confere", itens: criterio ? [item(criterio, "", estado)] : [] }], [conta("Dá para conferir?", da)]);
        ver(0, "Seu Nilo pediu “uma agenda que não vire bagunça”. Cada um entendeu uma coisa.", "sem bagunça", "", "", "não");
        ver(1, "O que é bagunça para ele? “Sábado com oito bicicletas e gente indo embora.”", "dia lotado", "", "", "não");
        ver(2, "Agora há um número: no máximo quatro por dia. Falta dizer o que se vê na tela.", "4 por dia", "o 5º é recusado", "atual", "quase");
        ver(2, "Com a frase escrita, qualquer pessoa confere, até quem não programou.", "4 por dia", "“Este dia está cheio”", "pronto", "sim");
      },
    },
    cheio: {
      titulo: "O dia cheio",
      codigo: ["escolhe o dia", "tem vaga? grava", "cheio: mostra o próximo com vaga"],
      rodar(foto) {
        const dias = { sábado: 3, domingo: 1 };
        const ver = (linha, texto, resposta, estado = "") => foto(linha, texto, [{ nome: "Marcados", itens: Object.entries(dias).map(([d, n]) => item(d, `${n} de 4`, n === 4 ? "marcado" : "")) }, { nome: "O sistema responde", itens: resposta ? [item(resposta, "", estado)] : [] }], [conta("Vagas no sábado", 4 - dias.sábado)]);
        ver(0, "O sábado tem três consertos. Chega a bicicleta azul.", "");
        dias.sábado += 1;
        ver(1, "Ainda cabia: a azul entra, e o sábado fecha.", "marcado: azul", "pronto");
        ver(0, "Chega a vermelha, e a pessoa também quer o sábado.", "");
        ver(2, "O quinto é recusado. Só dizer “não” deixaria a pessoa procurando sozinha.", "cheio: domingo?", "atual");
        dias.domingo += 1;
        ver(1, "Ela aceita o domingo. O desvio também precisava estar escrito.", "marcado: vermelha", "pronto");
      },
    },
    desvio: {
      titulo: "O desvio esquecido",
      codigo: ["a pessoa digita", "o sistema tenta gravar", "não gravou: avisa", "e mantém o que foi digitado"],
      rodar(foto) {
        const T = "freio solto";
        const ver = (linha, texto, tela, aviso, estado, repete) => foto(linha, texto, [{ nome: "Na tela", itens: tela ? [item(tela, "", estado)] : [] }, { nome: "Aviso", itens: aviso ? [item(aviso)] : [] }], [conta("Digitar de novo?", repete)]);
        ver(0, "A Rita anota o defeito no balcão, com fila.", T, "", "atual", "não");
        ver(1, "A gravação falha. Ninguém escreveu o que fazer neste caso.", T, "", "", "não se sabe");
        ver(2, "Sem o desvio escrito, a tela avisa e limpa tudo. A Rita digita de novo.", "", "não gravou", "", "sim");
        ver(3, "Com o desvio escrito, o aviso é o mesmo, e o texto continua ali.", T, "não gravou", "pronto", "não");
      },
    },
    ligar: {
      titulo: "Todo pedido tem teste?",
      codigo: ["para cada teste: que pedido cobre?", "que pedido ficou sem teste?", "que teste não veio de um pedido?"],
      rodar(foto) {
        const cobertos = new Set();
        const ver = (linha, texto, teste, fim = false) => foto(linha, texto, [{ nome: "Pedidos", itens: Object.entries(REQUISITOS).map(([r, n]) => item(r, n, cobertos.has(r) ? "pronto" : fim ? "marcado" : "")) }, { nome: "O teste", itens: teste ? [item(teste[0], teste[1].join(", ") || "nenhum pedido", linha === 2 ? "marcado" : "atual")] : [] }], [conta("Com teste", `${cobertos.size} de 4`)]);
        ver(0, "Quatro pedidos e quatro testes. Parece que está tudo coberto.", null);
        const frases = ["O primeiro teste cobre o R1.", "O segundo cobre o R1 de novo, e também o R2.", "O terceiro cobre o R4."];
        TESTES.slice(0, 3).forEach((t, i) => {
          t[1].forEach((r) => cobertos.add(r));
          ver(0, frases[i], t);
        });
        ver(1, "Falta o R3: ninguém confere se o aviso sai quando a bicicleta fica pronta.", null, true);
        ver(2, "E sobrou um teste sem pedido. Ou alguém esqueceu de escrever, ou é gosto de quem fez.", TESTES[3], true);
      },
    },
  });
})();
