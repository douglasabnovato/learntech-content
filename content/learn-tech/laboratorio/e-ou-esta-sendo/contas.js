// Tipo, papel, estado ou campo; as duas Martas; o que some ao apagar; e o preço de uma categoria nova. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const vira = ({ campo, sempre, umSo }) => (campo ? "campo" : sempre ? "tipo" : umSo ? "estado" : "papel");
  return motor({
    perguntas: {
      titulo: "Três perguntas",
      codigo: ["é só um valor, como a cor?", "é sempre, a vida toda?", "é um só de cada vez?"],
      rodar(foto) {
        const FRASES = { eletrica: { campo: false, sempre: true, umSo: true }, marta: { campo: false, sempre: false, umSo: false }, revisao: { campo: false, sempre: false, umSo: true }, cor: { campo: true } };
        const sn = (v) => (v === undefined ? "tanto faz" : v ? "sim" : "não");
        const ver = (linha, texto, qual, sabe) => { const r = FRASES[qual]; foto(linha, texto, [{ nome: "As respostas", itens: [["só um valor", r.campo], ["sempre", r.sempre], ["um só", r.umSo]].map(([n, v]) => item(n, sabe ? sn(v) : "…", sabe && v !== undefined ? "atual" : "")) }], [conta("Vira", sabe ? vira(r) : "…")]); };
        ver(0, "A bicicleta elétrica precisa de carga e tem outra revisão. Como guardar isso?", "eletrica", false);
        ver(1, "Ela é elétrica a vida toda, e se comporta diferente: é um tipo.", "eletrica", true);
        ver(1, "Marta é cliente e mecânica. É para sempre?", "marta", false);
        ver(2, "Não é para sempre, e são dois ao mesmo tempo: são papéis.", "marta", true);
        ver(2, "A bicicleta está em revisão. Vai passar, e é uma situação de cada vez: estado.", "revisao", true);
        ver(0, "Bicicleta vermelha: só muda um valor. É um campo.", "cor", true);
      },
    },
    marta: {
      titulo: "As duas Martas",
      codigo: ["com tipos: um cadastro para cada", "com papéis: uma pessoa, vários papéis"],
      rodar(foto) {
        const ver = (linha, texto, fichas, novo) => foto(linha, texto, [{ nome: "Fichas de Marta", itens: fichas.map(([nome, tel]) => item(nome, `final ${tel}`, novo && tel === novo ? "atual" : novo ? "marcado" : "")) }], [conta("Fichas", fichas.length), conta("Telefones velhos", novo ? fichas.filter(([, tel]) => tel !== novo).length : 0)]);
        ver(0, "Marta tem ficha de cliente. A loja a contrata. Quantas fichas ela vai ter?", [["Cliente", 11]]);
        ver(0, "Duas: um objeto não muda de tipo, e fizeram outra.", [["Cliente", 11], ["Mecânico", 11]]);
        ver(0, "Ela troca de telefone e avisa a oficina. A ficha de cliente ficou com o velho.", [["Cliente", 11], ["Mecânico", 22]], 22);
        ver(1, "Com papéis, há uma Pessoa só. Trocou o telefone, trocou em tudo.", [["Pessoa: cliente, mecânica", 22]], 22);
      },
    },
    apagar: {
      titulo: "O que some junto?",
      codigo: ["parte: some com o todo", "ligação: continua existindo"],
      rodar(foto) {
        const COISAS = ["Aluguel", "Item 1", "Item 2", "Bicicleta B1", "Bicicleta B2"];
        // Quem é parte de quem. Apagar o todo apaga as partes, e as partes delas.
        const CERTO = { "Item 1": "Aluguel", "Item 2": "Aluguel" };
        const ERRADO = { ...CERTO, "Bicicleta B1": "Item 1", "Bicicleta B2": "Item 2" };
        const some = (x, partes, alvo) => x === alvo || (partes[x] !== undefined && some(partes[x], partes, alvo));
        const ver = (linha, texto, partes, alvo) => foto(linha, texto, [{ nome: "No sistema", itens: COISAS.map((c) => item(c, partes[c] ? `parte de ${partes[c]}` : "existe por si", alvo && some(c, partes, alvo) ? "nada" : "")) }], [conta("Apagados", alvo ? COISAS.filter((c) => some(c, partes, alvo)).length : "…"), conta("Bicicletas que sobram", COISAS.filter((c) => c.startsWith("B") && !(alvo && some(c, partes, alvo))).length)]);
        ver(undefined, "Um aluguel com dois itens. Se ele for apagado, o que some junto?", CERTO);
        ver(0, "Somem os itens, que são partes dele. As bicicletas ficam.", CERTO, "Aluguel");
        ver(1, "E apagar só o Item 1? O aluguel continua, com o outro item.", CERTO, "Item 1");
        ver(0, "Agora alguém marcou a bicicleta como parte do item. O que some com o aluguel?", ERRADO);
        ver(0, "Some tudo, até as bicicletas da loja. Uma marca errada, cinco registros.", ERRADO, "Aluguel");
      },
    },
    categoria: {
      titulo: "Uma categoria nova",
      codigo: ["com classes: uma nova, e quem cria bicicletas", "com campo: só um valor a mais"],
      rodar(foto) {
        const telas = 3;
        const muda = { classes: 1 + telas, campo: 0 };
        const ver = (linha, texto, jeito, nomes) => foto(linha, texto, [{ nome: jeito === "campo" ? "Valores do campo categoria" : "Classes", itens: nomes.map((n) => item(n, "", n === "de carga" ? "atual" : "")) }], [conta("Telas que criam bicicletas", telas), conta("Lugares do código que mudam", nomes.includes("de carga") ? muda[jeito] : "…")]);
        const TRES = ["infantil", "urbana", "de trilha"];
        ver(0, "Três classes que fazem o mesmo. Chega a bicicleta de carga. O que muda no código?", "classes", TRES);
        ver(0, "A classe nova e as três telas que criam bicicletas: 4 lugares.", "classes", [...TRES, "de carga"]);
        ver(1, "Troque as classes por um campo. E agora, quantos lugares?", "campo", TRES);
        ver(1, "Nenhum. Quem cuida da loja cadastra a categoria. O tipo só vale se faz diferente.", "campo", [...TRES, "de carga"]);
      },
    },
  });
})();
