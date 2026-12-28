// As peças de um jogo, as letras de uma licença e o teste com pessoas. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const montar = (regras, casos) => ({
    regras: regras.map(([rotulo, campo]) => ({ rotulo, casas: casos.map((c) => (c[campo] ? 1 : 0)) })),
    separa: casos.map(() => false),
  });

  const pecas = [
    { nome: "Personagem famoso", origem: "imagem achada na busca", fiz: false, licenca: false, texto: "Tem dono, e ninguém autorizou. Desenhe outro." },
    { nome: "Música do original", origem: "tirada do outro jogo", fiz: false, licenca: false, texto: "O crédito não basta: a lei pede também a autorização de quem criou." },
    { nome: "O pulo e as regras", origem: "escritos por você", fiz: true, licenca: false, texto: "Pular e juntar moedas é ideia, e ideia é livre. O código foi você quem fez." },
    { nome: "Letras da tela", origem: "fonte baixada, sem licença escrita", fiz: false, licenca: false, texto: "“Grátis para baixar” não é licença. Procure o texto dela, ou troque." },
    { nome: "Som de moeda", origem: "baixado, com licença CC BY", fiz: false, licenca: true, texto: "Pode, com o crédito: a licença já é a autorização." },
    { nome: "A carteira", origem: "desenho feito por você", fiz: true, licenca: false, texto: "Personagem novo, feito com formas simples. É seu." },
  ].map((p) => ({ ...p, pode: p.fiz || p.licenca }));
  const gradePecas = montar([["Eu fiz", "fiz"], ["Há licença", "licenca"], ["Posso publicar", "pode"]], pecas);

  const licencas = [
    ["CC BY", true, true, false, "A mais aberta das seis. Dê o crédito e diga se mudou algo."],
    ["CC BY-SA", true, true, true, "Mudou? O resultado sai com esta mesma licença."],
    ["CC BY-NC", true, false, false, "E um jogo com anúncios? A licença não diz. Na dúvida, procure uma CC BY."],
    ["CC BY-NC-SA", true, false, true, "Sem fim comercial, e o que você mudar sai com a mesma licença."],
    ["CC BY-ND", false, true, false, "Use como está, sem publicar uma versão mudada."],
    ["CC BY-NC-ND", false, false, false, "A mais fechada das seis: como está, e sem fim comercial."],
  ].map(([nome, mudar, vender, mesma, texto]) => ({ nome, mudar, vender, mesma, texto }));
  const gradeLicencas = montar([["Pode mudar", "mudar"], ["Uso comercial", "vender"], ["Mesma licença", "mesma"]], licencas);

  const travas = [
    ["A porta", 4, "Travou quatro das cinco pessoas. Comece por ela."],
    ["O buraco largo", 3, "Três caíram ali várias vezes seguidas. Vem logo depois da porta."],
    ["O botão de pausa", 2, "Duas pessoas já não são acaso. Conserte também."],
    ["A cor do céu", 1, "Uma pessoa não gostou. Anote, e deixe para o fim."],
    ["A música", 0, "Ninguém reclamou, e duas pessoas sorriram. Não mexa."],
  ];

  return motor({
    pecas: {
      titulo: "A lista de peças",
      controle: "Peça do jogo",
      legenda: "1 é sim, e 0 é não. Para publicar, basta um 1 em uma das duas primeiras fileiras.",
      valores: faixa(0, pecas.length - 1, 1),
      inicio: 0,
      mostrar: (v) => pecas[v].nome,
      foto(v) {
        const p = pecas[v];
        return { texto: p.texto, conta: [`peça: ${p.nome.toLowerCase()}`, `origem: ${p.origem}`], barras: [sim("Eu fiz", p.fiz), sim("Há licença", p.licenca), sim("Posso publicar", p.pode)], grade: gradePecas };
      },
    },
    licencas: {
      titulo: "As letras da licença",
      controle: "Licença",
      legenda: "1 é sim, e 0 é não. Todas as seis pedem o crédito.",
      valores: faixa(0, licencas.length - 1, 1),
      inicio: 0,
      mostrar: (v) => licencas[v].nome,
      foto(v) {
        const l = licencas[v];
        return { texto: l.texto, conta: [`licença: ${l.nome}`, "crédito: sempre"], barras: [sim("Pode mudar", l.mudar), sim("Uso comercial", l.vender), sim("Mesma licença", l.mesma)], grade: gradeLicencas };
      },
    },
    trocar: {
      titulo: "Trocar até ser seu",
      controle: "Peças trocadas",
      legenda: "Linha cheia: quantas peças de outras pessoas ainda há no jogo.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (v) => (v === 1 ? "1 peça trocada" : `${v} peças trocadas`),
      foto(v) {
        const trocas = ["o encanador virou carteira", "as moedas viraram selos", "os canos viraram poças", "a música agora é sua"];
        return {
          texto: ["O pulo e as regras você já aprendeu. Falta trocar o que é dos outros.", "O herói é outro, e as fases ainda lembram o original.", "Falta pouco, e “pouco” ainda não dá para publicar.", "Só a música ainda é do outro jogo. Uma peça basta para segurar.", "Os desenhos, a história e a música são seus. O pulo é o mesmo do começo."][v],
          conta: [v ? trocas[v - 1] : "tudo como no original"],
          barras: [barra("De outros", 4 - v, 4, String(4 - v)), sim("Posso publicar", v === 4)],
          ys: [4 - v],
        };
      },
    },
    teste: {
      titulo: "O que consertar primeiro?",
      controle: "O que se viu no teste",
      legenda: "Uma barra por problema, com quantas das cinco pessoas o notaram. Linha tracejada: duas, o bastante para consertar.",
      valores: faixa(0, travas.length - 1, 1),
      inicio: 0,
      mostrar: (v) => travas[v][0],
      foto(v) {
        const [nome, quantas, texto] = travas[v];
        return { texto, conta: [`onde: ${nome.toLowerCase()}`, `pessoas: ${quantas} de 5`], barras: [barra("Pessoas", quantas, 5, `${quantas} de 5`), sim("Consertar já", quantas >= 2)], lista: { itens: travas.map(([rotulo, n]) => ({ rotulo, n })), maximo: 5, corte: 2 } };
      },
    },
  });
})();
