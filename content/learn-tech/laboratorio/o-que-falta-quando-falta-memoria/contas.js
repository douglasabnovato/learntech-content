// Gavetas de menos, a pilha dos parênteses e o pedaço que se repete. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PAR = { ")": "(", "]": "[", "}": "{" };
  // As fotos da pilha, letra por letra.
  function pilhas(texto) {
    const p = [];
    const fotos = [{ p: [], r: "…" }];
    for (const [i, c] of [...texto].entries()) {
      if ("([{".includes(c)) p.push(c + i);
      else if (c in PAR && p.pop()?.[0] !== PAR[c]) { fotos.push({ p: [...p], r: `erro na posição ${i}`, i }); return fotos; }
      fotos.push({ p: [...p], r: "…" });
    }
    fotos.push({ p: [...p], r: p.length ? `ficou aberto na posição ${p.at(-1).slice(1)}` : "certo" });
    return fotos;
  }
  const mostra = (foto, texto) => (linha, frase, n) => {
    const { p, r, i } = pilhas(texto)[n];
    foto(linha, frase, [{ nome: "Texto", itens: [...texto].map((c, k) => item(c, `posição ${k}`, k === i ? "marcado" : k === n - 1 ? "atual" : "")) }, { nome: "Pilha, com o topo no fim", itens: p.length ? p.map((x, k) => item(x[0], `aberto em ${x.slice(1)}`, r.startsWith("ficou") && k === p.length - 1 ? "marcado" : "")) : [item("vazia", "", "nada")] }], [conta("Resposta", r)]);
  };
  return motor({
    gavetas: {
      titulo: "Seis textos, cinco estados",
      codigo: ["um estado para cada texto", "acabaram os estados", "feche os dois do mesmo jeito"],
      rodar(foto) {
        const ver = (linha, texto, n, final) => foto(linha, texto, [{ nome: "Estados", itens: [0, 1, 2, 3, 4].map((e) => { const quem = [0, 1, 2, 3, 4, 5].filter((k) => k < n && (k === 5 ? 2 : k) === e); return item(`estado ${e}`, quem.map((k) => ["nenhum", "1 aberto"][k] ?? `${k} abertos`).join(" e ") || "livre", quem.length > 1 ? "marcado" : quem.includes(n - 1) ? "atual" : ""); }) }, ...(final ? [{ nome: "Depois de fechar dois", itens: [item("(())", "certo", "pronto"), item("((((())", "sobram três", "marcado")] }] : [])], [conta("Textos guardados", n)]);
        ver(undefined, "A máquina tem cinco estados. Dá para guardar quantos parênteses abriram?", 0);
        ver(0, "Nenhum, um, dois, três e quatro abertos: um estado para cada.", 5);
        ver(1, "Cinco abertos: não há estado livre. Digamos que caiu junto com o dois.", 6);
        ver(2, "Feche dois. Do mesmo estado, a resposta é a mesma, e uma está errada.", 6, true);
      },
    },
    pilha: {
      titulo: "A pilha confere",
      codigo: ["abriu: ponha no topo", "fechou: tire o topo e compare", "acabou: a pilha está vazia?"],
      rodar(foto) {
        const ver = mostra(foto, "f(a[1])");
        ver(undefined, "f(a[1]) está certo? O que a pilha guarda no meio do caminho?", 0);
        ver(0, "Abriu parêntese. O f passou sem mexer na pilha.", 2);
        ver(0, "Abriu colchete: vai por cima.", 4);
        ver(1, "Fechou colchete. O topo é o par dele: sai.", 6);
        ver(1, "Fechou parêntese. Sai também.", 7);
        ver(2, "O texto acabou, e a pilha está vazia.", 8);
      },
    },
    erros: {
      titulo: "Onde está o erro",
      codigo: ["fechou: tire o topo e compare", "não é o par: erro aqui", "acabou e sobrou alguém: ficou aberto"],
      rodar(foto) {
        const um = mostra(foto, "([)]");
        const dois = mostra(foto, "((a)");
        um(undefined, "Dois abrem e dois fecham. ([)] está certo?", 2);
        um(1, "Veio ), e o topo era o colchete. As quantidades batem; a ordem, não.", 3);
        dois(0, "Agora ((a). Um parêntese fechou o de dentro.", 4);
        dois(2, "Sobrou o primeiro. Como a posição foi guardada, dá para apontar.", 5);
      },
    },
    repete: {
      titulo: "O pedaço que se repete",
      codigo: ["escolha dois pedaços perto um do outro", "repita os dois juntos", "as três quantidades ainda batem?"],
      rodar(foto) {
        const ver = (linha, texto, a, b, c, quem, sabe = true) => foto(linha, texto, [{ nome: "a".repeat(a) + "b".repeat(b) + "c".repeat(c), itens: [["a", a], ["b", b], ["c", c]].map(([l, n]) => item(l, `${n} vezes`, quem.includes(l) ? "atual" : "")) }], [conta("Iguais?", sabe === true ? (a === b && b === c ? "sim" : "não") : sabe)]);
        ver(undefined, "Três de cada. Os dois pedaços cabem em 3 letras seguidas. Dá para manter?", 3, 3, 3, "", "…");
        ver(0, "Perto do começo, os pedaços pegam um a e um b.", 3, 3, 3, "ab");
        ver(1, "Repita: quatro a, quatro b, e só três c.", 4, 4, 3, "ab");
        ver(1, "Mais para o fim, pegam um b e um c. Agora falta o a.", 3, 4, 4, "bc");
        ver(2, "Os três ao mesmo tempo, nunca: a janela não alcança. Uma pilha não basta.", 3, 3, 3, "", "só sem repetir");
      },
    },
  });
})();
