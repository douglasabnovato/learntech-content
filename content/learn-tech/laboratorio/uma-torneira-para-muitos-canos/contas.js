// O multiplexador responde pela tabela escrita nos fios, e o codificador atende o mais urgente. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const DOIS_OU_MAIS = ["0", "C", "C", "1"];
  const EXATOS = ["0", "C", "C", "C'"];
  const valor = (dado, c) => (dado === "C" ? c : dado === "C'" ? 1 - c : Number(dado));
  const entradas = (a, b, c, usados) => ({ nome: "Sensores", itens: Object.entries({ A: a, B: b, C: c }).map(([l, v]) => item(l, v, usados.includes(l) ? "atual" : "")) });
  const sai = (v) => conta("O alarme", v ? "toca" : "quieto");

  const quatro = (titulo, dados, passos) => ({
    titulo,
    codigo: ["A e B escolhem o fio", "o dado do fio sai", "confira com a regra"],
    rodar(foto) {
      for (const [texto, a, b, c] of passos) {
        const fio = 2 * a + b;
        foto(1, texto, [entradas(a, b, c, dados[fio].startsWith("C") ? ["A", "B", "C"] : ["A", "B"]), { nome: "Fios de dados", itens: dados.map((d, i) => item(d, `fio ${i}`, i === fio ? "atual" : "")) }], [conta("Fio escolhido", fio), sai(valor(dados[fio], c))]);
      }
    },
  });

  const pedidos = (foto, linha, texto, ligados) => {
    const numero = ligados.length ? Math.max(...ligados) : 0;
    foto(linha, texto, [{ nome: "Aparelhos", itens: [3, 2, 1, 0].map((n) => item(n, ligados.includes(n) ? "pediu" : "quieto", ligados.length && n === numero ? "atual" : ligados.includes(n) ? "marcado" : "")) }], [conta("Número", numero), conta("Válido", ligados.length ? 1 : 0)]);
  };
  return motor({
    oito: {
      titulo: "Dois ou mais, com oito fios",
      codigo: ["copie a coluna da tabela nos fios", "A, B e C escolhem o fio", "o dado do fio sai"],
      rodar(foto) {
        const dados = Array.from({ length: 8 }, (_, n) => +((n >> 2) + ((n >> 1) & 1) + (n & 1) >= 2));
        const ver = (linha, texto, n) => foto(linha, texto, [entradas((n ?? 0) >> 2, ((n ?? 0) >> 1) & 1, (n ?? 0) & 1, n === null ? [] : ["A", "B", "C"]), { nome: "Fios de dados", itens: dados.map((d, i) => item(d, `fio ${i}`, i === n ? "atual" : "")) }], [conta("Fio escolhido", n ?? "nenhum ainda"), n === null ? conta("O alarme", "…") : sai(dados[n])]);
        ver(0, "A regra é tocar com dois sensores ou mais. Cada resposta vai para o seu fio.", null);
        ver(1, "Nenhum sensor: 000 escolhe o fio 0, e sai 0.", 0);
        ver(1, "B e C ligados: 011 escolhe o fio 3, e sai 1.", 3);
        ver(1, "Só A: 100 escolhe o fio 4, e sai 0.", 4);
        ver(2, "Os três: 111, fio 7, e sai 1. Não houve mapa nem expressão: só a tabela.", 7);
      },
    },
    quatro: quatro("A mesma regra, com quatro fios", DOIS_OU_MAIS, [
      ["Só A e B escolhem. Com os dois em 0, nunca há dois ligados: o dado é 0.", 0, 0, 1],
      ["Com B em 1, falta um. O dado é o próprio C, que está em 0.", 0, 1, 0],
      ["C liga, e o mesmo fio passa a dar 1.", 0, 1, 1],
      ["Com A e B em 1, já são dois. O dado é 1, e C não importa.", 1, 1, 0],
    ]),
    exatos: quatro("Mudou a regra: exatamente dois", EXATOS, [
      ["Agora são exatamente dois. Mudou só o último fio: era 1 e virou C'.", 1, 1, 0],
      ["Os três ligados: C' dá 0, e o alarme fica quieto.", 1, 1, 1],
      ["A e C ligados são dois: o fio 2 dá C, que vale 1.", 1, 0, 1],
    ]),
    pressa: {
      titulo: "Quem fala primeiro",
      codigo: ["ache o pedido de número maior", "diga o número dele", "diga também se houve pedido"],
      rodar(foto) {
        pedidos(foto, 0, "Os aparelhos 1 e 2 pedem. O 2 é mais urgente: sai 2.", [1, 2]);
        pedidos(foto, 1, "Agora pedem o 0 e o 3. Sai 3.", [0, 3]);
        pedidos(foto, 1, "Só o 0 pede. Sai 0, e o fio válido diz que houve pedido.", [0]);
        pedidos(foto, 2, "Ninguém pede. Também sai 0! Só o fio válido mostra a diferença.", []);
      },
    },
  });
})();
