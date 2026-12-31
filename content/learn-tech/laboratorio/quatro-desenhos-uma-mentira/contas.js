// Cruzar classes, mensagens e estados; consertar os achados; contar pares de desenhos; e dar um nome só. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CLASSES = { Bicicleta: ["modelo", "alugar", "devolver", "consertar"], Aluguel: ["valor", "devolver", "pagar", "imprimir"] };
  const MENSAGENS = [["Bicicleta", "alugar"], ["Bicicleta", "devolver"], ["Bicicleta", "precoHora"], ["Bicicleta", "modelo"], ["Bicicleta", "consertar"], ["Aluguel", "devolver"], ["Aluguel", "pagar"], ["Aluguel", "valor"], ["Recibo", "emitir"]];
  const ESTADOS = [["Bicicleta", "alugar"], ["Bicicleta", "devolver"], ["Bicicleta", "consertar"], ["Bicicleta", "condenar"]];
  const cruzar = (classes, mensagens) => [
    ...mensagens.filter(([c]) => !classes[c]).map(([c]) => [c, "não é classe"]),
    ...mensagens.filter(([c, op]) => classes[c] && !classes[c].includes(op)).map(([c, op]) => [`${c}.${op}`, "a classe não tem"]),
    ...ESTADOS.filter(([c, op]) => !classes[c].includes(op)).map(([c, op]) => [`${c}.${op}`, "muda o estado, e a classe não tem"]),
    ...Object.entries(classes).flatMap(([c, ops]) => ops.filter((op) => !mensagens.some(([x, y]) => x === c && y === op)).map((op) => [`${c}.${op}`, "ninguém chama"])),
  ];
  return motor({
    mensagens: {
      titulo: "Mensagem sem operação",
      codigo: ["pegue uma mensagem para a Bicicleta", "a classe tem essa operação?"],
      rodar(foto) {
        const pedidos = MENSAGENS.filter(([c]) => c === "Bicicleta").map(([, op]) => op);
        const tem = (op) => CLASSES.Bicicleta.includes(op);
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Operações da classe", itens: CLASSES.Bicicleta.map((op) => item(op, "")) }, { nome: "Mensagens que chegam", itens: pedidos.map((op, i) => item(op, i < ate ? (tem(op) ? "tem" : "não tem") : "…", i >= ate ? "" : tem(op) ? "pronto" : "marcado")) }], [conta("Sem operação", pedidos.slice(0, ate).filter((op) => !tem(op)).length)]);
        ver(0, "Dois desenhos da mesma Bicicleta. Que mensagem a classe não conhece?", 0);
        ver(1, "Alugar e devolver estão nos dois. Até aqui, concordam.", 2);
        ver(1, "O preço por hora é pedido, e a classe não tem. Um dos desenhos está errado.", 3);
        ver(1, "O resto concorda. Quem decide é a loja: a bicicleta diz o preço, ou o aluguel já guarda?", 5);
      },
    },
    conserto: {
      titulo: "De quatro a zero",
      codigo: ["cruze os desenhos", "leve o achado a quem decide", "conserte um desenho e cruze de novo"],
      rodar(foto) {
        const ver = (linha, texto, classes, mensagens) => { const l = cruzar(classes, mensagens); foto(linha, texto, [{ nome: "Achados", itens: l.length ? l.map(([n, p]) => item(n, p, "marcado")) : [item("nenhum", "", "pronto")] }], [conta("Achados", l.length)]); };
        const m1 = MENSAGENS.filter(([, op]) => op !== "precoHora");
        const c2 = { ...CLASSES, Aluguel: CLASSES.Aluguel.filter((op) => op !== "imprimir"), Recibo: ["emitir"] };
        const c3 = { ...c2, Bicicleta: [...c2.Bicicleta, "condenar"] };
        ver(0, "Quatro achados. Dois deles são o mesmo assunto. Quais?", CLASSES, MENSAGENS);
        ver(2, "O aluguel guarda o preço, e a mensagem sai. Restam três.", CLASSES, m1);
        ver(2, "Recibo e imprimir eram o mesmo assunto. Recibo vira classe, imprimir sai: resta um.", c2, m1);
        ver(2, "Condenar entra na classe. O achado some, e aparece outro: ninguém chama.", c3, m1);
        ver(2, "A oficina passa a mandar condenar. Agora os desenhos concordam.", c3, [...m1, ["Bicicleta", "condenar"]]);
      },
    },
    pares: {
      titulo: "Quantos pares há para ler?",
      codigo: ["cada desenho com cada outro", "pares = n × (n − 1) ÷ 2"],
      rodar(foto) {
        const D = ["classes", "sequência", "estados", "casos de uso", "atividades"];
        const ver = (linha, texto, n, sabe = true) => foto(linha, texto, [{ nome: "Desenhos", itens: D.slice(0, n).map((d, i) => item(d, sabe ? `+ ${i} ${i === 1 ? "par" : "pares"}` : "…", sabe && i === n - 1 ? "atual" : "")) }], [conta("Desenhos", n), conta("Pares", sabe ? (n * (n - 1)) / 2 : "…")]);
        ver(0, "Quatro desenhos, e a mentira mora entre dois. Quantos pares há para ler?", 4, false);
        ver(0, "Dois desenhos dão 1 par.", 2);
        ver(0, "O terceiro se compara com os dois de antes: 3 pares.", 3);
        ver(1, "O quarto traz mais três: 6. Numa equipe de quatro, nem dois para cada pessoa.", 4);
        ver(1, "Mais um desenho, e são 10. Desenhe só o que vai conferir.", 5);
      },
    },
    nomes: {
      titulo: "Três palavras",
      codigo: ["liste a palavra em cada lugar", "é a mesma coisa? escolha uma", "troque nos outros"],
      rodar(foto) {
        const L = ["balcão", "tela", "código", "banco"];
        const ver = (linha, texto, p, sabe = true) => foto(linha, texto, [{ nome: "Como se diz em cada lugar", itens: L.map((l, i) => item(p[i], l, sabe && p[i] !== p[0] ? "marcado" : sabe ? "pronto" : "")) }], [conta("Palavras", sabe ? new Set(p).size : "…"), conta("Lugares a trocar", sabe ? p.filter((x) => x !== p[0]).length : "…")]);
        ver(0, "Quatro lugares do mesmo sistema. Quantas coisas são?", ["aluguel", "locação", "aluguel", "contrato"], false);
        ver(0, "Três palavras. A loja confirma: é uma coisa só.", ["aluguel", "locação", "aluguel", "contrato"]);
        ver(1, "Fica a palavra do balcão. A tela é a primeira a mudar.", ["aluguel", "aluguel", "aluguel", "contrato"]);
        ver(2, "Por fim o banco, que dá mais trabalho. Agora é uma palavra só em todo o sistema.", ["aluguel", "aluguel", "aluguel", "aluguel"]);
      },
    },
  });
})();
