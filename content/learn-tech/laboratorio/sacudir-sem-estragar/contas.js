// Trocar o tipo de mudança, cortar e remontar, sacudir até sair e regular a força. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  function sorteador(semente) {
    let a = semente >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const s4 = sorteador(4);
  const p = Array.from({ length: 15 }, () => [Math.floor(s4() * 100), Math.floor(s4() * 100)]);
  const d = p.map((a) => p.map((b) => Math.hypot(a[0] - b[0], a[1] - b[1])));
  const tamanho = (r) => r.reduce((s, x, i) => s + d[x][r[(i + 1) % r.length]], 0);
  const VIZINHOS = {
    inverter: (r) => r.flatMap((_, i) => r.map((_x, j) => (i > 0 && j > i ? [...r.slice(0, i), ...r.slice(i, j + 1).reverse(), ...r.slice(j + 1)] : null))).filter(Boolean),
    mudar: (r) => r.flatMap((x, i) => { const t = r.filter((y) => y !== x); return i ? r.map((_, j) => (j > 0 && j !== i ? [...t.slice(0, j), x, ...t.slice(j)] : null)) : []; }).filter(Boolean),
    permutar: (r) => r.flatMap((x, i) => r.map((y, j) => (i > 0 && j > i ? r.map((z) => (z === x ? y : z === y ? x : z)) : null))).filter(Boolean),
  };
  const melhorVizinho = (r, tipo) => VIZINHOS[tipo](r).reduce((a, b) => (tamanho(b) < tamanho(a) - 1e-9 ? b : a), r);
  const consertar = (r) => { for (;;) { const n = melhorVizinho(r, "inverter"); if (n === r) return r; r = n; } };
  const guloso = () => { const r = [0]; while (r.length < 15) r.push(d.map((_, i) => i).filter((i) => !r.includes(i)).reduce((a, b) => (d[r.at(-1)][b] < d[r.at(-1)][a] ? b : a))); return r; };
  const cortar = (r, a, b, c) => [r.slice(0, a), r.slice(a, b), r.slice(b, c), r.slice(c)];
  return motor({
    vnd: {
      titulo: "Trocar o tipo de mudança",
      codigo: ["tente o tipo de agora", "melhorou? volte ao primeiro", "presa? passe ao próximo", "todos presos? pare"],
      rodar(foto) {
        const TIPOS = Object.keys(VIZINHOS);
        const ver = (linha, texto, k, r) => foto(linha, texto, [{ nome: "Tipos de troca", itens: TIPOS.map((t, i) => item(t, i < k ? "presa" : i === k ? "tentando" : "", i < k ? "marcado" : i === k ? "atual" : "")) }], [conta("Rota", br(tamanho(r)))]);
        let r = guloso();
        ver(undefined, "A rota do guloso, e três tipos de troca. O que fazer quando um trava?", -1, r);
        for (let k = 0; k < 3;) {
          const n = k ? melhorVizinho(r, TIPOS[k]) : consertar(r);
          if (n !== r) { r = n; const de = TIPOS[k]; ver(k ? 1 : 0, k ? `Com ${de}, melhorou. Volta ao primeiro.` : "Inverter, até não dar mais.", 0, r); if (k) { k = 0; continue; } }
          k++;
          ver(k < 3 ? 2 : 3, k < 3 ? `Presa para ${TIPOS[k - 1]}. Tente ${TIPOS[k]}.` : "Presa para as três. O melhor é 373,5: trocar o tipo ajuda, e não garante.", k, r);
        }
      },
    },
    pedacos: {
      titulo: "Quatro pedaços",
      codigo: ["corte em três lugares", "troque os dois do meio", "junte"],
      rodar(foto) {
        const r = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], c = cortar(r, 3, 6, 8), N = ["A", "B", "C", "D"];
        const linhas = (ordem, atual) => ordem.map((k) => ({ nome: `Pedaço ${N[k]}`, itens: c[k].map((x) => item(x, "", atual.includes(k) ? "atual" : "")) }));
        const inicios = linhas([0, 1, 2, 3], []);
        inicios.forEach((l) => (l.itens[0].estado = "atual"));
        foto(undefined, "Como sacudir esta rota sem desmanchar o que está bom?", [{ nome: "A rota", itens: r.map((x) => item(x)) }], [conta("Ligações trocadas", "…")]);
        foto(0, "Três cortes dão quatro pedaços.", inicios, [conta("Ligações trocadas", "…")]);
        foto(1, "O C passa na frente do B. Dentro de cada um, nada muda.", linhas([0, 2, 1, 3], [1, 2]), [conta("Ligações trocadas", "…")]);
        foto(2, "Só três ligações mudaram, e uma inversão sozinha não desfaz isso.", [{ nome: "A rota sacudida", itens: [0, 2, 1, 3].flatMap((k) => c[k].map((x) => item(x, "", k === 1 || k === 2 ? "atual" : ""))) }], [conta("Ligações trocadas", 3)]);
      },
    },
    ils: {
      titulo: "Sacudir e consertar",
      codigo: ["guarde a melhor", "sacuda uma cópia", "conserte", "melhorou? passa a ser ela"],
      rodar(foto) {
        const s = sorteador(7), corte = () => 1 + Math.floor(s() * 14);
        let melhor = consertar(guloso());
        const lista = [item("começo", br(tamanho(melhor)), "pronto")];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Depois de cada conserto", itens: lista }], [conta("A melhor", br(tamanho(melhor)))]);
        ver(0, "O conserto parou em 397,8, e o melhor possível é 373,5.");
        for (let i = 1; i < 20 && tamanho(melhor) > 373.6; i++) {
          const [a, b, c] = [corte(), corte(), corte()].sort((x, y) => x - y), q = cortar(melhor, a, b, c);
          const n = consertar([...q[0], ...q[2], ...q[1], ...q[3]]), antes = tamanho(melhor), t = tamanho(n);
          if (t < antes) { melhor = n; lista.forEach((x) => (x.estado = "")); }
          lista.push(item(`${i}ª`, br(t), t < antes ? "pronto" : ""));
          ver(t < antes ? 3 : 2, t < antes ? (t < 373.6 ? "Chegou a 373,5: é o melhor possível." : antes - t < 0.1 ? "Um tiquinho menor. Passa a ser a melhor." : "Saiu do morro. Esta passa a ser a melhor.") : Math.abs(t - antes) < 1e-6 ? "Voltou ao mesmo tamanho. Sacuda de novo." : "Parou num morro pior. Continue da melhor, e não desta.");
        }
      },
    },
    forca: {
      titulo: "A força da sacudida",
      codigo: ["sacuda com a força de agora", "não melhorou? mais força", "melhorou? volte para 1", "passou de 3? volte para 1"],
      rodar(foto) {
        const R = [false, false, true, false, false, false];
        const lista = [];
        const ver = (linha, texto, k) => foto(linha, texto, [{ nome: "Sacudidas", itens: lista.length ? lista : [item("nenhuma", "", "nada")] }], [conta("Próxima força", k)]);
        let k = 1;
        ver(0, "No VNS, a sacudida começa fraca. O que muda a cada tentativa?", k);
        const T = ["Força 1, e nada. A próxima é mais forte.", "Força 2, e nada.", "Com a força 3, melhorou. Perto de uma boa costuma haver outras.", "Nada com 1.", "Nada com 2.", "Nada com 3. Recomeça do 1, com outro sorteio."];
        R.forEach((ok, i) => { lista.forEach((x) => (x.estado = x.estado === "pronto" ? "pronto" : "")); lista.push(item(`força ${k}`, ok ? "melhorou" : "nada", ok ? "pronto" : "atual")); const linha = ok ? 2 : k === 3 ? 3 : 1; k = ok ? 1 : (k % 3) + 1; ver(linha, T[i], k); });
      },
    },
  });
})();
