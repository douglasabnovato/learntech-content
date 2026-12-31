// Pôr em fila, andar pelas diagonais, trocar a diagonal e completar as setas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const inteiro = (n) => (n % 2 ? (n + 1) / 2 : -n / 2);
  const menos = (n) => (n < 0 ? `−${-n}` : String(n));
  const lugar = (x, y) => ((x + y) * (x + y + 1)) / 2 + y;
  const FILA = ["0101", "1111", "0000", "0011"];
  const fecho = (r) => { const f = [...r]; for (let n = -1; n !== f.length;) { n = f.length; for (const [a, b] of [...f]) for (const [c, d] of [...f]) if (b === c && !f.some(([x, y]) => x === a && y === d)) f.push([a, d]); } return f; };
  return motor({
    inteiros: {
      titulo: "Os inteiros em fila",
      codigo: ["um lugar para cada um", "positivos e negativos, alternados", "todo número tem um lugar"],
      rodar(foto) {
        const ver = (linha, texto, valores, n, onde) => foto(linha, texto, [{ nome: "Fila", itens: valores.map((v, i) => item(`lugar ${i}`, i < n ? menos(v) : "?", v === onde && i < n ? "atual" : "")) }], [conta("Lugar do −2", onde === -2 ? valores.indexOf(-2) : onde === null ? "nenhum" : "…")]);
        const certa = Array.from({ length: 7 }, (_, i) => inteiro(i));
        ver(undefined, "Há infinitos números para cada lado do zero. Cabem todos numa fila só?", certa, 0);
        ver(0, "Se for 0, 1, 2, 3…, os negativos nunca chegam.", [0, 1, 2, 3, 4, 5, 6], 7, null);
        ver(1, "Alterne: 0, 1, −1, 2, −2…", certa, 5);
        ver(2, "O −2 fica no lugar 4. Qualquer inteiro tem o seu.", certa, 7, -2);
      },
    },
    pares: {
      titulo: "Os pares em fila",
      codigo: ["junte os pares de mesma soma", "uma diagonal de cada vez", "cada diagonal acaba"],
      rodar(foto) {
        const ver = (linha, texto, somas, atual) => foto(linha, texto, somas.map((s) => ({ nome: `Soma ${s}`, itens: Array.from({ length: s + 1 }, (_, y) => item(`(${s - y}, ${y})`, `lugar ${lugar(s - y, y)}`, s === atual ? "atual" : "")) })), [conta("Pares na fila", somas.reduce((n, s) => n + s + 1, 0))]);
        foto(undefined, "Uma tabela sem fim para a direita e para baixo. Como pôr os pares em fila?", [{ nome: "Primeira linha", itens: [0, 1, 2, 3].map((y) => item(`(0, ${y})`, "e continua")) }], [conta("Pares na fila", "…")]);
        ver(0, "Por linha, a primeira não acaba. Vá pela soma. Soma 0: um par.", [0], 0);
        ver(1, "Soma 1: dois pares.", [0, 1], 1);
        ver(1, "Soma 2: três pares.", [0, 1, 2], 2);
        ver(2, "Soma 3: quatro. O (2, 1) está no lugar 7. Todo par chega.", [0, 1, 2, 3], 3);
      },
    },
    diagonal: {
      titulo: "A que ficou de fora",
      codigo: ["alguém diz: a fila tem todas", "leia a diagonal", "troque 0 por 1, e 1 por 0", "ela difere de cada linha"],
      rodar(foto) {
        const troca = (c) => (c === "1" ? "0" : "1");
        const nova = FILA.map((l, i) => troca(l[i])).join("");
        const ver = (linha, texto, n, mostra) => foto(linha, texto, FILA.map((l, k) => ({ nome: `Linha ${k + 1}`, itens: [...l].map((c, i) => item(c, "", i === k && k < n ? "atual" : "")) })), [conta("Diagonal", n ? FILA.slice(0, n).map((l, i) => l[i]).join("") : "…"), conta("Sequência nova", mostra ? nova : "…")]);
        ver(0, "Este é o começo de uma fila com todas as sequências de 0 e 1. Falta alguma?", 0);
        ver(1, "Leia a primeira letra da primeira linha, a segunda da segunda…", 2);
        ver(1, "Eis a diagonal.", 4);
        ver(2, "Troque tudo.", 4, true);
        ver(3, "Ela difere da linha 1 no lugar 1, da 2 no lugar 2… Não está na fila.", 4, true);
      },
    },
    fecho: {
      titulo: "As setas que faltam",
      codigo: ["a depende de b, b de c, c de d", "a → b e b → c? ponha a → c", "repita até nada mudar"],
      rodar(foto) {
        const R = [["a", "b"], ["b", "c"], ["c", "d"]];
        const todas = fecho(R);
        const L = { a: [30, 75], b: [115, 25], c: [205, 25], d: [290, 75] };
        const ver = (linha, texto, setas, novas) => foto(linha, texto, [{ nome: "Pares", itens: setas.map(([a, b]) => item(`${a} → ${b}`, "", novas.includes(a + b) ? "atual" : "")) }], [conta("Pares", setas.length)], Passos.mapa(L, setas, 110, {}, (a, b) => (novas.includes(a + b) ? "atual" : ""), () => "", true));
        ver(0, "Mexeram no d. Quem pode quebrar? Conte também as indiretas.", R, []);
        ver(1, "a depende de b, que depende de c. Falta a seta de a para c.", [...R, ["a", "c"]], ["ac"]);
        ver(1, "Do mesmo jeito, falta a de b para d.", [...R, ["a", "c"], ["b", "d"]], ["bd"]);
        ver(2, "E, com essas, a de a para d. Três setas viraram seis.", [...R, ["a", "c"], ["b", "d"], ...todas.filter(([a, b]) => a + b === "ad")], ["ad"]);
      },
    },
  });
})();
