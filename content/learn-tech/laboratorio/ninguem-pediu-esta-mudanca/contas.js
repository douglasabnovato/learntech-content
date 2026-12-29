// A troca do caderno pelo computador: o custo do começo, o que se perde e os dois jeitos em paralelo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const S = [["antes", 40, 3, 2], ["semana 1", 38, 7, 1], ["semana 2", 41, 5, 1], ["semana 4", 42, 3, 0]];
  const h = ([, p, m]) => ((p * m) / 60).toFixed(1).replace(".", ",");
  return motor({
    piora: {
      titulo: "Piora antes de melhorar",
      codigo: ["pedidos × minutos ÷ 60", "compare com o jeito antigo", "o que melhorou?"],
      rodar(foto) {
        const ver = (l, t, n, a, b) => foto(l, t, [{ nome: "Pedidos e minutos por pedido", itens: S.map((s, i) => item(s[0], `${s[1]} × ${s[2]} min`, i === n ? "atual" : i < n ? "pronto" : "")) }], [conta("Horas anotando", a), conta("Pedidos perdidos", b)]);
        ver(0, "Números inventados. Antes da troca: 40 pedidos, 3 minutos cada um. Quantas horas?", 0, "…", 2);
        ver(0, `40 × 3 = 120 minutos: ${h(S[0])} horas. E dois pedidos perdidos.`, 0, h(S[0]), 2);
        ver(1, `Semana 1 no computador: 38 × 7 ÷ 60 ≈ ${h(S[1])}. Mais que o dobro. Desistir agora?`, 1, `≈ ${h(S[1])}`, 1);
        ver(1, `Semana 2: 41 × 5 ÷ 60 ≈ ${h(S[2])}. Já caiu.`, 2, `≈ ${h(S[2])}`, 1);
        ver(1, `Semana 4: 42 × 3 ÷ 60 = ${h(S[3])}. Quase o tempo de antes.`, 3, h(S[3]), 0);
        ver(2, "O tempo quase voltou, e na semana 4 nenhum pedido se perdeu. Ainda é pouco: continue contando.", 3, h(S[3]), 0);
      },
    },
    perde: {
      titulo: "O que o caderno fazia",
      codigo: ["liste o que o jeito antigo faz", "o jeito novo também faz?", "mude o plano antes da troca"],
      rodar(foto) {
        const C = ["nome", "data", "quantidade", "papel preferido", "quem indicou"], novo = [1, 1, 1, 0, 0]; let ate = 0, conserto = false;
        const ver = (l, t, a, r) => foto(l, t, [{ nome: "O que a Neide anotava", itens: C.map((c, i) => item(c, i >= ate ? "" : novo[i] ? "tem campo" : conserto ? "em observação" : "não tem campo", i >= ate ? "" : novo[i] || conserto ? (a.includes(i) ? "atual" : "pronto") : "marcado")) }], [conta("Sem lugar no programa", r)]);
        ver(0, "A Neide mostra o caderno: cinco coisas por pedido. O que você perguntaria sobre cada uma?", [], "…");
        ate = 3; ver(1, "Nome, data e quantidade: há campo para as três.", [0, 1, 2], "…");
        ate = 5; ver(1, "O papel preferido e quem indicou não têm onde entrar. Era isso que ela ia perder.", [], 2);
        conserto = true; ver(2, "Um campo de observação resolve os dois. A queixa dela melhorou o programa.", [3, 4], 0);
      },
    },
    dois: {
      titulo: "Dois jeitos em paralelo",
      codigo: ["anote nos dois", "compare no fim do dia", "marque o fim de um"],
      rodar(foto) {
        const P = [["pedido 1", "nos dois"], ["pedido 2", "nos dois"], ["pedido 3", "só no caderno"], ["pedido 4", "nos dois"], ["pedido 5", "só no computador"]];
        const ver = (l, t, v, a, b, fim) => foto(l, t, [{ nome: "Pedidos do dia", itens: P.map(([n, o]) => item(n, v ? (fim ? "no computador" : o) : "", !v ? "" : fim ? "pronto" : o === "nos dois" ? "pronto" : "marcado")) }], [conta("No caderno", a), conta("No computador", b)]);
        ver(0, "Chegaram cinco pedidos. A regra era anotar cada um nos dois lugares. Quantos haverá em cada lista?", false, "…", "…");
        ver(1, "O caderno tem 4, e o computador também. As duas listas são iguais?", false, 4, 4);
        ver(1, "Não. Falta um em cada lugar, e não é o mesmo. Comparar só 4 com 4 escondia isso.", true, 4, 4);
        ver(2, "Com um dia marcado para acabar, passa-se tudo para um lugar só: os 5.", true, "guardado", 5, true);
      },
    },
  });
})();
