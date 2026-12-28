// O RSA de brinquedo: fabricar, mandar e atacar. Números pequenos, só para estudo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const mdc = (a, b) => (b ? mdc(b, a % b) : a);
  const pot = (b, e, m) => {
    let r = 1;
    for (let i = 0; i < e; i++) r = (r * b) % m;
    return r;
  };
  const [P, Q, E] = [13, 19, 5];
  const N = P * Q;
  const FI = (P - 1) * (Q - 1);
  const D = Array.from({ length: FI }, (_, d) => d).find((d) => (E * d) % FI === 1);
  return motor({
    fabricar: {
      titulo: "Fabricar as chaves",
      codigo: ["dois primos: p e q", "n = p × q; φ = (p − 1) × (q − 1)", "e, sem divisor comum com φ", "d: e × d deixa 1 por φ"],
      rodar(foto) {
        const ver = (linha, texto, publica, segredo) => foto(linha, texto, [{ nome: "Vai para a praça", itens: publica }, { nome: "Fica em casa", itens: segredo }], [conta("Quem tranca precisa de", "n e e"), conta("Quem abre precisa de", linha === 3 ? `d = ${D}` : "…")]);
        const primos = [item(P, "p"), item(Q, "q")];
        ver(0, "Sorteie dois primos. De brinquedo: 13 e 19. Eles são segredo.", [], [item(P, "p", "atual"), item(Q, "q", "atual")]);
        ver(1, "O produto é 247, e pode ser público. O φ é 12 × 18 = 216, e não pode.", [item(N, "n", "atual")], [...primos, item(FI, "φ", "atual")]);
        ver(2, `O 3 não serve: divide 216. O 5 serve, porque o mdc é ${mdc(E, FI)}.`, [item(N, "n"), item(E, "e", "atual")], [...primos, item(FI, "φ")]);
        ver(3, `5 × 173 = 865 = 4 × 216 + 1. O d é ${D}: a chave que abre.`, [item(N, "n"), item(E, "e")], [...primos, item(FI, "φ"), item(D, "d", "atual")]);
      },
    },
    mandar: {
      titulo: "Mandar o 42",
      codigo: ["quem manda: m elevado a e, resto por n", "viaja só o resultado", "quem recebe: c elevado a d, resto por n"],
      rodar(foto) {
        const c = pot(42, E, N);
        const ver = (linha, texto, itens, v) => foto(linha, texto, [{ nome: "A mensagem", itens }], [conta("Quem espia vê", v)]);
        ver(0, "A mensagem é 42. Quem manda só conhece 247 e 5.", [item(42, "aberta", "atual")], "247 e 5");
        ver(0, "42 elevado a 5, resto por 247, dá 74.", [item(42, "aberta"), item(c, "trancada", "atual")], "247 e 5");
        ver(1, "Pelo caminho vai o 74. Nem quem mandou consegue voltar dele com a chave pública.", [item(c, "trancada", "atual")], `247, 5 e ${c}`);
        ver(2, `74 elevado a 173, resto por 247, dá ${pot(c, D, N)}. Voltou.`, [item(c, "trancada"), item(pot(c, D, N), "aberta", "pronto")], `247, 5 e ${c}`);
      },
    },
    primo: {
      titulo: "O primo repetido",
      codigo: ["pegue duas chaves públicas", "ache o mdc das duas", "divida: apareceram os primos"],
      rodar(foto) {
        const outro = 299;
        const g = mdc(outro, N);
        const ver = (linha, texto, quebra, r) => foto(linha, texto, [{ nome: "Chaves públicas", itens: [item(N, quebra ? `${g} × ${N / g}` : "de uma pessoa", quebra ? "marcado" : ""), item(outro, quebra ? `${g} × ${outro / g}` : "de outra", quebra ? "marcado" : "")] }], [conta("mdc", r), conta("Chaves abertas", quebra ? 2 : 0)]);
        ver(0, "Duas pessoas sortearam mal, e um dos primos saiu igual. Por fora, não se nota.", false, "…");
        ver(1, "Quem espia não quebra nenhuma. Só faz o mdc de 299 e 247, em quatro divisões.", false, g);
        ver(2, "Deu 13. Uma divisão em cada, e as duas chaves se abrem. Com primos grandes, é igual.", true, g);
      },
    },
    livro: {
      titulo: "Por que o de livro não serve",
      codigo: ["a mesma mensagem dá o mesmo número", "cifre os palpites e compare", "2 já é assinatura de alguma coisa"],
      rodar(foto) {
        const ver = (linha, texto, nome, itens, a, b) => foto(linha, texto, [{ nome, itens }], [conta(...a), conta(...b)]);
        const [um, dois] = [pot(10, E, N), pot(20, E, N)];
        ver(0, `Combinaram: 10 é "sim", e 20 é "não". Passou pelo fio o ${dois}.`, "Pelo fio", [item(dois, "o que será?", "atual")], ["Precisa da chave d?", "vamos ver"], ["Descobriu?", "ainda não"]);
        ver(1, "Quem espia cifra os dois com a chave pública e compara. Era \"não\".", "Palpites cifrados", [item(um, "o 10, sim"), item(dois, "o 20, não", "marcado")], ["Precisa da chave d?", "não"], ["Descobriu?", "sim"]);
        ver(2, "E a assinatura: escolha 2. Elevado a 5 dá 32. O 2 \"assina\" o 32, sem chave nenhuma.", "Assinatura falsa", [item(2, "assinatura", "marcado"), item(pot(2, E, N), "mensagem", "marcado")], ["Precisa da chave d?", "não"], ["Passa na conferência?", "sim"]);
      },
    },
  });
})();
