// Todos, algum, o grupo vazio e as chaves das barracas, do jeito que o computador percorre a lista. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const pessoas = (lista, i, fim) => lista.map(([n, ok], k) => item(n, k > i ? "?" : ok ? "sim" : "não", k === i ? (fim ? "marcado" : "atual") : ""));
  const CHAVES = { milho: ["Ana"], pescaria: ["Beto"], caldo: ["Ana", "Caio"] }, GENTE = ["Ana", "Beto", "Caio"], BARRACAS = Object.keys(CHAVES);
  return motor({
    todos: {
      titulo: "Todos confirmaram?",
      codigo: ["pegue a próxima pessoa", "não confirmou: pare, “todos” é falso", "acabou a lista: “todos” é verdadeiro"],
      rodar(foto) {
        const L = [["Ana", true], ["Beto", true], ["Caio", false], ["Duda", true]];
        const ver = (i, texto, fim) => foto(fim ? 1 : 0, texto, [{ nome: "Confirmou?", itens: pessoas(L, i, fim) }], [conta("Olhadas", i + 1), conta("“Todos confirmaram”", fim ? "falso" : "ainda não sei")]);
        ver(0, "Ana confirmou. É um caso a favor, e ainda não prova “todos”.");
        ver(1, "Beto também. Faltam dois.");
        ver(2, "Caio não confirmou. Um basta: “todos” é falso, e ninguém precisa olhar Duda.", true);
      },
    },
    algum: {
      titulo: "Alguém confirmou?",
      codigo: ["pegue a próxima pessoa", "confirmou: pare, “algum” é verdadeiro", "acabou a lista: “algum” é falso"],
      rodar(foto) {
        const L = [["Eva", false], ["Fábio", false], ["Gil", false]];
        const TEXTOS = ["Eva não confirmou. Ainda pode haver alguém.", "Fábio também não. Falta Gil.", "Gil também não. Continua sem resposta: é preciso ver se a lista acabou."];
        L.forEach((_, i) => foto(0, TEXTOS[i], [{ nome: "Confirmou?", itens: pessoas(L, i) }], [conta("Olhadas", i + 1), conta("“Alguém confirmou”", "ainda não sei")]));
        foto(2, "Acabou. Para dizer que “algum” é falso, foi preciso olhar o grupo inteiro.", [{ nome: "Confirmou?", itens: pessoas(L, 3) }], [conta("Olhadas", 3), conta("“Alguém confirmou”", "falso")]);
      },
    },
    vazio: {
      titulo: "A lista vazia",
      codigo: ["não confirmou: pare, “todos” é falso", "acabou a lista: “todos” é verdadeiro", "ninguém na lista: avise antes"],
      rodar(foto) {
        const ver = (linha, texto, resposta, aviso) => foto(linha, texto, [{ nome: "Lista da portaria", itens: [item("ninguém", "", aviso ? "marcado" : "")] }], [conta("“Todos confirmaram”", resposta), conta("O que a tela mostra", aviso ? "ninguém inscrito" : resposta === "verdadeiro" ? "aviso verde" : "nada ainda")]);
        ver(0, "Procure alguém que não confirmou. Não há ninguém para olhar.", "ainda não sei");
        ver(1, "A lista acabou sem nenhum caso contra. “Todos” é verdadeiro, e a tela engana.", "verdadeiro");
        ver(2, "“Todos” continua verdadeiro. Quem muda é o programa: antes, ele pergunta se há alguém.", "verdadeiro", true);
      },
    },
    chaves: {
      titulo: "Quem tem a chave?",
      codigo: ["para cada barraca, há alguém com a chave?", "há alguém com a chave de toda barraca?"],
      rodar(foto) {
        BARRACAS.forEach((b, i) => foto(0, [`Milho: Ana tem. Passe à próxima barraca.`, `Pescaria: Beto tem. Pode ser outra pessoa, e tudo bem.`, `Caldo: Ana e Caio têm. Toda barraca tem alguém: a primeira frase é verdadeira.`][i], [{ nome: `Chave de: ${b}`, itens: GENTE.map((p) => item(p, CHAVES[b].includes(p) ? "tem" : "não tem", CHAVES[b].includes(p) ? "pronto" : "")) }], [conta("Barracas com alguém", `${i + 1} de 3`), conta("Resposta", i === 2 ? "verdadeira" : "ainda não sei")]));
        GENTE.forEach((p, i) => foto(1, [`Ana tem milho e caldo. Falta pescaria.`, `Beto só tem pescaria.`, `Caio só tem caldo. Ninguém tem as três: a segunda frase é falsa.`][i], [{ nome: `Chaves de: ${p}`, itens: BARRACAS.map((b) => item(b, CHAVES[b].includes(p) ? "tem" : "não tem", CHAVES[b].includes(p) ? "" : "marcado")) }], [conta("Barracas dessa pessoa", `${BARRACAS.filter((b) => CHAVES[b].includes(p)).length} de 3`), conta("Resposta", i === 2 ? "falsa" : "ainda não sei")]));
      },
    },
  });
})();
