// As regras de troca de página, pedido por pedido. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // Devolve, para cada pedido, o que está na memória, quem saiu e se faltou.
  function rodar(regra, pedidos, quadros) {
    const na = [];
    let faltas = 0;
    return pedidos.map((p, i) => {
      const k = na.findIndex((x) => x.p === p);
      let saiu = null;
      if (k >= 0) {
        if (regra === "recente") na.push(...na.splice(k, 1));
        else na[k].usada = true;
      } else {
        faltas++;
        if (na.length === quadros) {
          if (regra === "futuro") {
            const falta = na.map((x) => (pedidos.indexOf(x.p, i) < 0 ? Infinity : pedidos.indexOf(x.p, i)));
            saiu = na.splice(falta.indexOf(Math.max(...falta)), 1)[0].p;
          } else {
            if (regra === "segunda") while (na[0].usada) na.push({ ...na.shift(), usada: false });
            saiu = na.shift().p;
          }
        }
        na.push({ p, usada: true });
      }
      return { p, falta: k < 0, saiu, faltas, na: na.map((x) => x.p) };
    });
  }
  const total = (regra, pedidos, quadros) => rodar(regra, pedidos, quadros).at(-1).faltas;
  const lista = (s) => [...s].map(Number);
  const passos = (titulo, regra, pedidos, quadros, inicio, fim) => ({
    titulo,
    codigo: ["está na memória? é acerto", "não está? é falta: traga", regra === "fila" ? "cheia? sai quem chegou primeiro" : "cheia? sai a que está parada há mais tempo"],
    rodar(foto) {
      const r = rodar(regra, pedidos, quadros);
      const ver = (linha, texto, i) => foto(linha, texto, [{ nome: "Pedidos", itens: pedidos.map((p, k) => item(p, k <= i ? (r[k].falta ? "falta" : "acerto") : "", k === i ? "atual" : "")) }, { nome: "Na memória", itens: (i < 0 ? [] : r[i].na).map((p) => item(p, "", p === pedidos[i] ? "atual" : "")) }], [conta("Quadros", quadros), conta("Faltas", i < 0 ? 0 : r[i].faltas)]);
      ver(0, inicio, -1);
      r.forEach((x, i) => {
        const base = !x.falta ? `O ${x.p} está na memória.` : x.saiu === null ? `Falta o ${x.p}. Há lugar: entra.` : `Falta o ${x.p}. Sai o ${x.saiu}.`;
        ver(!x.falta ? 0 : x.saiu === null ? 1 : 2, i === r.length - 1 ? `${base} ${fim}` : base, i);
      });
    },
  });
  const BELADY = lista("123412512345");
  const comparar = (titulo, pedidos, quadros, frases) => ({
    titulo,
    codigo: ["os mesmos pedidos, os mesmos quadros", "mude só a regra", "o futuro é a régua"],
    rodar(foto) {
      const REGRAS = [["fila", "fila"], ["segunda chance", "segunda"], ["menos recente", "recente"], ["futuro", "futuro"]];
      REGRAS.forEach((_, i) => foto(i === 0 ? 0 : i === 3 ? 2 : 1, frases[i], [{ nome: "Pedidos", itens: pedidos.map((p) => item(p)) }, { nome: "Faltas de cada regra", itens: REGRAS.slice(0, i + 1).map(([n, r], k) => item(total(r, pedidos, quadros), n, k === i ? "atual" : "")) }], [conta("Quadros", quadros), conta("Faltas", total(REGRAS[i][1], pedidos, quadros))]));
    },
  });
  return motor({
    tres: passos("A fila, com 3 quadros", "fila", BELADY, 3, "Doze pedidos e três lugares. A regra é a fila: sai quem chegou primeiro.", "Foram 9 faltas."),
    quatro: passos("A fila, com 4 quadros", "fila", BELADY, 4, "Os mesmos pedidos, com um lugar a mais. Tem de melhorar, não tem?", "Foram 10: mais memória, mais faltas."),
    favorito: comparar("Um favorito", lista("12131415161213"), 3, ["Só o 1 é favorito. A fila o joga fora de tempos em tempos.", "A segunda chance olha um sinal de uso antes de tirar. Melhora um pouco.", "A menos recente nunca tira o 1, que está sempre em uso.", "O futuro sabe o que vem. Ninguém faz menos que ele."]),
    degrau: {
      titulo: "O degrau",
      codigo: ["1 2 3 4, em volta, quarenta pedidos", "a regra é a menos recente", "aumente um quadro de cada vez"],
      rodar(foto) {
        const pedidos = Array.from({ length: 40 }, (_, i) => (i % 4) + 1);
        const vistos = [];
        for (const [q, texto] of [[2, "Com 2 quadros, falta sempre."], [3, "Com 3, também: ela tira justamente a próxima. Quarenta faltas em quarenta."], [4, "Com 4, só as quatro primeiras. É um degrau, e não uma rampa."], [5, "Com 5, nada muda. O conjunto de trabalho já cabia."]]) {
          vistos.push([q, total("recente", pedidos, q)]);
          foto(q === 2 ? 0 : q === 3 ? 1 : 2, texto, [{ nome: "Faltas", itens: vistos.map(([k, f]) => item(f, `${k} quadros`, k === q ? "atual" : "")) }], [conta("Quadros", q), conta("Acertos", 40 - vistos.at(-1)[1])]);
        }
      },
    },
  });
})();
