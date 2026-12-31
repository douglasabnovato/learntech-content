// Ler e gravar em duas tarefas: em fila, misturadas, com trava e as seis ordens. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const roda = (ordem, ver = () => {}) => {
    let total = 0; const lido = {}, fez = { A: 0, B: 0 };
    [...ordem].forEach((q, k) => { if (fez[q]++ === 0) lido[q] = total; else total = lido[q] + 1; ver({ q, k, total, lido, fez }); });
    return total;
  };
  const cena = (titulo, ordem, textos) => ({
    titulo,
    codigo: ["primeira vez: leia o total", "segunda vez: grave o lido mais 1", "acabou: confira"],
    rodar(foto) {
      const fila = (k) => ({ nome: "De quem é a vez", itens: [...ordem].map((q, i) => item(`${i + 1}º: ${q}`, [...ordem].slice(0, i).includes(q) ? "grava" : "lê", i === k ? "atual" : i < k ? "pronto" : "")) });
      const tarefas = (lido = {}, fez = {}) => ({ nome: "O que cada uma tem na mão", itens: ["A", "B"].map((q) => item(`tarefa ${q}`, fez[q] === 2 ? "acabou" : q in lido ? `leu ${lido[q]}` : "nada")) });
      foto(0, textos[0], [fila(-1), tarefas()], [conta("Total", 0)]);
      let fim; roda(ordem, (e) => { fim = { lido: { ...e.lido }, fez: { ...e.fez }, total: e.total }; foto(e.fez[e.q] === 1 ? 0 : 1, textos[e.k + 1], [fila(e.k), tarefas(fim.lido, fim.fez)], [conta("Total", e.total)]); });
      foto(2, textos[5], [fila(4), tarefas(fim.lido, fim.fez)], [conta("Total", fim.total), conta("Visitas", 2)]);
    },
  });
  return motor({
    fila: cena("Uma de cada vez", "AABB", ["Duas visitas ao site. Cada tarefa lê o total e grava o total mais 1.", "A lê 0.", "A grava 1.", "B lê 1, já com a visita de A.", "B grava 2.", "Duas visitas, e o contador diz 2."]),
    mistura: cena("Misturadas", "ABAB", ["As mesmas duas tarefas, em outra ordem.", "A lê 0.", "B lê também 0, porque A ainda não gravou.", "A grava 1.", "B grava 0 mais 1. Também dá 1.", "Duas visitas, e o contador diz 1. Uma se perdeu, sem nenhum erro na tela."]),
    trava: {
      titulo: "Com a trava",
      codigo: ["trava livre: pegue e leia", "trava ocupada: espere", "grave e solte a trava"],
      rodar(foto) {
        const VEZ = ["A", "B", "A", "B", "B"], mao = { A: "nada", B: "nada" };
        let total = 0, dono = "", k = -1, espera = "";
        const ver = (l, t) => foto(l, t, [{ nome: "De quem é a vez", itens: VEZ.map((q, i) => item(`${i + 1}º: ${q}`, "", i === k ? "atual" : i < k ? "pronto" : "")) }, { nome: "O que cada uma tem na mão", itens: ["A", "B"].map((q) => item(`tarefa ${q}`, mao[q], q === espera ? "marcado" : "")) }], [conta("Trava", dono ? `com ${dono}` : "livre"), conta("Total", total)]);
        ver(0, "Agora, ler e gravar só com a trava na mão. A ordem começa misturada: A, B, A.");
        k = 0; dono = "A"; mao.A = "leu 0"; ver(0, "A pega a trava e lê 0.");
        k = 1; espera = "B"; mao.B = "espera"; ver(1, "B quer entrar, mas a trava está com A. Espera, sem ler nada.");
        k = 2; total = 1; dono = ""; mao.A = "acabou"; ver(2, "A grava 1 e solta a trava.");
        k = 3; dono = "B"; espera = ""; mao.B = "leu 1"; ver(0, "B pega a trava e lê 1, o valor certo.");
        k = 4; total = 2; dono = ""; mao.B = "acabou"; ver(2, "B grava 2 e solta. Duas visitas, total 2.");
      },
    },
    seis: {
      titulo: "As seis ordens",
      codigo: ["escolha uma ordem", "rode e anote o total", "conte as que deram 2"],
      rodar(foto) {
        const O = ["AABB", "ABAB", "ABBA", "BAAB", "BABA", "BBAA"], r = O.map((o) => roda(o));
        const ver = (l, t, k) => foto(l, t, [{ nome: "Os totais", itens: O.map((o, i) => item(o, i <= k ? `total ${r[i]}` : "", i === k && r[i] === 2 ? "atual" : i <= k ? (r[i] === 2 ? "pronto" : "marcado") : "")) }], [conta("Deram certo", r.filter((x, i) => i <= k && x === 2).length), conta("Testadas", Math.min(k + 1, 6))]);
        ver(0, "São seis ordens possíveis. Na primeira vez de cada letra, a tarefa lê; na segunda, grava.", -1);
        const T = ["A termina antes de B começar. Dá 2.", "Os dois leem antes de alguém gravar. Dá 1.", "Também: os dois leem 0. Dá 1.", "B lê, A lê, e só depois gravam. Dá 1.", "O mesmo defeito, com B na frente. Dá 1.", "B termina antes de A começar. Dá 2."];
        O.forEach((_, k) => ver(1, T[k], k));
        ver(2, "Só 2 de 6 dão certo. Um teste que passou uma vez não prova que o programa está certo.", 6);
      },
    },
  });
})();
