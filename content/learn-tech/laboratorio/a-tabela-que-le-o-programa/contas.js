// As duas leituras com tabela, um erro e um conflito. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LL = { E: { n: "T E'", "(": "T E'" }, "E'": { "+": "+ T E'", ")": "", $: "" }, T: { n: "F T'", "(": "F T'" }, "T'": { "+": "", "*": "* F T'", ")": "", $: "" }, F: { n: "n", "(": "( E )" } };
  function descer(texto) {
    const pilha = ["$", "E"];
    const letras = [...texto, "$"];
    const fotos = [];
    for (let i = 0; pilha.length;) {
      const antes = [...pilha].reverse();
      const topo = pilha.pop();
      const falta = letras.slice(i).join("");
      const cabe = LL[topo];
      const erro = cabe ? !(letras[i] in cabe) : topo !== letras[i];
      if (erro) { fotos.push({ pilha: antes, falta, faz: `esperava ${cabe ? Object.keys(cabe).join(" ou ") : topo}, veio ${letras[i]}`, erro }); break; }
      if (cabe) { fotos.push({ pilha: antes, falta, faz: `${topo} → ${cabe[letras[i]] || "ε"}` }); pilha.push(...cabe[letras[i]].split(" ").filter(Boolean).reverse()); }
      else { fotos.push({ pilha: antes, falta, faz: topo === "$" ? "fim" : `confere ${topo}` }); i++; }
    }
    return fotos;
  }
  const REGRAS = [null, ["E", 3, "E + T"], ["E", 1, "T"], ["T", 3, "T * F"], ["T", 1, "F"], ["F", 1, "n"], ["F", 3, "( E )"]];
  const todos = (r, l) => Object.fromEntries([...l].map((c) => [c, r]));
  const LR = [{ n: "e4", "(": "e5" }, { "+": "e6", $: "aceita" }, { ...todos("r2", "+)$"), "*": "e7" }, todos("r4", "+*)$"), todos("r5", "+*)$"), { n: "e4", "(": "e5" }, { n: "e4", "(": "e5" }, { n: "e4", "(": "e5" }, { "+": "e6", ")": "e11" }, { ...todos("r1", "+)$"), "*": "e7" }, todos("r3", "+*)$"), todos("r6", "+*)$")];
  const IR = { 0: { E: 1, T: 2, F: 3 }, 5: { E: 8, T: 2, F: 3 }, 6: { T: 9, F: 3 }, 7: { F: 10 } };
  function subir(texto) {
    const estados = [0];
    const pilha = [];
    const letras = [...texto, "$"];
    const fotos = [];
    for (let i = 0; ;) {
      const a = LR[estados.at(-1)][letras[i]];
      const foto = { pilha: [...pilha], falta: letras.slice(i).join("") };
      if (a === "aceita") return [...fotos, { ...foto, faz: "aceita" }];
      const n = Number(a.slice(1));
      if (a[0] === "e") { fotos.push({ ...foto, faz: `empilha ${letras[i]}` }); estados.push(n); pilha.push(letras[i++]); }
      else { const [nome, tam, lado] = REGRAS[n]; fotos.push({ ...foto, faz: `reduz ${nome} → ${lado}` }); estados.splice(-tam); pilha.splice(-tam); estados.push(IR[estados.at(-1)][nome]); pilha.push(nome); }
    }
  }
  const mostra = (foto, fotos, nome) => (linha, texto, n, sabe = true) => { const f = fotos[n]; const topo = nome.includes("começo") ? 0 : f.pilha.length - 1; foto(linha, texto, [{ nome, itens: f.pilha.length ? f.pilha.map((s, i) => item(s, "", i === topo ? (f.erro && sabe ? "marcado" : "atual") : "")) : [item("vazia", "", "nada")] }, { nome: "Falta ler", itens: [...f.falta].map((c) => item(c)) }], [conta("Faz", sabe ? f.faz : "…"), conta("Passo", `${n + 1} de ${fotos.length}`)]); };
  return motor({
    ll: {
      titulo: "De cima para baixo",
      codigo: ["topo é nome: a letra escolhe a regra", "topo é letra: confere e tira", "nada mais cabe: some"],
      rodar(foto) {
        const v = mostra(foto, descer("n+n"), "Pilha, com o topo no começo");
        v(0, "Na pilha, só o E. A próxima letra é n. Que regra a tabela manda usar?", 0, false);
        v(0, "Com n à frente, o E vira T E'.", 0);
        v(0, "O T vira F T', e depois o F vira n.", 2);
        v(1, "No topo, uma letra igual à do texto: tira as duas.", 3);
        v(2, "Vem um +, e o T' não começa por ele. Ele some.", 4);
        v(0, "O E' começa por +: entra a regra da soma.", 5);
        v(2, "O segundo n foi lido. Só resta o fim, e o T' some.", 10);
        v(1, "Pilha e texto acabaram juntos. Aceito.", 12);
      },
    },
    lr: {
      titulo: "De baixo para cima",
      codigo: ["empilhe a próxima letra", "o topo é o fim de uma regra? reduza", "depois do E nunca vem *"],
      rodar(foto) {
        const v = mostra(foto, subir("n+n*n"), "Pilha, com o topo no fim");
        v(0, "A pilha está vazia. A leitura junta as letras até sobrar só o E.", 0);
        v(1, "O n é um F. Troque.", 1);
        v(1, "O F vira T, e o T vira E, porque vem um +.", 3);
        v(2, "Na pilha, E + T. À frente, um *. Reduz para E, ou empilha?", 8, false);
        v(2, "Empilha. Se reduzisse, a soma sairia antes da multiplicação.", 8);
        v(1, "Agora T * F está no topo: vira T.", 11);
        v(1, "E só então E + T vira E.", 12);
        v(1, "Sobrou o E, e o texto acabou.", 13);
      },
    },
    erro: {
      titulo: "O erro com nome",
      codigo: ["olhe a casa do topo com a letra", "traço: diga o que cabia"],
      rodar(foto) {
        const a = descer("n+*");
        const b = descer("(n");
        const v = mostra(foto, a, "Pilha, com o topo no começo");
        const w = mostra(foto, b, "Pilha, com o topo no começo");
        v(0, "Depois de n+, veio um *. O que a tabela pode dizer?", a.length - 1, false);
        v(1, "A linha do T só tem n e parêntese. A mensagem sai dela.", a.length - 1);
        w(0, "E em (n, com o texto acabado?", b.length - 1, false);
        w(1, "Na pilha ainda está o fecha-parêntese. É ele que falta.", b.length - 1);
      },
    },
    conflito: {
      titulo: "Duas ordens na mesma casa",
      codigo: ["E → E + E | E * E | n", "empilhar: o * é feito antes", "reduzir: o + é feito antes"],
      rodar(foto) {
        const ver = (linha, texto, n, estados = ["", ""]) => foto(linha, texto, [{ nome: "Pilha, com o topo no fim", itens: ["E", "+", "E"].map((s) => item(s)) }, { nome: "Com * à frente, em 2+3*4", itens: [item("empilhar", n > 0 ? `dá ${2 + 3 * 4}` : "?", estados[0]), item("reduzir", n > 1 ? `dá ${(2 + 3) * 4}` : "?", estados[1])] }], [conta("Ordens na casa", n > 1 ? 2 : "…")]);
        ver(0, "Na gramática ambígua, a pilha tem E + E, e vem um *. O que a tabela manda?", 0);
        ver(1, "Pode empilhar: a multiplicação sai primeiro.", 1, ["atual", ""]);
        ver(2, "E também pode reduzir: a soma sai primeiro. É um conflito.", 2, ["", "atual"]);
        ver(0, "Diga que o * é mais forte, ou use um andar para cada força.", 2, ["pronto", "marcado"]);
      },
    },
  });
})();
