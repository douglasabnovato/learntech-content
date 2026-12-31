// A chance de ver um defeito, o defeito raro, a faixa de 95% (Wilson) e a nota do SUS. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 0) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
  const vistos = (n, p) => 1 - (1 - p) ** n;
  const pessoasPara = (alvo, p) => Math.ceil(Math.log(1 - alvo) / Math.log(1 - p));
  const wilson = (certos, n, z = 1.96) => { const p = certos / n; const d = 1 + (z * z) / n; const meio = (p + (z * z) / (2 * n)) / d; const largo = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d; return [Math.max(0, meio - largo), Math.min(1, meio + largo)]; };
  const pct = (x, casas = 0) => `${br(100 * x, casas)}%`;
  return motor({
    cinco: {
      titulo: "Mais uma pessoa",
      codigo: ["escapa = 0,69 × 0,69 × …", "vê = 1 − escapa"],
      rodar(foto) {
        const ver = (linha, texto, ate, sabe = true) => foto(linha, texto, [{ nome: "Chance de ver, com cada grupo", itens: [1, 2, 3, 4, 5].map((n) => item(`${n}`, n <= ate && sabe ? pct(vistos(n, 0.31)) : "?", n === ate && sabe ? "atual" : "")) }], [conta("A última pessoa somou", sabe ? `${br(100 * (vistos(ate, 0.31) - vistos(ate - 1, 0.31)))} pontos` : "…")]);
        ver(0, "Um defeito aparece para 31% das pessoas. Com cinco, qual é a chance de vê-lo?", 0, false);
        ver(1, "Com uma pessoa, 31%.", 1);
        ver(1, "Com duas, 52%. A segunda somou menos que a primeira.", 2);
        ver(1, "Com três, 67%.", 3);
        ver(1, "Com quatro, 77%.", 4);
        ver(1, "Com cinco, 84%. A quinta somou só 7 pontos: melhor consertar e chamar outras cinco.", 5);
      },
    },
    raro: {
      titulo: "O defeito que quase ninguém vê",
      codigo: ["vê = 1 − (1 − p)ⁿ", "quantas pessoas para 85%?"],
      rodar(foto) {
        const TAXAS = [0.31, 0.1, 0.01];
        const ver = (linha, texto, valor, atual = -1) => foto(linha, texto, [{ nome: "Defeito que atinge", itens: TAXAS.map((p, i) => item(pct(p), valor(p, i), i === atual ? "atual" : "")) }], [conta("Pessoas para 85%, no de 1%", linha === 1 && atual === 2 ? pessoasPara(0.85, 0.01) : "…")]);
        ver(0, "Cinco pessoas testaram. Um defeito que atinge uma em cem apareceu?", () => "?");
        ver(0, "Quase nunca: 5% de chance. O de 10% aparece em 41% dos testes.", (p) => pct(vistos(5, p)));
        ver(0, "Com 15 pessoas, o raro sobe para 14%. Ainda escapa quase sempre.", (p) => pct(vistos(15, p), vistos(15, p) > 0.99 ? 1 : 0));
        ver(1, "Para 85% de chance: 6 pessoas no comum e 19 no de 10%.", (p, i) => (i < 2 ? `${pessoasPara(0.85, p)}` : "?"));
        ver(1, "E 189 no raro. Se ele apaga dados, procure-o de outro jeito.", (p) => `${pessoasPara(0.85, p)}`, 2);
      },
    },
    faixa: {
      titulo: "Todos conseguiram?",
      codigo: ["conta quem terminou", "calcula a faixa de 95%"],
      rodar(foto) {
        const GRUPOS = [[5, 5], [4, 5], [8, 10], [80, 100]];
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Terminaram, e a taxa real pode ser", itens: GRUPOS.map(([c, n], i) => item(`${c} de ${n}`, i < ate ? `${br(100 * wilson(c, n)[0])} a ${pct(wilson(c, n)[1])}` : "?", i === ate - 1 ? "atual" : "")) }], [conta("Largura da faixa", ate ? `${br(100 * (wilson(...GRUPOS[ate - 1])[1] - wilson(...GRUPOS[ate - 1])[0]))} pontos` : "…")]);
        ver(0, "Cinco de cinco terminaram. Dá para escrever “100% de sucesso”?", 0);
        ver(1, "Não. A taxa real pode ser só 57%: cinco acertos seguidos ainda cabem na sorte.", 1);
        ver(1, "Com 4 de 5, a faixa vai de 38% a 96%. Quase não informa.", 2);
        ver(1, "Com 8 de 10, os mesmos 80%, a faixa encolhe um pouco.", 3);
        ver(1, "Com 80 de 100, vai de 71% a 87%. Agora é uma medida.", 4);
      },
    },
    sus: {
      titulo: "A nota do SUS",
      codigo: ["ímpar: resposta − 1", "par: 5 − resposta", "nota = soma × 2,5"],
      rodar(foto) {
        const pontos = (r) => r.map((x, i) => (i % 2 ? 5 - x : x - 1));
        const soma = (l) => l.reduce((a, b) => a + b, 0);
        const ver = (linha, texto, r, mostra, nota = false) => { const p = pontos(r); const vale = (i) => mostra === "tudo" || (mostra === "impares" && i % 2 === 0); foto(linha, texto, [{ nome: "Frases: resposta e pontos", itens: r.map((x, i) => item(`${i + 1}`, vale(i) ? `${x} → ${p[i]}` : `${x}`, linha < 2 && vale(i) && (i % 2 === linha) ? "atual" : "")) }], [conta("Soma", soma(p.filter((_, i) => vale(i)))), conta("Nota", nota ? br(soma(p) * 2.5, 1) : "…")]); };
        const R = [4, 2, 4, 1, 4, 2, 5, 2, 4, 2];
        ver(2, "Dez respostas, de 1 a 5. As ímpares elogiam, e as pares criticam. Que nota dá?", R, "nada");
        ver(0, "Nas ímpares, a resposta menos 1: quanto mais concorda, melhor.", R, "impares");
        ver(1, "Nas pares, 5 menos a resposta: discordar da crítica é bom.", R, "tudo");
        ver(2, "São 32 pontos × 2,5 = 80. De 0 a 100, e não é porcentagem.", R, "tudo", true);
        ver(2, "E quem marca 5 em tudo? Elogia e critica igual: 50. Provavelmente não leu.", R.map(() => 5), "tudo", true);
      },
    },
  });
})();
