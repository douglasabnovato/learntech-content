// A máquina que aposta: todos os caminhos juntos, sem apostas, passo vazio e a corrida com quem volta atrás. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toLocaleString("pt-BR");
  const FIM110 = { inicial: "a", finais: ["d"], passos: { a: { 0: ["a"], 1: ["a", "b"] }, b: { 1: ["c"] }, c: { 0: ["d"] }, d: {} } };
  const SINAL = { inicial: "i", finais: ["n"], passos: { i: { "-": ["s"], "": ["s"] }, s: { D: ["n"] }, n: { D: ["n"] } } };
  const vazio = (m, l) => { const v = new Set(l); for (const e of v) for (const p of m.passos[e][""] ?? []) v.add(p); return [...v].sort(); };
  const le = (m, l, c) => vazio(m, l.flatMap((e) => m.passos[e][/\d/.test(c) && m === SINAL ? "D" : c] ?? []));
  const lista = (m, t) => [...t].reduce((l, c) => le(m, l, c), vazio(m, [m.inicial]));
  const letras = (t, n) => ({ nome: "Texto", itens: [...t].map((c, i) => item(c, i < n ? "lida" : "", i === n - 1 ? "atual" : "")) });
  const onde = (m, agora) => ({ nome: "Onde posso estar", itens: Object.keys(m.passos).map((e) => item(e, m.finais.includes(e) ? "final" : "", agora.includes(e) ? "atual" : m.finais.includes(e) ? "pronto" : "")) });
  const chaves = (l) => `{${l.join(", ")}}`;
  return motor({
    juntos: {
      titulo: "Todos os caminhos juntos",
      codigo: ["comece com a lista {a}", "leia a letra e ande com todos da lista", "há um final na lista? aceita"],
      rodar(foto) {
        const t = "0110";
        const ver = (linha, texto, n, r = "…") => foto(linha, texto, [letras(t, n), onde(FIM110, lista(FIM110, t.slice(0, n)))], [conta("Lista", chaves(lista(FIM110, t.slice(0, n)))), conta("Resposta", r)]);
        ver(0, "A máquina aceita o que termina em 110. Com 1, o a vai para a ou b. E 0110?", 0);
        ver(1, "Leu 0: do a só se vai ao a.", 1);
        ver(1, "Leu 1: este pode ser o começo do fim, ou não. Fica nos dois.", 2);
        ver(1, "Leu 1: o b foi ao c, e o a pôs outro b no lugar. São três.", 3);
        ver(1, "Leu 0: o a fica, o c vai ao d, e o b morre.", 4);
        ver(2, "O d é final, e está na lista. Quatro letras, quatro passos.", 4, "aceita");
      },
    },
    sem: {
      titulo: "A lista vira estado",
      codigo: ["dê um nome à primeira lista", "para cada letra, que lista nasce?", "lista nova: repita com ela"],
      rodar(foto) {
        const nomes = [["a"]];
        const destino = {};
        const ver = (linha, texto, atual) => foto(linha, texto, [{ nome: "Listas, com o que leem", itens: nomes.map((l) => item(chaves(l), destino[l] ?? "?", String(l) === String(atual) ? "atual" : l.includes("d") ? "pronto" : "")) }], [conta("Estados sem apostas", nomes.length)]);
        const abre = (l) => { const d = ["0", "1"].map((c) => le(FIM110, l, c)); for (const n of d) if (!nomes.some((x) => String(x) === String(n))) nomes.push(n); destino[l] = d.map((n, i) => `${i}: ${chaves(n)}`).join("; "); };
        ver(0, "Comece só com {a}. Quantas listas diferentes vão aparecer?", ["a"]);
        abre(["a"]);
        ver(1, "De {a}, o 1 leva a {a, b}, que é nova. O 0 fica em {a}.", ["a"]);
        abre(["a", "b"]);
        ver(2, "De {a, b}, o 1 leva a {a, b, c}, também nova.", ["a", "b"]);
        abre(["a", "b", "c"]);
        ver(2, "De {a, b, c}, o 0 leva a {a, d}. Tem o d: é final.", ["a", "b", "c"]);
        abre(["a", "d"]);
        ver(2, "De {a, d}, só saem listas que já existem. Acabou, com quatro.", ["a", "d"]);
      },
    },
    nada: {
      titulo: "O passo sem ler nada",
      codigo: ["do i se vai ao s sem ler nada", "a lista já começa com os dois", "leia e ande com todos"],
      rodar(foto) {
        const ver = (linha, texto, t, n, r = "…", sabe = true) => foto(linha, texto, [letras(t, n), onde(SINAL, sabe ? lista(SINAL, t.slice(0, n)) : [])], [conta("Lista", sabe ? chaves(lista(SINAL, t.slice(0, n))) : "…"), conta("Resposta", r)]);
        ver(undefined, "O sinal é opcional: -5 e 5 são números. Onde a máquina começa?", "-5", 0, "…", false);
        ver(1, "Em dois lugares: i, e s, a que se chega sem ler nada.", "-5", 0);
        ver(2, "Com o sinal, só o i anda, e vai ao s.", "-5", 1);
        ver(2, "Com o 5, chega ao n, que é final.", "-5", 2, "aceita");
        ver(2, "Sem o sinal, o 5 sai direto do s. Também chega ao n.", "5", 1, "aceita");
      },
    },
    corrida: {
      titulo: "A corrida",
      codigo: ["(a+)+ num texto que quase passa", "voltando atrás: 2ⁿ − 1 tentativas", "todos juntos: n passos"],
      rodar(foto) {
        // Conta de verdade, repartindo as letras em grupos. A partir de 20, a conta pronta.
        const tenta = (n) => { let k = 0; const grupo = (r) => { for (let g = r; g >= 1; g--) { k++; grupo(r - g); } }; grupo(n); return k; };
        const vezes = (n) => (n <= 20 ? tenta(n) : 2 ** n - 1);
        const ver = (linha, texto, n, sabe = true) => foto(linha, texto, [{ nome: "Trabalho até desistir", itens: [item("voltando atrás", sabe ? `${br(vezes(n))} tentativas` : "?", sabe ? "marcado" : ""), item("todos juntos", sabe ? `${n} passos` : "?", sabe ? "pronto" : "")] }], [conta("Quantos a", n)]);
        ver(0, "Cinco letras a e um ! no fim. Quantas tentativas até dizer não?", 5, false);
        ver(1, "Trinta e uma, contra cinco passos.", 5);
        ver(1, "Com dez letras, mais de mil.", 10);
        ver(1, "Com vinte, mais de um milhão. Cada letra dobra o trabalho.", 20);
        ver(2, "Com trinta, mais de um bilhão. Do outro lado, trinta passos.", 30);
      },
    },
  });
})();
