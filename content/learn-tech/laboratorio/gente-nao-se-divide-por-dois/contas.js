// Trabalho, duração e unidades; caber em três pessoas; a ordem errada; e a tabela de letras. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  const TAREFAS = [["A", 2, "", 1], ["B", 5, "A", 1], ["C", 6, "A", 2], ["D", 3, "A", 2], ["E", 7, "BD", 1], ["F", 2, "BC", 2], ["G", 1, "EF", 3]];
  // naoAntes segura o começo de uma tarefa, para ela esperar por gente.
  function plano(naoAntes = {}) {
    const c = {};
    const dias = Object.fromEntries(TAREFAS.map(([t, d]) => [t, d]));
    for (const [t, , antes] of TAREFAS) c[t] = Math.max(naoAntes[t] ?? 0, ...[...antes].map((p) => c[p] + dias[p]), 0);
    const fim = Math.max(...TAREFAS.map(([t, d]) => c[t] + d));
    return { c, fim, gente: Array.from({ length: fim }, (_, dia) => TAREFAS.reduce((s, [t, d, , p]) => s + (c[t] <= dia && dia < c[t] + d ? p : 0), 0)) };
  }
  // Dias seguidos com a mesma gente viram uma caixa só.
  function trechos(gente) {
    const l = [];
    gente.forEach((n, i) => (l.at(-1)?.n === n ? (l.at(-1).ate = i + 1) : l.push({ n, de: i + 1, ate: i + 1 })));
    return l.map(({ n, de, ate }) => item(de === ate ? `dia ${de}` : `${de} a ${ate}`, `${n} ${n === 1 ? "pessoa" : "pessoas"}`, n > 3 ? "marcado" : "pronto"));
  }
  const ver3 = (foto) => (linha, texto, p, comecos, sabe = true) => foto(linha, texto, [{ nome: "Começo das tarefas em disputa", itens: ["C", "D", "E", "F"].map((t) => item(t, `depois do dia ${p.c[t]}`, comecos.includes(t) ? "atual" : "")) }, { nome: "Gente por dia", itens: sabe ? trechos(p.gente) : [item("dias 1 a 15", "?")] }], [conta("Dias com mais de 3", sabe ? p.gente.filter((n) => n > 3).length : "…"), conta("Prazo", `${p.fim} dias`)]);
  return motor({
    divide: {
      titulo: "Mais gente, menos dias?",
      codigo: ["dias = horas ÷ (8 × pessoas)", "o trabalho se divide?", "não: mais gente não muda o prazo"],
      rodar(foto) {
        const dias = (h, p) => h / (8 * p);
        const ver = (linha, texto, p, sabe = true, espera = "5 dias") => foto(linha, texto, [{ nome: "Com a mesma gente", itens: [item("montar mesas, 40 horas", sabe ? `${br(dias(40, p))} dias` : "?", sabe ? "atual" : ""), item("esperar a resposta da escola", sabe ? espera : "?", sabe && p > 1 ? "marcado" : "")] }], [conta("Pessoas", p)]);
        ver(undefined, "Duas tarefas de 5 dias, com uma pessoa em cada. O que acontece com duas?", 1);
        ver(0, "Montar cai para 2,5 dias. A escola responde quando responde.", 2);
        ver(0, "Com quatro, montar leva 1,25. A espera continua igual.", 4);
        ver(2, "Antes de pôr gente, pergunte: este trabalho se divide?", 4);
      },
    },
    caber: {
      titulo: "Caber em três pessoas",
      codigo: ["some a gente de cada dia", "passou de 3? mova quem tem folga", "o prazo mudou?"],
      rodar(foto) {
        const ver = ver3(foto);
        ver(undefined, "Tudo começa o mais cedo possível. A associação tem três pessoas. Cabe?", plano(), "", false);
        ver(0, "Não: dos dias 3 a 5, o plano pede cinco pessoas.", plano(), "");
        ver(1, "C, os expositores, tem folga. Ela espera o cartaz acabar, depois do dia 5.", plano({ C: 5 }), "C");
        ver(2, "Coube, e o prazo continua 15. Só mudou a ordem.", plano({ C: 5 }), "");
      },
    },
    ordem: {
      titulo: "A ordem errada",
      codigo: ["duas tarefas disputam a mesma gente", "passa quem tem menos folga", "refaça o prazo"],
      rodar(foto) {
        const ver = ver3(foto);
        const errado = plano({ D: 8, F: 11 });
        ver(0, "C tem folga de 4 dias, e D, o cartaz, de 2. E se C passar na frente?", plano(), "CD");
        ver(1, "O cartaz espera por gente e só começa depois do dia 8.", errado, "D");
        ver(2, "A divulgação espera o cartaz, e a feira acaba em 19. Quatro dias a mais.", errado, "E");
        ver(1, "Com o cartaz na frente, 15. As mesmas pessoas e as mesmas tarefas.", plano({ C: 5 }), "C");
      },
    },
    letras: {
      titulo: "Quem responde?",
      codigo: ["cada linha tem ao menos um F, de faz", "cada linha tem um A só, de aprova"],
      rodar(foto) {
        const linhas = [["pátio", "A F I C"], ["cartaz", "A I A C"], ["expositores", "A C I I"]];
        const certas = [["pátio", "A F I C"], ["cartaz", "A I F C"], ["expositores", "A F F I"]];
        const n = (l, x) => l[1].split(" ").filter((c) => c === x).length;
        const boa = (l) => n(l, "F") >= 1 && n(l, "A") === 1;
        const ver = (linha, texto, t, ate) => foto(linha, texto, [{ nome: "Coordenação, Ana, Beto, escola", itens: t.map((l, i) => item(l[0], l[1], i >= ate ? "" : boa(l) ? "pronto" : "marcado")) }], [conta("Linhas com falha", ate ? t.slice(0, ate).filter((l) => !boa(l)).length : "…")]);
        ver(undefined, "F faz, A aprova, C é consultado, I é informado. Que linhas têm problema?", linhas, 0);
        ver(1, "Pátio: Ana faz, e a coordenação aprova. Está certa.", linhas, 1);
        ver(1, "Cartaz: dois aprovam, e ninguém faz.", linhas, 2);
        ver(0, "Expositores: ninguém faz. Todos acham que é com o outro.", linhas, 3);
        ver(0, "Consertadas. Dois podem fazer; aprovar, só um.", certas, 3);
      },
    },
  });
})();
