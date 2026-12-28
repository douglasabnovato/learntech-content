// A agenda com links e a agenda com botões, o F5 e os pedidos ao mesmo tempo. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const nomes = ["Ana", "Bruno", "Carla"];

  const pedidos = [
    ["Ver a lista", 0, "Só lê. Pode ser um link."],
    ["Buscar um nome", 0, "Só lê, e o endereço da busca pode ser salvo."],
    ["Baixar um relatório", 0, "Só lê. Repetir não prejudica ninguém."],
    ["Incluir", 1, "Muda a lista. Repetir incluiria de novo."],
    ["Remover", 1, "Muda a lista. Um robô não pode fazer isso ao passar."],
    ["Sair da conta", 1, "Muda a sessão. Com um link, outra página poderia desconectar você."],
    ["Curtir uma foto", 1, "Muda o número de curtidas."],
  ];
  const gradePedidos = {
    regras: [
      { rotulo: "Muda algo", casas: pedidos.map(([, muda]) => muda) },
      { rotulo: "Pode ser link", casas: pedidos.map(([, muda]) => 1 - muda) },
    ],
    separa: pedidos.map(() => false),
  };

  return motor({
    robo: {
      titulo: "Solte o robô",
      controle: "Links que o robô já abriu",
      legenda: "Contatos na agenda. Linha cheia: remover com link. Linha tracejada: remover com botão.",
      valores: faixa(0, 3, 1),
      inicio: 0,
      mostrar: (n) => (n === 0 ? "Nenhum link" : n === 1 ? "1 link" : `${n} links`),
      foto(n) {
        const resta = nomes.slice(n);
        return {
          texto: n === 0 ? "O robô só abriu a página. As duas agendas estão cheias." : n < 3 ? `Ele abriu o "Remover" de ${nomes[n - 1]}, e o contato sumiu.` : "A agenda com links ficou vazia. A de botões não tem link para seguir.",
          conta: [`com link: ${resta.join(", ") || "vazia"}`, `com botão: ${nomes.join(", ")}`],
          barras: [barra("Com link", resta.length, 3, String(resta.length)), barra("Com botão", 3, 3, "3")],
          ys: [resta.length, 3],
          degraus: true,
        };
      },
    },
    pedidos: {
      titulo: "Ler ou mudar?",
      controle: "O que a pessoa quer fazer",
      legenda: "1 é sim. O que muda algo vai num botão, com POST. O que só lê vai com GET.",
      valores: faixa(0, pedidos.length - 1, 1),
      inicio: 0,
      mostrar: (i) => pedidos[i][0],
      foto(i) {
        const [, muda, texto] = pedidos[i];
        return {
          texto,
          conta: [`método: ${muda ? "POST" : "GET"}`],
          barras: [sim("Muda algo", muda), sim("Pode ser link", !muda)],
          grade: gradePedidos,
        };
      },
    },
    repetir: {
      titulo: "Apertar F5 depois de incluir",
      controle: "Vezes que a pessoa apertou F5",
      legenda: "Quantas vezes Ana está na lista. Linha cheia: sem o 303. Linha tracejada: com o 303.",
      valores: faixa(0, 5, 1),
      inicio: 0,
      mostrar: (n) => (n === 0 ? "Nenhuma vez" : n === 1 ? "1 vez" : `${n} vezes`),
      foto(n) {
        return {
          texto: n ? "Sem o 303, cada F5 envia o formulário de novo. Com ele, só a leitura se repete." : "Ana foi incluída uma vez, nos dois jeitos.",
          conta: [`sem 303: 1 + ${n} = ${1 + n}`, "com 303: 1"],
          barras: [barra("Sem o 303", 1 + n, 6, String(1 + n)), barra("Com o 303", 1, 6, "1")],
          ys: [1 + n, 1],
          degraus: true,
        };
      },
    },
    corrida: {
      titulo: "Todos ao mesmo tempo",
      controle: "Pedidos que leem o arquivo juntos",
      legenda: "O arquivo começa com 5 contatos. Linha cheia: os que ficam. Linha tracejada: os que deviam ficar.",
      valores: faixa(1, 8, 1),
      inicio: 3,
      mostrar: (n) => (n === 1 ? "1 pedido" : `${n} pedidos`),
      foto(n) {
        // Todos leem os mesmos 5, e cada gravação passa por cima da anterior.
        let arquivo = Array(5).fill("antigo");
        const lidos = Array.from({ length: n }, () => [...arquivo]);
        for (const lista of lidos) arquivo = [...lista, "novo"];
        const ficam = arquivo.length;
        const perdidos = 5 + n - ficam;
        return {
          texto: n === 1 ? "Sozinho, o pedido grava certo." : `${perdidos === 1 ? "Um contato se perdeu" : `${perdidos} contatos se perderam`}, e todos viram "incluído com sucesso".`,
          conta: [`deviam ficar: 5 + ${n} = ${5 + n}`, `ficam: 5 + 1 = ${ficam}`],
          barras: [barra("Ficam", ficam, 13, String(ficam)), barra("Deviam ficar", 5 + n, 13, String(5 + n))],
          ys: [ficam, 5 + n],
          degraus: true,
        };
      },
    },
  });
})();
