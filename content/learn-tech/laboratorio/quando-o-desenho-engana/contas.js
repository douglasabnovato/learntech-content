// Escolhe grupos até cobrir todos os casos, e troca E e OU por NÃO E. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // "A'CD" cobre o caso n quando cada letra tem nele o valor pedido.
  const cobre = (grupo, letras, n) =>
    [...grupo.matchAll(/([A-Z])('?)/g)].every(([, l, nao]) => ((n >> (letras.length - 1 - letras.indexOf(l))) & 1) === (nao ? 0 : 1));
  const cobertos = (grupos, letras, casos) => casos.filter((n) => grupos.some((g) => cobre(g, letras, n)));

  const escolher = (titulo, codigo, letras, casos, maximos, passos) => ({
    titulo,
    codigo,
    rodar(foto) {
      for (const [linha, texto, grupos, novo] of passos) {
        const agora = novo ? cobertos([novo], letras, casos) : [];
        const antes = cobertos(grupos.filter((g) => g !== novo), letras, casos);
        foto(
          linha,
          texto,
          [
            { nome: "Casos que valem 1", itens: casos.map((n) => item(n, antes.includes(n) ? "coberto" : agora.includes(n) ? "agora" : "falta", antes.includes(n) ? "pronto" : agora.includes(n) ? "atual" : "")) },
            { nome: "Grupos máximos", itens: maximos.map((g) => item(g, cobertos([g], letras, casos).join(" "), g === novo ? "atual" : grupos.includes(g) ? "pronto" : "")) },
          ],
          [conta("Casos cobertos", `${cobertos(grupos, letras, casos).length} de ${casos.length}`), conta("Grupos na resposta", grupos.length)],
        );
      }
    },
  });

  const OITO = [3, 4, 5, 7, 9, 13, 14, 15];
  const ESSENCIAIS = ["A'CD", "A'BC'", "AC'D", "ABC"];
  const SEIS = [0, 1, 2, 5, 6, 7];
  const PARES = ["A'B'", "A'C'", "B'C", "BC'", "AC", "AB"];
  const METODO = ["ache todos os grupos máximos", "pegue os casos com um grupo só", "sobrou caso? cubra com o mínimo"];
  return motor({
    sobra: escolher("O grupo grande que sobra", METODO, "ABCD", OITO, ["BD", ...ESSENCIAIS], [
      [0, "Oito casos e cinco grupos. O maior é BD, com quatro casos. Você começaria por ele?", []],
      [1, "O caso 3 só está em A'CD. Esse grupo é essencial: entra.", ESSENCIAIS.slice(0, 1), "A'CD"],
      [1, "O caso 4 obriga A'BC'.", ESSENCIAIS.slice(0, 2), "A'BC'"],
      [1, "O caso 9 obriga AC'D.", ESSENCIAIS.slice(0, 3), "AC'D"],
      [1, "O caso 14 obriga ABC.", ESSENCIAIS, "ABC"],
      [2, "Não sobrou caso nenhum. BD, o maior de todos, ficou de fora.", ESSENCIAIS],
    ]),
    empate: escolher("Duas respostas certas", METODO, "ABC", SEIS, PARES, [
      [0, "Seis casos e seis grupos de dois. Cada caso está em dois grupos.", []],
      [1, "Nenhum caso tem um grupo só. Nenhum grupo é essencial.", []],
      [2, "Uma saída: A'B', BC' e AC cobrem os seis.", ["A'B'", "BC'", "AC"]],
      [2, "Outra saída: A'C', B'C e AB também cobrem. Compare as tabelas, e não os textos.", ["A'C'", "B'C", "AB"]],
    ]),
    nao: {
      titulo: "Só com NÃO E",
      codigo: ["AB + CD, com E e OU", "ponha NÃO E em cada porta", "confira a tabela inteira"],
      rodar(foto) {
        const ne = (a, b) => +!(a && b);
        const comum = (a, b, c, d) => +((a && b) || (c && d));
        const trocado = (a, b, c, d) => ne(ne(a, b), ne(c, d));
        const iguais = Array.from({ length: 16 }, (_, n) => [n >> 3, n >> 2, n >> 1, n].map((x) => x & 1)).filter((e) => comum(...e) === trocado(...e)).length;
        const ver = (linha, texto, [a, b, c, d], portas, fim) =>
          foto(linha, texto, [{ nome: "Entradas", itens: [item("A", a), item("B", b), item("C", c), item("D", d)] }, { nome: "Portas", itens: portas }], [conta("Saída", fim), conta("Casos iguais", linha === 2 ? `${iguais} de 16` : "…")]);
        const E = [1, 1, 0, 1];
        ver(0, "Com A e B em 1, o primeiro E dá 1. O OU deixa passar: a saída é 1.", E, [item("A E B", E[0] & E[1], "atual"), item("C E D", E[2] & E[3]), item("OU", comum(...E), "atual")], comum(...E));
        ver(1, "Agora todas são NÃO E. As do meio saem trocadas, e a última destroca.", E, [item("NÃO E", ne(E[0], E[1]), "atual"), item("NÃO E", ne(E[2], E[3]), "atual"), item("NÃO E", trocado(...E), "atual")], trocado(...E));
        ver(2, "Nos 16 casos, os dois circuitos respondem igual. São três portas, e todas do mesmo tipo.", E, [item("NÃO E", "3 portas", "pronto")], trocado(...E));
      },
    },
  });
})();
