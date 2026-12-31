// A tabela CYK, duas pilhas que fazem uma fita, a troca de nomes por valores e o programa teimoso. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const G = { S: ["AB", "AC", "SS"], C: ["SB"], A: ["("], B: [")"] };
  function cyk(t) {
    const quem = (x) => Object.keys(G).filter((n) => G[n].includes(x));
    const r = {};
    for (let i = 0; i < t.length; i++) r[`${i},1`] = quem(t[i]);
    for (let n = 2; n <= t.length; n++)
      for (let i = 0; i + n <= t.length; i++) {
        const s = new Set();
        for (let k = 1; k < n; k++) for (const x of r[`${i},${k}`]) for (const y of r[`${i + k},${n - k}`]) quem(x + y).forEach((q) => s.add(q));
        r[`${i},${n}`] = [...s];
      }
    return r;
  }
  const TABELA = { início: { a: ["procura b", "x", "D"], y: ["confere", "y", "D"], _: ["sim", "_", "D"] }, "procura b": { a: ["procura b", "a", "D"], y: ["procura b", "y", "D"], b: ["procura c", "y", "D"] }, "procura c": { b: ["procura c", "b", "D"], z: ["procura c", "z", "D"], c: ["volta", "z", "E"] }, volta: { a: ["volta", "a", "E"], b: ["volta", "b", "E"], y: ["volta", "y", "E"], z: ["volta", "z", "E"], x: ["início", "x", "D"] }, confere: { y: ["confere", "y", "D"], z: ["confere", "z", "D"], _: ["sim", "_", "D"] } };
  function fita(texto) {
    const esq = [];
    const dir = [...texto].reverse();
    const fotos = [{ estado: "início", esq: [], dir: [...dir] }];
    for (let e = "início"; e !== "sim";) {
      const [novo, x, lado] = TABELA[e][dir.pop() ?? "_"];
      e = novo;
      if (lado === "D") esq.push(x);
      else dir.push(x, esq.pop() ?? "_");
      fotos.push({ estado: e, esq: [...esq], dir: [...dir] });
    }
    return fotos;
  }
  return motor({
    cyk: {
      titulo: "A tabela de (())",
      codigo: ["tamanho 1: quem gera cada letra?", "tamanho maior: parta em dois", "quem gera o par? anote", "o texto inteiro sai do S?"],
      rodar(foto) {
        const t = "(())";
        const r = cyk(t);
        const ver = (linha, texto, ate) => foto(linha, texto, Array.from({ length: Math.max(ate, 1) }, (_, k) => k + 1).map((n) => ({ nome: `Tamanho ${n}`, itens: Array.from({ length: t.length - n + 1 }, (_, i) => item(t.slice(i, i + n), ate === 0 ? "?" : r[`${i},${n}`].join(" e ") || "ninguém", n === ate && r[`${i},${n}`].length ? "atual" : "")) })), [conta("Aceito?", ate === 4 ? (r["0,4"].includes("S") ? "sim" : "não") : "…")]);
        ver(undefined, "S vira AB, AC ou SS. C vira SB. A é ( e B é ). Dá para montar (())?", 0);
        ver(0, "Cada abertura sai do A, e cada fechamento, do B.", 1);
        ver(1, "De dois em dois, só o par do meio serve: A e B dão S.", 2);
        ver(2, "De três em três: S seguido de B dá C.", 3);
        ver(3, "O texto todo: A seguido de C dá S. Aceito.", 4);
      },
    },
    pilhas: {
      titulo: "Duas pilhas",
      codigo: ["risque um a: vira x", "risque um b: vira y", "risque um c: vira z", "volte e confira se sobrou"],
      rodar(foto) {
        const f = fita("abc");
        const ver = (linha, texto, n) => { const { estado, esq, dir } = f[n]; foto(linha, texto, [{ nome: "Pilha da esquerda, com o topo no fim", itens: esq.length ? esq.map((c, i) => item(c === "_" ? "fim" : c, "", i === esq.length - 1 ? "atual" : "")) : [item("vazia", "", "nada")] }, { nome: "Pilha da direita, com o topo no começo", itens: dir.length ? [...dir].reverse().map((c) => item(c)) : [item("vazia", "", "nada")] }], [conta("Estado", estado), conta("Passos", n)]); };
        const quando = (e, de = 0) => f.findIndex((x, i) => i >= de && x.estado === e);
        ver(undefined, "O texto abc começa na pilha da direita. Como contar três letras com duas pilhas?", 0);
        ver(0, "O a sai da direita, vira x e vai para a esquerda. É andar numa fita.", quando("procura b"));
        ver(1, "O b vira y.", quando("procura c"));
        ver(2, "O c vira z, e a máquina anda para trás, até achar o x.", quando("volta"));
        ver(3, "De volta depois do x. Se ali estiver um y, não há mais a.", quando("início", 1));
        ver(3, "Passou por y e z e chegou ao fim. Nada sobrou: aceita.", f.length - 1);
      },
    },
    lambda: {
      titulo: "Contar com funções",
      codigo: ["2 é: faça duas vezes", "aplicar é trocar o nome pelo valor", "nome igual? mude antes"],
      rodar(foto) {
        const ver = (linha, texto, termos, atual, r = "…") => foto(linha, texto, [{ nome: "Trocas", itens: termos.map((t, i) => item(t, "", i === atual ? "atual" : i > atual && atual >= 0 ? "marcado" : "")) }], [conta("Resultado", r)]);
        const dois = (f) => (x) => f(f(x));
        const tres = (f) => (x) => f(f(f(x)));
        const vezes = (m) => (n) => (f) => m(n(f));
        ver(undefined, "λx.x x é a função que aplica x a ele mesmo. O que ela faz com y?", ["(λx.x x) y"], -1);
        ver(1, "Troque cada x pelo y.", ["(λx.x x) y", "y y"], 1, "y y");
        ver(2, "Aqui há dois y diferentes. O de dentro muda de nome antes da troca.", ["(λx.λy.x) y", "(λx.λa.x) y", "λa.y"], 2, "λa.y");
        ver(2, "Sem mudar, o y de fora viraria o de dentro. É outra função.", ["(λx.λy.x) y", "λy.y"], 0, "λy.y, errado");
        ver(0, "E o número? Duas vezes o \"três vezes\", com \"some 1\", a partir de 0.", ["vezes dois três"], 0, vezes(dois)(tres)((k) => k + 1)(0));
      },
    },
    teimoso: {
      titulo: "O programa teimoso",
      codigo: ["teimoso pergunta ao para: eu termino?", "resposta sim: roda para sempre", "resposta não: termina"],
      rodar(foto) {
        const teimoso = (resposta) => (resposta === "termina" ? "não termina" : "termina");
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "O que o para diz, e o que acontece", itens: ["termina", "não termina"].map((r, i) => item(`diz: ${r}`, i < n ? `e ele ${teimoso(r)}` : "?", i < n ? "marcado" : "")) }], [conta("Respostas certas", n ? ["termina", "não termina"].slice(0, n).filter((r) => teimoso(r) === r).length : "…")]);
        ver(0, "Suponha que para acerte sempre. O que ele diz do teimoso?", 0);
        ver(1, "Se disser que termina, o teimoso roda para sempre. Errou.", 1);
        ver(2, "Se disser que não termina, ele termina. Errou de novo.", 2);
        ver(undefined, "Não há terceira resposta. Então o para, que acertaria sempre, não existe.", 2);
      },
    },
  });
})();
