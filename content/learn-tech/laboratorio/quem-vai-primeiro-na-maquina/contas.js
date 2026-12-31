// A mesma fila com três regras, quem vai para o fim, duas impressoras e a fila da cortadora. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const E = { cartaz: [4, 5], convite: [1, 8], livro: [6, 7], crachá: [2, 12], banner: [3, 9] };
  function filas(ordem) {
    let hora = 0;
    const l = ordem.map((n) => { hora += E[n][0]; return { n, fim: hora, atraso: Math.max(0, hora - E[n][1]) }; });
    return { l, soma: l.reduce((s, x) => s + x.fim, 0), pior: Math.max(0, ...l.map((x) => x.atraso)), atrasados: l.filter((x) => x.atraso).length };
  }
  const nomes = Object.keys(E);
  const porTempo = [...nomes].sort((a, b) => E[a][0] - E[b][0]);
  const porPrazo = [...nomes].sort((a, b) => E[a][1] - E[b][1]);
  const itens = (o) => filas(o).l.map((x) => item(x.n, x.atraso ? `fim ${x.fim}, atrasa ${x.atraso}` : `fim ${x.fim}`, x.atraso ? "marcado" : "pronto"));
  return motor({
    regras: {
      titulo: "Três regras",
      codigo: ["mais curto primeiro", "prazo primeiro", "prazo, tirando o mais longo"],
      rodar(foto) {
        const ver = (linha, texto, o) => { const f = o && filas(o); foto(linha, texto, [{ nome: "A fila", itens: o ? itens(o) : nomes.map((n) => item(n, `${E[n][0]} h, prazo ${E[n][1]}`)) }], [conta("Soma dos fins", f ? f.soma : "…"), conta("Pior atraso", f ? f.pior : "…"), conta("Atrasados", f ? f.atrasados : "…")]); };
        ver(undefined, "Cinco encomendas, 16 horas de máquina. Em que ordem?");
        ver(0, "Mais curto primeiro: a menor soma. O livro atrasa 9 horas.", porTempo);
        ver(1, "Prazo primeiro: o pior atraso cai para 5, e quatro atrasam.", porPrazo);
        ver(2, "Tirando o mais longo: um só atrasa. Qual é a melhor? Depende da nota.", [...porPrazo.filter((n) => n !== "livro"), "livro"]);
      },
    },
    tirar: {
      titulo: "Quem vai para o fim",
      codigo: ["siga por prazo", "alguém atrasou?", "o mais longo vai para o fim"],
      rodar(foto) {
        const dentro = [], fim = [];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Na fila", itens: dentro.length ? itens(dentro) : [item("vazia", "", "nada")] }, { nome: "Para o fim", itens: fim.length ? fim.map((n) => item(n, `${E[n][0]} h`, "atual")) : [item("ninguém", "", "nada")] }], [conta("Horas na fila", dentro.reduce((s, n) => s + E[n][0], 0))]);
        ver(undefined, "Quem sacrificar, para atrasar o menor número de clientes?");
        for (const n of porPrazo) {
          dentro.push(n);
          const atrasa = filas(dentro).atrasados > 0;
          ver(atrasa ? 1 : 0, atrasa ? `Com o ${n}, a fila passa do prazo dele.` : `O ${n} cabe no prazo.`);
          if (atrasa) { const longo = dentro.reduce((a, b) => (E[b][0] > E[a][0] ? b : a)); dentro.splice(dentro.indexOf(longo), 1); fim.push(longo); ver(2, `O mais longo é o ${longo}. Ele sai.`); }
        }
        foto(2, "O livro entra no fim: um atrasado, e nenhuma ordem consegue menos.", [{ nome: "A ordem final", itens: itens([...dentro, ...fim]) }], [conta("Atrasados", filas([...dentro, ...fim]).atrasados)]);
      },
    },
    duas: {
      titulo: "Duas impressoras",
      codigo: ["pegue o próximo trabalho", "ponha na que acaba antes", "piso: a soma ÷ 2"],
      rodar(foto) {
        const T = [2, 3, 4, 2, 3, 6];
        const dividir = (t) => { const q = [[], []]; const s = (x) => x.reduce((a, b) => a + b, 0); for (const x of t) q[s(q[1]) < s(q[0]) ? 1 : 0].push(x); return q; };
        const soma = (x) => x.reduce((a, b) => a + b, 0);
        const ver = (linha, texto, q, ultimo, estado = "atual") => foto(linha, texto, q.map((x, i) => ({ nome: `Impressora ${i + 1}: ${soma(x)} h`, itens: x.length ? x.map((h, k) => item(`${h} h`, "", ultimo === "todos" || (ultimo === i && k === x.length - 1) ? estado : "")) : [item("livre", "", "nada")] })), [conta("Tudo acaba em", q[0].length ? `${Math.max(...q.map(soma))} h` : "…")]);
        ver(undefined, "Trabalhos de 2, 3, 4, 2, 3 e 6 horas. Quando acaba tudo?", [[], []]);
        ver(0, "Na ordem de chegada, os dois primeiros ocupam as duas.", dividir(T.slice(0, 2)), 1);
        ver(1, "Cada um vai para a que fica livre antes.", dividir(T.slice(0, 5)), 1);
        ver(1, "O de 6 ficou para o fim e abriu um buraco na outra.", dividir(T), 0, "marcado");
        ver(0, "Os maiores primeiro: 6, 4, 3, 3, 2, 2. Os pequenos tapam os buracos.", dividir([...T].sort((a, b) => b - a)), "nenhum");
        ver(2, "São 20 horas para duas: menos de 10 não dá. Esta divisão chega lá.", [[6, 2, 2], [4, 3, 3]], "todos", "pronto");
      },
    },
    etapas: {
      titulo: "Imprimir e depois cortar",
      codigo: ["a cortadora espera a folha", "imprime rápido? vai na frente", "corta rápido? vai atrás"],
      rodar(foto) {
        const J = { A: [3, 6], B: [7, 2], C: [4, 4], D: [5, 3], E: [1, 5] };
        const plano = (o) => { let a = 0, b = 0, parada = 0; return { l: [...o].map((n) => { const i = a; a += J[n][0]; const c = Math.max(a, b); parada += c - b; b = c + J[n][1]; return { n, i, a, c, b }; }), fim: b, parada }; };
        const ver = (linha, texto, o, estado = "") => { const p = o && plano(o); foto(linha, texto, p ? [{ nome: "Impressora, de hora a hora", itens: p.l.map((x) => item(x.n, `${x.i} a ${x.a}`, estado)) }, { nome: "Cortadora, de hora a hora", itens: p.l.map((x) => item(x.n, `${x.c} a ${x.b}`, estado)) }] : [{ nome: "Imprimir e cortar", itens: Object.entries(J).map(([n, [a, b]]) => item(n, `${a} h e ${b} h`)) }], [conta("Acaba em", p ? `${p.fim} h` : "…"), conta("Cortadora parada", p ? `${p.parada} h` : "…")]); };
        ver(undefined, "Cada trabalho passa pelas duas máquinas, nesta ordem. Quem vai primeiro?");
        ver(0, "Na ordem das letras, a cortadora espera folha várias vezes.", "ABCDE");
        ver(1, "E, A e C imprimem depressa: na frente, enchem a fila da cortadora.", "EACBD");
        ver(2, "O D corta mais tempo que o B: vai antes. Nenhuma ordem acaba mais cedo.", "EACDB", "pronto");
      },
    },
  });
})();
