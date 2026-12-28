// Ordens de duas somas, com e sem tranca; a fila com semáforos e o aviso que chega tarde. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // Conta todas as ordens de n linhas, cada uma com ler, somar e gravar.
  function ordens(n) {
    let todas = 0;
    let certas = 0;
    (function anda(total, aparte, onde) {
      if (onde.every((o) => o === 3)) {
        todas++;
        if (total === n) certas++;
        return;
      }
      onde.forEach((o, i) => {
        if (o === 3) return;
        const r = [...aparte];
        let t = total;
        if (o === 0) r[i] = t;
        else if (o === 1) r[i]++;
        else t = r[i];
        anda(t, r, onde.map((x, k) => (k === i ? x + 1 : x)));
      });
    })(0, Array(n).fill(0), Array(n).fill(0));
    return { todas, certas };
  }
  const corrida = (titulo, ordem, frases, comTranca) => ({
    titulo,
    codigo: comTranca ? ["pegue a tranca", "leia o total", "some 1 à parte", "grave o total", "solte a tranca"] : ["leia o total", "some 1 à parte", "grave o total"],
    rodar(foto) {
      let total = 0;
      let dono = null;
      const l = [{ passo: 0, x: null }, { passo: 0, x: null }];
      const ver = (linha, texto, i, barrada = false) => foto(linha, texto, [{ nome: "O que cada linha tem", itens: l.map((q, k) => item(q.x ?? "…", `linha ${k + 1}`, k === i ? (barrada ? "marcado" : "atual") : "")) }], [conta("Total", total), ...(comTranca ? [conta("A tranca está com", dono === null ? "ninguém" : `linha ${dono + 1}`)] : [conta("Somas feitas", l.filter((q) => q.passo === 3).length)])]);
      ver(0, frases[0], -1);
      ordem.forEach((i, n) => {
        const q = l[i];
        if (comTranca && dono !== null && dono !== i) return ver(0, frases[n + 1], i, true);
        const nome = comTranca ? ["pegar", "ler", "somar", "gravar", "soltar"][q.passo] : ["ler", "somar", "gravar"][q.passo];
        if (nome === "pegar") dono = i;
        if (nome === "ler") q.x = total;
        if (nome === "somar") q.x++;
        if (nome === "gravar") total = q.x;
        if (nome === "soltar") dono = null;
        q.passo++;
        return ver(q.passo - 1, frases[n + 1], i);
      });
    },
  });
  return motor({
    ruim: corrida("Uma ordem ruim", [0, 1, 0, 1, 0, 1], ["Duas linhas vão somar 1. O certo é o total acabar em 2.", "A linha 1 lê 0.", "Antes de ela gravar, a linha 2 também lê 0.", "A linha 1 soma à parte: 1.", "A linha 2 soma à parte: 1.", "A linha 1 grava 1.", "A linha 2 grava 1 por cima. Duas somas, e o total é 1."], false),
    tranca: corrida("Com a tranca", [0, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1], ["Agora, quem quiser mexer no total precisa da tranca.", "A linha 1 pega a tranca.", "A linha 2 tenta pegar e fica esperando.", "A linha 1 lê 0.", "Soma à parte: 1.", "Grava 1.", "E solta. Só agora a linha 2 pode entrar.", "A linha 2 pega a tranca.", "Lê 1, e não 0.", "Soma à parte: 2.", "Grava 2: o total está certo.", "E solta. Em qualquer ordem de chegada, dá 2."], true),
    todas: {
      titulo: "Todas as ordens",
      codigo: ["tente cada jeito de misturar os passos", "conte os que dão certo"],
      rodar(foto) {
        for (const [n, texto] of [[2, "Duas linhas, três passos cada: 20 ordens. Só 2 dão certo, uma linha inteira e depois a outra."], [3, "Três linhas: 1.680 ordens, e só 6 dão certo. Testar algumas vezes não prova nada."]]) {
          const r = ordens(n);
          foto(n - 2, texto, [{ nome: `Com ${n} linhas`, itens: [item(r.certas, "dão certo", "pronto"), item((r.todas - r.certas).toLocaleString("pt-BR"), "perdem soma", "marcado")] }], [conta("Ordens", r.todas.toLocaleString("pt-BR")), conta("Certas", r.certas)]);
        }
      },
    },
    fila: {
      titulo: "A fila de 3 lugares",
      codigo: ["para pôr: gaste um lugar livre", "para tirar: gaste uma tarefa pronta", "sem nenhum? espere"],
      rodar(foto) {
        const itens = [];
        let livres = 3;
        let n = 0;
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Fila", itens: [...itens.map((x, i) => item(x, "pronta", linha === 0 && i === itens.length - 1 ? "atual" : "")), ...Array.from({ length: livres }, () => item("…", "livre", "nada"))] }], [conta("Lugares livres", livres), conta("Tarefas prontas", itens.length)]);
        ver(0, "Dois contadores: lugares livres, em 3, e tarefas prontas, em 0.");
        const por = (t) => {
          itens.push(`T${++n}`);
          livres--;
          ver(0, t);
        };
        const tirar = (t) => {
          itens.shift();
          livres++;
          ver(1, t);
        };
        por("Entra a T1: um lugar a menos, uma tarefa a mais.");
        por("Entra a T2.");
        por("Entra a T3. A fila encheu.");
        ver(2, "A T4 quer entrar. Os lugares estão em zero: quem põe dorme.");
        tirar("Quem tira leva a T1. O contador de lugares sobe e acorda quem dormia.");
        por("Agora a T4 entra. Ninguém precisou perguntar o tempo todo.");
      },
    },
    aviso: {
      titulo: "O aviso que chega tarde",
      codigo: ["a fila está vazia: durma", "chegou tarefa: avise", "acordou? confira de novo"],
      rodar(foto) {
        const ver = (linha, texto, fila, a, b, deu) => foto(linha, texto, [{ nome: "Fila", itens: fila.map((x) => item(x, "pronta")) }, { nome: "Quem quer tirar", itens: [item("Ana", a[0], a[1]), item("Beto", b[0], b[1])] }], [conta("Tarefas na fila", fila.length), conta("Alguém tirou do vazio?", deu)]);
        ver(0, "A fila está vazia. Ana dorme até ser avisada.", [], ["dorme", ""], ["longe", "nada"], "não");
        ver(1, "Chegou o pão, e avisaram. Ana acorda, mas ainda precisa da vez na porta.", ["pão"], ["na porta", ""], ["longe", "nada"], "não");
        ver(1, "Beto chega antes dela e leva o pão.", [], ["na porta", ""], ["tem o pão", "atual"], "não");
        ver(2, "Com if, Ana não olha de novo: tira de uma fila vazia, e vem nada.", [], ["veio nada", "marcado"], ["tem o pão", ""], "sim");
        ver(2, "Com while, ela confere, vê que não há e volta a dormir. O aviso é só uma dica.", [], ["dorme", "pronto"], ["tem o pão", ""], "não");
      },
    },
  });
})();
