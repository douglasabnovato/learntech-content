// A máquina de preço, duas máquinas ao mesmo tempo e os finais trocados. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PRECO = { inicial: "início", finais: ["inteiro", "decimal"], passos: { início: { D: "inteiro", P: "erro" }, inteiro: { D: "inteiro", P: "ponto" }, ponto: { D: "decimal", P: "erro" }, decimal: { D: "decimal", P: "erro" }, erro: { D: "erro", P: "erro" } } };
  const PAR = { inicial: "par", finais: ["par"], passos: { par: { 0: "ímpar", 1: "par" }, ímpar: { 0: "par", 1: "ímpar" } } };
  const UM = { inicial: "não", finais: ["sim"], passos: { não: { 0: "não", 1: "sim" }, sim: { 0: "não", 1: "sim" } } };
  const tipo = (c) => (c === "." ? "P" : /\d/.test(c) ? "D" : c);
  const anda = (m, texto, ler = (c) => c) => [...texto].reduce((e, c) => m.passos[e][ler(c)], m.inicial);
  const letras = (texto, lidas) => ({ nome: "Texto", itens: [...texto].map((c, i) => item(c, i < lidas ? "lida" : "", i === lidas - 1 ? "atual" : "")) });
  const estados = (nome, m, agora, finais = m.finais) => ({ nome, itens: Object.keys(m.passos).map((e) => item(e, finais.includes(e) ? "final" : "", e === agora ? "atual" : finais.includes(e) ? "pronto" : "")) });
  const preco = (foto) => (linha, texto, palavra, n, resposta = "…") => foto(linha, texto, [letras(palavra, n), estados("Estados", PRECO, anda(PRECO, palavra.slice(0, n), tipo))], [conta("Resposta", resposta)]);
  const responde = (palavra) => (PRECO.finais.includes(anda(PRECO, palavra, tipo)) ? "aceita" : "recusa");
  return motor({
    certo: {
      titulo: "O preço 12.5",
      codigo: ["comece no início", "leia uma letra e mude de estado", "acabou: está num final?"],
      rodar(foto) {
        const ver = preco(foto);
        ver(0, "Nada foi lido. Em que estado a máquina para depois de 12.5?", "12.5", 0);
        ver(1, "Leu o 1: foi para inteiro. É um final, mas o texto não acabou.", "12.5", 1);
        ver(1, "Leu o 2: continua em inteiro. Ela não guarda quantos dígitos passaram.", "12.5", 2);
        ver(1, "Leu o ponto. Este estado não é final: falta alguma coisa.", "12.5", 3);
        ver(1, "Leu o 5: foi para decimal.", "12.5", 4);
        ver(2, "Acabou num estado final. O preço é aceito.", "12.5", 4, responde("12.5"));
      },
    },
    recusa: {
      titulo: "Ainda não, ou nunca mais",
      codigo: ["leia uma letra e mude de estado", "acabou: está num final?", "daqui ainda se chega a um final?"],
      rodar(foto) {
        const ver = preco(foto);
        ver(undefined, "Um campo recebe 3. e outro recebe .5: são recusados do mesmo jeito?", "3.", 0);
        ver(0, "3. para no estado ponto.", "3.", 2);
        ver(1, "Ponto não é final: recusa.", "3.", 2, responde("3."));
        ver(2, "Mas basta mais um dígito. É \"ainda não\": espere antes de reclamar.", "3.5", 2, "ainda não");
        ver(0, "Agora .5: já o ponto leva ao estado erro.", ".5", 1);
        ver(2, "Do erro ninguém sai. É \"nunca mais\": pode avisar na hora.", ".5", 2, "nunca mais");
      },
    },
    duas: {
      titulo: "Duas máquinas de uma vez",
      codigo: ["um dedo em cada máquina", "a mesma letra move os dois", "as duas em final? aceita"],
      rodar(foto) {
        const t = "0101";
        const ver = (linha, texto, n, resposta = "…") => foto(linha, texto, [letras(t, n), estados("Quantidade de zeros", PAR, anda(PAR, t.slice(0, n))), estados("Termina em 1?", UM, anda(UM, t.slice(0, n)))], [conta("Resposta", resposta)]);
        ver(0, "Exija as duas coisas: zeros em quantidade par, e 1 no fim. 0101 passa?", 0);
        ver(1, "Leu 0: os zeros ficam ímpares.", 1);
        ver(1, "Leu 1: termina em 1, mas os zeros ainda são ímpares.", 2);
        ver(1, "Leu 0: voltou a par, e deixou de terminar em 1.", 3);
        ver(1, "Leu 1: par e sim.", 4);
        ver(2, "As duas pararam em final. O estado da máquina nova é este par.", 4, "aceita");
      },
    },
    contrario: {
      titulo: "O contrário",
      codigo: ["quem era final deixa de ser", "quem não era passa a ser", "o caminho é o mesmo"],
      rodar(foto) {
        const outros = Object.keys(PRECO.passos).filter((e) => !PRECO.finais.includes(e));
        const casos = ["12", "3.", ".5", ""];
        const ver = (linha, texto, finais, ate) => foto(linha, texto, [estados("Estados", PRECO, "", finais), { nome: "Textos", itens: casos.map((c, i) => item(c || "vazio", i < ate ? (finais.includes(anda(PRECO, c, tipo)) ? "aceita" : "recusa") : "?", i === ate - 1 ? "atual" : "")) }], [conta("Aceitos", ate ? casos.slice(0, ate).filter((c) => finais.includes(anda(PRECO, c, tipo))).length : "…")]);
        ver(undefined, "Esta é a máquina de preço. Troque os finais: que textos passam?", PRECO.finais, 0);
        ver(0, "Trocados. 12 para em inteiro, que deixou de ser final.", outros, 1);
        ver(1, "3. para em ponto, que agora é final.", outros, 2);
        ver(1, ".5 para em erro. Também é aceito.", outros, 3);
        ver(2, "E o vazio para no início. Aceita tudo o que não é preço.", outros, 4);
      },
    },
  });
})();
