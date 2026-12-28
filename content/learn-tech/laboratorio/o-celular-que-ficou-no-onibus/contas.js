// A ronda, os primeiros minutos, a gaveta e o aparelho que é da pessoa. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    ronda: {
      titulo: "Quem vem primeiro?",
      codigo: ["bloqueio de tela: 3", "sistema em dia: 2", "apagar de longe: 2", "tem responsável: 1", "sem bloqueio: porta fechada"],
      rodar(foto) {
        const P2 = { atraso: 2, longe: 2 };
        const P3 = { bloqueio: 3, dono: 1 };
        const soma = (faltas, ate) => Object.values(faltas).slice(0, ate).reduce((s, n) => s + n, 0);
        const ver = (linha, texto, a, b, estado = ["", ""]) => foto(linha, texto, [{ nome: "Os celulares", itens: [item("P1", "em dia", "pronto"), item("P2", `risco ${soma(P2, a)}`, estado[0]), item("P3", `risco ${soma(P3, b)}`, estado[1])] }], [conta("P2", soma(P2, a)), conta("P3", soma(P3, b))]);
        ver(0, "O P3 está sem bloqueio de tela: 3 pontos. Os pesos são nossos.", 0, 1, ["", "atual"]);
        ver(1, "O P2 não atualiza há sete meses: 2 pontos.", 1, 1, ["atual", ""]);
        ver(2, "E o localizador do P2 está desligado: mais 2.", 2, 1, ["atual", ""]);
        ver(3, "Ninguém sabe com quem está o P3: mais 1. Empate em 4.", 2, 2, ["", "atual"]);
        ver(4, "A soma põe em ordem, e não decide. Sem bloqueio, o app do trabalho nem abre.", 2, 2, ["", "marcado"]);
      },
    },
    minutos: {
      titulo: "Os primeiros minutos",
      codigo: ["avisar", "bloquear e localizar", "cancelar a sessão no servidor", "trocar as senhas", "apagar de longe"],
      rodar(foto) {
        const ver = (linha, texto, estados, exposto) => foto(linha, texto, [{ nome: "Um estranho ainda consegue", itens: ["abrir o aparelho", "usar a sessão aberta", "usar as senhas", "ficar com os dados"].map((n, i) => item(n, estados[i] ? "não" : "sim", estados[i] ? "pronto" : "marcado")) }], [conta("Portas abertas", exposto)]);
        const passo = (linha, texto, estados) => ver(linha, texto, estados, estados.filter((e) => !e).length);
        passo(0, "O celular sem bloqueio ficou no ônibus, ligado e com rede. A Bete avisa na hora.", [0, 0, 0, 0]);
        passo(1, "A ordem de bloquear chega. O estranho não abre mais a tela.", [1, 0, 0, 0]);
        passo(2, "A sessão é cancelada no servidor. Isso não depende do aparelho.", [1, 1, 0, 0]);
        passo(3, "As senhas que estavam nele são trocadas, e as sessões caem de novo.", [1, 1, 1, 0]);
        passo(4, "Sem esperança de volta, apaga-se de longe. Agora, anote e veja se há gente a avisar.", [1, 1, 1, 1]);
      },
    },
    gaveta: {
      titulo: "Na gaveta, desligado",
      codigo: ["ordem de bloquear", "ordem de apagar", "cancelar a sessão no servidor", "o aparelho liga e tem rede"],
      rodar(foto) {
        const ver = (linha, texto, ordem, estadoO, sessao, estadoS, dados) => foto(linha, texto, [{ nome: "Ordem ao aparelho", itens: [item(ordem, "", estadoO)] }, { nome: "Sessão no servidor", itens: [item(sessao, "", estadoS)] }], [conta("Dados no aparelho", dados)]);
        ver(0, "Desta vez o celular está sem bateria. A ordem sai, e ninguém a recebe.", "bloquear: esperando", "marcado", "vale", "", "continuam lá");
        ver(1, "A ordem de apagar também espera. Mandar não é o mesmo que cumprir.", "apagar: esperando", "marcado", "vale", "", "continuam lá");
        ver(2, "A sessão é do seu servidor. Ela cai agora, com o aparelho desligado.", "apagar: esperando", "marcado", "cancelada", "pronto", "continuam lá");
        ver(3, "Se alguém ligar o aparelho com rede e conta, a ordem chega. Sem rede, continua esperando.", "apagar: cumprida", "pronto", "cancelada", "pronto", "apagados");
      },
    },
    pessoal: {
      titulo: "O celular é da pessoa",
      codigo: ["um aparelho, tudo misturado", "apagar o aparelho inteiro", "perfil de trabalho separado", "apagar só o perfil"],
      rodar(foto) {
        const ver = (linha, texto, trabalho, vida, estadoT, estadoV) => foto(linha, texto, [{ nome: "Do trabalho", itens: trabalho.map((n) => item(n, "", estadoT)) }, { nome: "Da pessoa", itens: vida.map((n) => item(n, "", estadoV)) }], [conta("Da pessoa, sobrou", vida.length ? "tudo" : "nada")]);
        const [T, V] = [["mapa dos ninhos", "contatos"], ["fotos do filho", "mensagens"]];
        ver(0, "A voluntária usa o próprio celular. Os dados do grupo ficam no meio dos dela.", T, V, "", "");
        ver(1, "Ela sai do grupo, e alguém apaga tudo. Foram-se as fotos do filho.", [], [], "", "");
        ver(2, "Do outro jeito, o trabalho fica num perfil separado, que o grupo administra.", T, V, "atual", "");
        ver(3, "Na saída, apaga-se só o perfil. O resto nunca foi do grupo.", [], V, "", "pronto");
      },
    },
  });
})();
