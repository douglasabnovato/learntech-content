// Duas árvores para a mesma conta, a leitura com três funções, o lado que junta e os erros. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CONTAS = { "+": (a, b) => a + b, "-": (a, b) => a - b, "*": (a, b) => a * b, "/": (a, b) => a / b };
  const no = (n, esq = null, dir = null) => ({ n, esq, dir });
  const valor = (x) => (x.esq ? CONTAS[x.n](valor(x.esq), valor(x.dir)) : Number(x.n));
  const CHAVES = ["2", "+", "3", "*", "4"];
  const desenha = (r, estados = {}) => Passos.arvore(r, CHAVES, 3, estados);
  // A calculadora do capítulo, só para as mensagens e para o resultado.
  function ler(texto) {
    const p = [...texto.matchAll(/\d+(\.\d+)?|\S/g)].map((m) => ({ v: m[0], i: m.index }));
    const fora = p.find((x) => !/^(\d.*|[-+*/()])$/.test(x.v));
    if (fora) return `não conheço "${fora.v}" na posição ${fora.i}`;
    let k = 0;
    const e = (...s) => s.includes(p[k]?.v);
    const falha = (f) => { throw new Error(p[k] ? `esperava ${f}, veio "${p[k].v}" na posição ${p[k].i}` : `esperava ${f}, e o texto acabou`); };
    const soma = () => { let a = termo(); while (e("+", "-")) a = CONTAS[p[k++].v](a, termo()); return a; };
    const termo = () => { let a = fator(); while (e("*", "/")) a = CONTAS[p[k++].v](a, fator()); return a; };
    const fator = () => { if (/^\d/.test(p[k]?.v)) return Number(p[k++].v); if (!e("(")) falha('um número ou "("'); k++; const a = soma(); if (!e(")")) falha('")"'); k++; return a; };
    try { const a = soma(); if (k < p.length) falha("o fim"); return `dá ${a}`; } catch (x) { return x.message; }
  }
  return motor({
    duas: {
      titulo: "Duas árvores",
      codigo: ["E → E + E", "E → E * E", "E → número"],
      rodar(foto) {
        const soma = no("*", no("+", no("2"), no("3")), no("4"));
        const vezes = no("+", no("2"), no("*", no("3"), no("4")));
        const ver = (linha, texto, r, d) => foto(linha, texto, [{ nome: "Resultado de cada árvore", itens: [item("com * em cima", r > 0 ? valor(soma) : "?", r === 1 ? "atual" : ""), item("com + em cima", r > 1 ? valor(vezes) : "?", r === 2 ? "atual" : "")] }], [conta("Árvores", r ? Math.min(r, 2) : "…")], d);
        ver(undefined, "Esta gramática gera 2+3*4 de quantos jeitos? Todos dão o mesmo?", 0, desenha(no("2")));
        ver(1, "Comece pelo *: a soma fica embaixo e é feita antes.", 1, desenha(soma, { "*": "atual" }));
        ver(0, "Comece pelo +: agora a multiplicação fica embaixo.", 2, desenha(vezes, { "+": "atual" }));
        ver(undefined, "O mesmo texto, duas árvores, dois resultados. A gramática é ambígua.", 3, desenha(vezes));
      },
    },
    tres: {
      titulo: "Três funções",
      codigo: ["soma → termo, repete com + −", "termo → fator, repete com * /", "fator → número ou ( soma )"],
      rodar(foto) {
        const ver = (linha, texto, lidas, funcoes, r) => foto(linha, texto, [{ nome: "Texto", itens: CHAVES.map((c, i) => item(c, i < lidas ? "lido" : "", i === lidas - 1 ? "atual" : "")) }, { nome: "Funções abertas", itens: funcoes.length ? funcoes.map((f) => item(f)) : [item("nenhuma", "", "nada")] }], [conta("Resultado", lidas === 5 && !funcoes.length ? valor(r) : "…")], desenha(r));
        ver(0, "soma chama termo, que chama fator. Quem vai juntar 3 com 4?", 0, ["soma", "termo", "fator"], null);
        ver(2, "O fator leu 2. O termo viu um +, que não é dele, e devolveu o 2.", 1, ["soma"], no("2"));
        ver(0, "O + é da soma. Ela guarda o 2 e chama outro termo.", 2, ["soma", "termo"], no("2"));
        ver(2, "O fator leu 3. O termo vê um *, que é dele, e continua.", 3, ["soma", "termo"], no("3"));
        ver(1, "O termo junta 3 e 4 antes de devolver.", 5, ["soma"], no("*", no("3"), no("4")));
        ver(0, "Só agora a soma junta. O * ficou embaixo: é feito antes.", 5, [], no("+", no("2"), no("*", no("3"), no("4"))));
      },
    },
    lado: {
      titulo: "Por que lado juntar",
      codigo: ["leia o primeiro termo", "enquanto houver sinal: junte com o próximo", "o que já foi lido fica à esquerda"],
      rodar(foto) {
        const ver = (linha, texto, junto, r, estado = "") => foto(linha, texto, [{ nome: "8-3-2", itens: junto.map((x, i) => item(x, "", i === 0 ? estado : "")) }], [conta("Resultado", r)]);
        ver(undefined, "Quanto é 8-3-2? A gramática precisa escolher um lado.", ["8", "-3", "-2"], "…");
        ver(0, "Leu o 8.", ["8", "-3", "-2"], "…", "atual");
        ver(1, "Há um sinal: junta com o 3.", [`(8-3) = ${8 - 3}`, "-2"], "…", "atual");
        ver(1, "Há outro: junta o que já tem com o 2.", [`((8-3)-2) = ${8 - 3 - 2}`], 8 - 3 - 2, "atual");
        ver(2, "Pela direita seria outra conta, e outra resposta.", [`(8-(3-2)) = ${8 - (3 - 2)}`], 8 - (3 - 2), "marcado");
      },
    },
    erros: {
      titulo: "A mensagem certa",
      codigo: ["em cada ponto, sei o que podia vir", "não veio: diga o que faltou e onde"],
      rodar(foto) {
        const textos = ["2+", "2 $ 3", "2 3", "(2+3"];
        const ver = (linha, frase, n) => foto(linha, frase, [{ nome: "Textos e respostas", itens: textos.map((t, i) => item(t, i < n ? ler(t) : "?", i === n - 1 ? "atual" : "")) }], [conta("Conferidos", n)]);
        ver(undefined, "Quatro contas com defeito. O que a calculadora pode dizer de cada uma?", 0);
        ver(1, "Depois do +, só cabia um número ou um parêntese.", 1);
        ver(1, "O $ nem chega à gramática: para na separação dos pedaços.", 2);
        ver(1, "A conta podia ter acabado no 2. O 3 está sobrando.", 3);
        ver(1, "Aqui falta fechar. Uma soma inteira foi lida, e o ) não veio.", 4);
      },
    },
  });
})();
