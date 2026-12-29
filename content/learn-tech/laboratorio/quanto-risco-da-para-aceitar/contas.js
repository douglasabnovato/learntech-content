// Chance vezes estrago, onde o cuidado mexe e a perda por ano. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const nivel = (n) => (n >= 15 ? "alto" : n >= 6 ? "médio" : "baixo"), diz = (n) => `${n}, ${nivel(n)}`;
  const risco = (titulo, c, e, cuidado, c2, e2, textos) => ({
    titulo,
    codigo: ["chance × estrago: o risco bruto", "o cuidado mexe na chance ou no estrago", "multiplique de novo: o que sobra"],
    rodar(foto) {
      const ver = (l, t, a, b, r = "…") => foto(l, t, [{ nome: "As notas, de 1 a 5", itens: [item("chance", String(a), l === 1 && a !== c ? "atual" : ""), item("estrago", String(b), l === 1 && b !== e ? "atual" : "")] }, { nome: "O cuidado", itens: l === 0 ? [] : [item(cuidado, l === 1 ? "entrou" : "em uso", l === 1 ? "atual" : "pronto")] }], [conta("Risco bruto", diz(c * e)), conta("Risco que sobra", r)]);
      ver(0, textos[0], c, e); ver(1, textos[1], c2, e2); ver(2, textos[2], c2, e2, diz(c2 * e2));
    },
  });
  const R = [["e-mail invadido", 4, 4], ["disco queima", 3, 5], ["falta de luz", 5, 2], ["enchente", 1, 5]];
  return motor({
    email: risco("O e-mail invadido", 4, 4, "segunda prova", 1, 4, ["Por causa da senha repetida, podem entrar no e-mail e pedir dinheiro aos clientes.", "A segunda prova mexe na chance: de 4 para 1. Se entrarem, o estrago é o mesmo.", "Sobra 1 × 4 = 4. Não é zero, e agora se sabe quanto é."]),
    disco: risco("O disco que queima", 3, 5, "cópia testada", 3, 2, ["Por causa do disco velho, o servidor pode parar, e as fichas podem sumir.", "A cópia não impede o disco de queimar. Ela mexe no estrago: de 5 para 2.", "Sobra 3 × 2 = 6. O disco vai queimar um dia, e a clínica volta."]),
    fila: {
      titulo: "A lista em ordem",
      codigo: ["ponha do maior para o menor", "estrago 5: olhe à parte"],
      rodar(foto) {
        const o = [...R].sort((a, b) => b[1] * b[2] - a[1] * a[2]);
        const ver = (l, t, est) => foto(l, t, [{ nome: "Chance × estrago", itens: o.map((r, i) => item(r[0], `${r[1]} × ${r[2]} = ${r[1] * r[2]}`, est(r, i))) }], [conta("Olhar à parte", l === 0 ? "…" : o.filter((r) => r[2] === 5).length)]);
        ver(0, "O e-mail e o disco vão na frente: 16 e 15.", (r, i) => (i < 2 ? "atual" : ""));
        ver(0, "A enchente ficou por último, com 5. Parece o menor problema.", (r, i) => (i === 3 ? "atual" : ""));
        ver(1, "Mas o estrago dela é 5: fecha a clínica. A multiplicação esconde os raros e terríveis.", (r) => (r[2] === 5 ? "marcado" : ""));
      },
    },
    dinheiro: {
      titulo: "A conta em reais",
      codigo: ["prejuízo × vezes por ano: a perda", "faça a mesma conta com o cuidado", "desconte o custo do cuidado", "aguenta o pior dia?"],
      rodar(foto) {
        const reais = (n) => `R$ ${n.toLocaleString("pt-BR")}`, hoje = 6000 * 0.5, com = 800 * 0.5;
        const ver = (l, t, it, s, mais = []) => foto(l, t, [{ nome: "Por ano", itens: it }, ...mais], [conta("Sobra por ano", s)]);
        ver(0, "O disco queima uma vez a cada dois anos, e custa 6.000. Por ano: 6.000 × 0,5.", [item("sem a cópia", reais(hoje), "atual")], "…");
        ver(1, "Com a cópia, cada vez custa 800. Por ano: 800 × 0,5.", [item("sem a cópia", reais(hoje)), item("com a cópia", reais(com), "atual")], "…");
        ver(2, "A cópia custa 1.200 por ano. 3.000 − 400 − 1.200 = 1.400. Compensa.", [item("sem a cópia", reais(hoje)), item("com a cópia", reais(com)), item("custo da cópia", reais(1200), "atual")], reais(hoje - com - 1200));
        ver(3, "E se 6.000 de uma vez fecham a clínica? Aí a cópia vale mesmo que a conta só empatasse.", [item("sem a cópia", reais(hoje)), item("com a cópia", reais(com)), item("custo da cópia", reais(1200))], reais(hoje - com - 1200), [{ nome: "De uma vez", itens: [item("o dia em que queima", reais(6000), "marcado")] }]);
      },
    },
  });
})();
