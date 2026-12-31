// De onde vem cada saída, quem usa cada entrada, quem cria cada identificador, e o preço que mudou. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // [caso, entra, cria, sai]
  const CASOS = [
    ["cadastrar cliente", ["nome", "telefone"], "id_cliente", []],
    ["cadastrar bicicleta", ["modelo", "preco_hora"], "id_bicicleta", []],
    ["alugar", ["id_cliente", "id_bicicleta"], "id_aluguel", ["nome", "modelo", "hora_saida"]],
    ["devolver", ["id_aluguel"], null, ["horas", "valor"]],
    ["pagar", ["id_aluguel", "entregue"], null, ["valor", "troco"]],
    ["mandar para revisão", ["id_bicicleta", "id_oficina"], null, ["modelo"]],
    ["ver histórico", ["id_cliente"], null, ["nome", "modelo", "valor", "dano"]],
  ];
  const CONTAS = { horas: ["hora_saida", "hora_volta"], valor: ["horas", "preco_hora"], troco: ["entregue", "valor"] };
  const origem = (dado) => CASOS.find((c) => c[1].includes(dado))?.[0] ?? (CONTAS[dado] ? "é conta" : "ninguém");
  const usa = (dado, casos) => {
    const sai = casos.flatMap((c) => c[3]);
    const chega = (x) => x === dado || (CONTAS[x] ?? []).some(chega);
    return sai.some(chega);
  };
  return motor({
    saidas: {
      titulo: "De onde veio?",
      codigo: ["pegue cada saída", "ache o caso em que ela entrou", "não entrou? é conta?", "nem conta? saiu do nada"],
      rodar(foto) {
        const sai = CASOS.at(-1)[3];
        const ver = (linha, texto, ate) => { const vistos = sai.slice(0, ate); foto(linha, texto, [{ nome: "Saídas de ver histórico", itens: sai.map((d, i) => item(d, i < ate ? origem(d) : "…", i >= ate ? "" : origem(d) === "ninguém" ? "marcado" : i === ate - 1 ? "atual" : "pronto")) }], [conta("Sem origem", vistos.filter((d) => origem(d) === "ninguém").length)]); };
        ver(0, "O histórico mostra quatro dados. Um deles não vem de lugar nenhum. Qual?", 0);
        ver(1, "O nome entrou ao cadastrar o cliente.", 1);
        ver(1, "O modelo entrou ao cadastrar a bicicleta.", 2);
        ver(2, "O valor não entrou, mas é conta: horas vezes preço.", 3);
        ver(3, "O dano não entrou e não é conta. Nenhuma tela pergunta por ele.", 4);
      },
    },
    entradas: {
      titulo: "Quem usa?",
      codigo: ["pegue cada entrada", "algum caso a mostra?", "alguma conta a usa?", "ninguém? pergunte por que se pede"],
      rodar(foto) {
        const entra = ["nome", "telefone", "modelo", "preco_hora", "entregue"];
        const AVISO = ["avisar atraso", ["id_aluguel"], null, ["nome", "telefone"]];
        const ver = (linha, texto, ate, casos = CASOS) => foto(linha, texto, [{ nome: "Dados que alguém digita", itens: entra.map((d, i) => item(d, i < ate ? (usa(d, casos) ? "usado" : "ninguém usa") : "…", i >= ate ? "" : usa(d, casos) ? "pronto" : "marcado")) }], [conta("Casos de uso", casos.length), conta("Sem uso", ate ? entra.slice(0, ate).filter((d) => !usa(d, casos)).length : "…")]);
        ver(0, "A loja pede cinco dados. Qual deles não serve para nada?", 0);
        ver(1, "O nome sai em alugar e no histórico. O telefone não sai em lugar nenhum.", 2);
        ver(2, "O preço por hora não aparece, mas entra na conta do valor. Está em uso.", 4);
        ver(2, "O dinheiro entregue vira troco. Sobrou só o telefone.", 5);
        ver(3, "Com o caso avisar atraso, ele ganha um uso. Sem esse caso, ele não devia ser pedido.", 5, [...CASOS, AVISO]);
      },
    },
    identificadores: {
      titulo: "Quem criou este número?",
      codigo: ["identificador criado: uma classe", "identificador usado: alguém criou?"],
      rodar(foto) {
        const ids = [...new Set(CASOS.flatMap((c) => c[1]).filter((d) => d.startsWith("id_")))];
        const quem = (id) => CASOS.find((c) => c[2] === id)?.[0];
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Identificadores usados", itens: ids.map((id, i) => item(id, i < ate ? quem(id) ?? "ninguém cria" : "…", i >= ate ? "" : quem(id) ? "pronto" : "marcado")) }], [conta("Classes achadas", ids.slice(0, ate).filter(quem).length), conta("Sem dono", ids.slice(0, ate).filter((id) => !quem(id)).length)]);
        ver(0, "Os casos usam quatro identificadores. Todos foram criados por alguém?", 0);
        ver(0, "Cliente e bicicleta nascem nos cadastros. São duas classes.", 2);
        ver(0, "O aluguel nasce ao alugar. Terceira classe, sem sublinhar substantivo nenhum.", 3);
        ver(1, "A oficina é usada na revisão, e ninguém a cadastra. Pergunte à loja.", 4);
      },
    },
    preco: {
      titulo: "O preço que mudou",
      codigo: ["valor = horas × preço", "guardar o preço combinado?"],
      rodar(foto) {
        const horas = 3;
        const combinado = 8;
        const ver = (linha, texto, preco, mostra) => foto(linha, texto, [{ nome: "Onde está o preço", itens: [item(`${preco} reais`, "na bicicleta, hoje", preco === combinado ? "" : "atual"), item(`${combinado} reais`, "no aluguel, combinado")] }], [conta("Pago no dia", `${horas * combinado} reais`), conta("Recalculando pela bicicleta", mostra ? `${horas * preco} reais` : "…"), conta("Pelo preço do aluguel", mostra ? `${horas * combinado} reais` : "…")]);
        ver(0, "Três horas a 8 reais: 24, já pagos. O valor é conta. Precisa guardar algo?", 8, false);
        ver(0, "Hoje, as duas contas dão 24. Parece que não precisa.", 8, true);
        ver(0, "No mês seguinte, a hora passa a 10. O que o histórico vai mostrar?", 10, false);
        ver(1, "Pela bicicleta, 30, e o cliente pagou 24. O aluguel precisa guardar o preço.", 10, true);
      },
    },
  });
})();
