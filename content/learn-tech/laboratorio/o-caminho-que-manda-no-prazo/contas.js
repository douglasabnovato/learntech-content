// A rede da feira: ida, volta, atrasos e o corte da divulgação. As folgas saem da conta, e não de uma lista. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const FEIRA = { A: [2, ""], B: [5, "A"], C: [6, "A"], D: [3, "A"], E: [7, "BD"], F: [2, "BC"], G: [1, "EF"] };
  const NOME = { A: "regras", B: "pátio", C: "expositores", D: "cartaz", E: "divulgar", F: "mapa", G: "o dia" };
  const IDS = Object.keys(FEIRA);
  // Na ida, cada tarefa começa quando acaba a última que ela espera. Na volta, acaba quando começa a primeira que espera por ela.
  function rede(dias = {}) {
    const d = (t) => dias[t] ?? FEIRA[t][0];
    const cedo = {};
    for (const t of IDS) cedo[t] = Math.max(0, ...[...FEIRA[t][1]].map((p) => cedo[p] + d(p)));
    const fim = Math.max(...IDS.map((t) => cedo[t] + d(t)));
    const tarde = {};
    for (const t of [...IDS].reverse()) tarde[t] = Math.min(fim, ...IDS.filter((s) => FEIRA[s][1].includes(t)).map((s) => tarde[s])) - d(t);
    return { d, cedo, tarde, fim, folga: (t) => tarde[t] - cedo[t] };
  }
  const emDias = (n) => `${n} ${n === 1 ? "dia" : "dias"}`;
  const nome = (t) => `${t} ${NOME[t]}`;
  return motor({
    ida: {
      titulo: "Ida: quando começa?",
      codigo: ["sem espera: começa em 0", "senão: começa quando acaba a última que espera", "acaba = começa + dias"],
      rodar(foto) {
        const r = rede();
        const ver = (linha, texto, feitos, agora = "") => foto(linha, texto, [{ nome: "Começa e acaba", itens: IDS.map((t) => item(nome(t), feitos.includes(t) ? `${r.cedo[t]} a ${r.cedo[t] + r.d(t)}` : emDias(r.d(t)), agora.includes(t) ? "atual" : "")) }], [conta("Prazo", feitos.includes("G") ? `${r.fim} dias` : "…")]);
        ver(undefined, "Sete tarefas, 26 dias somados. Em quantos dias a feira fica pronta?", "");
        ver(0, "As regras não esperam nada: de 0 a 2.", "A", "A");
        ver(1, "Pátio, expositores e cartaz esperam só as regras. Os três começam em 2.", "ABCD", "BCD");
        ver(1, "Divulgar espera o pátio, que acaba em 7, e o cartaz, em 5. Começa em 7.", "ABCDE", "E");
        ver(1, "O mapa espera o pátio e os expositores. Começa em 8.", "ABCDEF", "F");
        ver(2, "O dia da feira espera a divulgação, que acaba em 14. Fica pronta em 15.", "ABCDEFG", "G");
      },
    },
    volta: {
      titulo: "Volta: quanta folga?",
      codigo: ["comece do fim", "folga = começa tarde − começa cedo", "folga zero: caminho crítico"],
      rodar(foto) {
        const r = rede();
        const ver = (linha, texto, feitos, fim = false) => foto(linha, texto, [{ nome: "Folga de cada tarefa", itens: IDS.map((t) => item(nome(t), feitos.includes(t) ? `${r.folga(t)}` : "?", !feitos.includes(t) ? "" : r.folga(t) === 0 && fim ? "marcado" : fim ? "" : t === feitos[0] ? "atual" : "")) }], [conta("Sem folga", feitos ? [...feitos].filter((t) => r.folga(t) === 0).length : "…")]);
        ver(undefined, "Que tarefas podem atrasar sem atrasar a feira?", "");
        ver(0, "Do fim: o dia e a divulgação não têm folga nenhuma.", "EG");
        ver(1, "O mapa pode começar em 8 ou em 12: folga de 4.", "FEG");
        ver(1, "O cartaz pode esperar 2 dias. Os expositores, 4.", "CDFEG");
        ver(2, "Pátio e regras: zero. O caminho é A, B, E, G. Atrasou nele, atrasa a feira.", "ABCDEFG", true);
      },
    },
    atrasa: {
      titulo: "Atrase uma tarefa",
      codigo: ["some o atraso à tarefa", "refaça a ida", "o prazo mudou?"],
      rodar(foto) {
        const base = rede();
        const ver = (linha, texto, atraso = {}, sabe = true) => { const r = rede(Object.fromEntries(Object.entries(atraso).map(([t, n]) => [t, FEIRA[t][0] + n]))); foto(linha, texto, [{ nome: "Tarefas", itens: IDS.map((t) => item(nome(t), atraso[t] ? `${emDias(r.d(t))}, +${atraso[t]}` : emDias(r.d(t)), atraso[t] ? "atual" : "")) }], [conta("Prazo", sabe ? `${r.fim} dias` : "…"), conta("A feira atrasa", sabe ? `${r.fim - base.fim}` : "…")]); };
        ver(undefined, "O cartaz atrasa 2 dias, e o pátio, 1. Qual dos dois atrasos muda a feira?", {}, true);
        ver(1, "O cartaz, 2 dias: nada muda. A folga dele era de 2.", { D: 2 });
        ver(1, "O pátio, 1 dia: a feira atrasa 1. Ele não tem folga.", { B: 1 });
        ver(1, "O cartaz, 3 dias: passou da folga, e a feira atrasa 1.", { D: 3 });
        ver(2, "Expositores e mapa, 3 cada. A folga de 4 é a mesma para os dois: atrasa 2.", { C: 3, F: 3 });
      },
    },
    corta: {
      titulo: "Encurte a divulgação",
      codigo: ["corte um dia na tarefa crítica", "refaça os caminhos", "outro empatou? cortar aqui não adianta mais"],
      rodar(foto) {
        const CAMINHOS = ["ABEG", "ADEG", "ACFG", "ABFG"];
        const ver = (linha, texto, e, sabe = true) => { const r = rede({ E: e }); const soma = (c) => [...c].reduce((s, t) => s + r.d(t), 0); foto(linha, texto, [{ nome: "Dias de cada caminho", itens: CAMINHOS.map((c) => item([...c].join(", "), sabe ? `${soma(c)}` : "?", sabe && soma(c) === r.fim ? "marcado" : "")) }], [conta("Divulgar", `${e} dias`), conta("Prazo", sabe ? `${r.fim} dias` : "…")]); };
        ver(undefined, "Divulgar leva 7 dias. Se levar 2, a feira sai 5 dias antes?", 7);
        ver(0, "Em 5 dias, o prazo cai de 15 para 13.", 5);
        ver(0, "Em 3, cai para 11. E o caminho dos expositores empatou.", 3);
        ver(2, "Em 2 dias, continua 11. Quem manda agora é o outro caminho.", 2);
      },
    },
  });
})();
