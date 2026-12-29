// Lote e tempo compartilhado, prazos de tempo real e o custo de separar o núcleo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TAREFAS = [
    { nome: "A", gasta: 2, cada: 5 },
    { nome: "B", gasta: 4, cada: 7 },
  ];
  // Roda até o instante 35 e devolve quem usou cada milissegundo e os prazos perdidos.
  function tempoReal(regra) {
    const falta = [0, 0];
    const vence = [0, 0];
    const linha = [];
    const perdeu = [];
    for (let t = 0; t < 35; t++) {
      TAREFAS.forEach((x, i) => {
        if (t % x.cada) return;
        if (falta[i] > 0) perdeu.push({ nome: x.nome, t, falta: falta[i] });
        falta[i] = x.gasta;
        vence[i] = t + x.cada;
      });
      const prontas = [0, 1].filter((i) => falta[i] > 0);
      const k = prontas.reduce((a, b) => (a === null || (regra === "prazo" ? vence[b] < vence[a] : TAREFAS[b].cada < TAREFAS[a].cada) ? b : a), null);
      if (k !== null) falta[k]--;
      linha.push(k === null ? "." : TAREFAS[k].nome);
    }
    return { linha, perdeu };
  }
  const prazos = (titulo, regra, frases) => ({
    titulo,
    codigo: ["A gasta 2 ms, a cada 5; B gasta 4, a cada 7", regra === "prazo" ? "roda quem vence primeiro" : "roda a que se repete mais", "acabou antes da próxima vez?"],
    rodar(foto) {
      const { linha, perdeu } = tempoReal(regra);
      for (const [ate, l, texto] of frases)
        foto(l, texto, [{ nome: "Cada milissegundo", itens: linha.slice(0, ate).map((x, i) => item(x === "." ? "…" : x, i, x === "." ? "nada" : x === "B" ? "pronto" : "")) }], [conta("Milissegundos", ate), conta("Prazos perdidos", perdeu.filter((p) => p.t <= ate).length)]);
    },
  });
  return motor({
    lote: {
      titulo: "Três trabalhos de 10 minutos",
      codigo: ["em lote: um de cada vez", "compartilhado: 1 minuto para cada", "compare o começo e o fim"],
      rodar(foto) {
        const lote = [0, 1, 2].map((i) => ({ comeca: 10 * i, acaba: 10 * (i + 1) }));
        const junto = [0, 1, 2].map((i) => ({ comeca: i, acaba: 27 + i + 1 }));
        const media = (l) => l.reduce((s, x) => s + x.acaba, 0) / l.length;
        const ver = (linha, texto, l, vistos) => foto(linha, texto, [{ nome: "Trabalhos", itens: l.map((x, i) => item(`T${i + 1}`, `do ${x.comeca} ao ${x.acaba}`, i === 2 ? "atual" : "")) }], [conta("Média de término", vistos ? media(l) : "…"), conta("O último começa em", Math.max(...l.map((x) => x.comeca)))]);
        ver(0, "Em lote, o terceiro só começa aos 20 minutos.", lote, false);
        ver(0, "A média de término é 20: ótima para quem conta trabalhos por dia.", lote, true);
        ver(1, "Em fatias de 1 minuto, o terceiro começa aos 2. Quem está na tela gosta.", junto, false);
        ver(2, "Mas todos acabam no fim, e a média vai a 29. Nenhuma das duas está errada.", junto, true);
      },
    },
    fixa: prazos("A mais frequente primeiro", "fixa", [[2, 0, "A é a mais frequente: roda primeiro, por 2 ms."], [5, 1, "B aproveita a folga e faz 3 dos seus 4."], [7, 2, "O A voltou no 5 e passou na frente. No 7, B ainda devia 1: perdeu o prazo."], [35, 2, "Até o 35, B só perde essa vez. Num freio, uma basta."]]),
    prazo: prazos("Quem vence primeiro", "prazo", [[2, 0, "No começo, A vence no 5, e B, no 7. Roda o A."], [6, 1, "No 5, o A volta, mas só vence no 10. O B vence no 7: continua, e termina."], [14, 2, "Dois prazos de B cumpridos. A espera um pouco, e também chega a tempo."], [35, 2, "Até o 35, nenhum prazo perdido. Mesma máquina, mesmas tarefas, outra regra."]]),
    nucleo: {
      titulo: "Um pedido de leitura",
      codigo: ["num bloco só: entra e sai", "núcleo mínimo: uma mensagem para cada ida e volta", "cada mensagem entra no núcleo e sai"],
      rodar(foto) {
        const ver = (linha, texto, servicos, defeito) => {
          const mensagens = 2 * servicos;
          foto(linha, texto, [{ nome: "Modo usuário", itens: [item("programa"), ...(servicos ? [item("arquivos", "processo", linha === 1 ? "atual" : ""), item("disco", "processo", defeito ? "marcado" : linha === 1 ? "atual" : "")] : [])] }, { nome: "Modo núcleo", itens: servicos ? [item("núcleo", "mínimo")] : [item("arquivos"), item("disco", "", defeito ? "marcado" : ""), item("núcleo")] }], [conta("Mensagens", mensagens), conta("Trocas de modo", servicos ? 2 * mensagens : 2), conta("Se o disco falha", defeito ? (servicos ? "só ele para" : "tudo para") : "…")]);
        };
        ver(0, "Num bloco só, arquivos e disco moram no núcleo. O pedido entra e sai: 2 trocas.", 0, false);
        ver(1, "No núcleo mínimo, os dois são processos comuns. São 4 mensagens.", 2, false);
        ver(2, "Cada mensagem troca de modo duas vezes: 8. É o preço.", 2, false);
        ver(0, "O programa do disco tem um defeito. Num bloco só, ele derruba a máquina.", 0, true);
        ver(1, "No mínimo, só ele para, e outro processo o liga de novo. É o ganho.", 2, true);
      },
    },
  });
})();
