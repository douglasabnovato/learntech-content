// Resumo, assinatura e cifra com o RSA de brinquedo (187) do capítulo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const pot = (b, e, m) => { let r = 1; for (let i = 0; i < e; i++) r = (r * b) % m; return r; };
  const NAIR = { n: 187, pub: 3, priv: 107 }, BIA = { n: 253, pub: 3, priv: 147 };
  const assina = (titulo, chegou, chave, dona, abertura, fim) => ({
    titulo,
    codigo: ["a dona assina com a privada", "quem recebe usa a pública", "compare com a receita que chegou"],
    rodar(foto) {
      const selo = pot(42, NAIR.priv, NAIR.n), saiu = pot(selo, chave.pub, chave.n), ok = saiu === chegou;
      const ver = (l, t, e, r = "…") => foto(l, t, [{ nome: "O que viaja", itens: [item("receita", l === 0 ? "42" : String(chegou), l === 2 ? (ok ? "pronto" : "marcado") : ""), item("selo", String(selo), e === 0 ? "atual" : "")] }, { nome: "As chaves", itens: [item("privada da Nair", "só ela tem", e === 0 ? "atual" : ""), item(`pública ${dona}`, "todos têm", e === 1 ? "atual" : "")] }], [conta("O selo diz", l === 0 ? "…" : saiu), conta("Confere?", r)]);
      ver(0, "A receita vale 42 nesta miniatura. Com a chave privada, Nair faz o selo: 70.", 0);
      ver(1, abertura, 1);
      ver(2, fim, 2, ok ? "sim" : "não");
    },
  });
  return motor({
    resumo: {
      titulo: "Mudou uma dose",
      codigo: ["calcule o resumo na saída", "calcule de novo na chegada", "compare os dois"],
      rodar(foto) {
        const A = "093c9ae7…", B = "e3fc9268…";
        const ver = (l, t, itens, r = "…") => foto(l, t, [{ nome: "Os resumos", itens }], [conta("Iguais?", r)]);
        ver(0, "A receita diz 2 ml. O resumo dela, em SHA-256, começa com 093c9ae7.", [item("2 ml", A, "atual")]);
        ver(1, "Chegou 20 ml. Um zero a mais, e o resumo inteiro mudou.", [item("2 ml", A), item("20 ml", B, "atual")]);
        ver(2, "Os dois não batem: a receita mudou no caminho. O resumo não diz quem mudou.", [item("2 ml", A), item("20 ml", B, "marcado")], "não");
        ver(2, "Se alguém trocar a receita e também o resumo, os dois batem. Para isso existe a assinatura.", [item("20 ml", B, "marcado"), item("resumo trocado", B, "marcado")], "sim, e é falsa");
      },
    },
    certa: assina("A receita certa", 42, NAIR, "da Nair", "O laboratório recebe 42 e o selo. Passa a chave pública da Nair no selo: dá 42.", "Os dois dizem 42. A receita veio de quem tem a chave, e não mudou."),
    trocada: assina("Trocaram a dose", 43, NAIR, "da Nair", "No caminho, trocaram a receita para 43. O selo continua o mesmo, e diz 42.", "A receita diz 43, e o selo diz 42. Não vale. Para refazer o selo, é preciso a privada."),
    outra: assina("A chave de outra pessoa", 42, BIA, "da Bia", "A receita está certa, mas o laboratório usou a chave pública da Bia. O selo dá outro número: 185.", "Não confere: aquele selo não foi feito com a chave da Bia."),
    fechar: {
      titulo: "Só a Nair pode ler",
      codigo: ["feche com a pública de quem vai ler", "viaja fechada", "abra com a privada dela"],
      rodar(foto) {
        const f = pot(42, NAIR.pub, NAIR.n), ver = (l, t, m, d, e, r) => foto(l, t, [{ nome: "A mensagem", itens: [item(m, d, "atual")] }, { nome: "As chaves", itens: [item("pública da Nair", "todos têm", e === 0 ? "atual" : ""), item("privada da Nair", "só ela tem", e === 2 ? "atual" : "")] }], [conta("Quem passar lê", r)]);
        ver(0, "Téo escreve 42 e fecha com a chave pública da Nair. Qualquer um pode fechar.", "42", "aberta", 0, "42");
        ver(1, "No caminho, viaja 36. Quem fechou não consegue abrir com a mesma chave.", String(f), "fechada", 1, f);
        ver(2, "A privada da Nair abre: 42 de novo. Fechar esconde; assinar, não.", String(pot(f, NAIR.priv, NAIR.n)), "aberta", 2, f);
      },
    },
  });
})();
