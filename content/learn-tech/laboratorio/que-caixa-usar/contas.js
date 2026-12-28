// O menor em cima, a pergunta que escolhe a caixa, duas caixas juntas e o empate. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    menor: {
      titulo: "O menor em cima",
      codigo: ["heappush: entra no fim", "menor que o de cima: troca", "o menor está na posição 0"],
      rodar(foto) {
        const h = [2, 5, 3, 9, 6];
        let trocas = 0;
        const ver = (linha, texto, i, estado) => {
          const andares = [h.slice(0, 1), h.slice(1, 3), h.slice(3, 7)];
          let k = 0;
          foto(linha, texto, andares.map((a, n) => ({ nome: ["Em cima", "No meio", "Embaixo"][n], itens: a.map((v) => item(String(v), `posição ${k}`, k++ === i ? estado : "")) })), [conta("Trocas", trocas)]);
        };
        ver(2, "Armários livres. Cada um é menor que os que dependem dele: o 2, que o 5 e o 3; o 5, que o 9 e o 6.", 0, "pronto");
        h.push(1);
        let i = h.length - 1;
        ver(0, "O armário 1 ficou livre. Entra no fim, embaixo do 3.", i, "atual");
        const TEXTOS = ["O 1 é menor que o 3: trocam de lugar.", "É menor que o 2 também: troca outra vez, e chega em cima."];
        while (i > 0 && h[i] < h[(i - 1) >> 1]) {
          const pai = (i - 1) >> 1;
          [h[i], h[pai]] = [h[pai], h[i]];
          i = pai;
          ver(1, TEXTOS[trocas++ === 0 ? 0 : 1], i, "atual");
        }
        ver(2, "Duas trocas, e o menor está à mão. O resto não está em ordem, e nem precisa.", 0, "pronto");
      },
    },
    escolher: {
      titulo: "A pergunta mais repetida",
      codigo: ["existe?", "quem é o próximo?", "quem fica entre A e B?", "qual é o menor agora?", "qual está na posição 7?"],
      rodar(foto) {
        const CAIXAS = ["set", "deque", "lista em ordem", "heapq", "list"];
        const CASOS = [["o corretor: esta palavra existe?", "Só interessa se está ou não está. O conjunto vai direto."], ["a impressora da sala", "Um chega por trás, outro sai pela frente. As duas pontas são baratas no deque."], ["os recibos das 14h às 14h05", "Uma faixa pede ordem. O bisect acha as duas pontas dela."], ["o próximo armário livre", "Sempre o menor, com entradas e saídas o dia todo. O heapq o deixa em cima."], ["a foto na posição 7 do álbum", "Posição é com a lista. Ela vai direto ao lugar."]];
        CASOS.forEach(([caso, texto], n) => foto(n, texto, [{ nome: "A pergunta", itens: [item(caso, "", "atual")] }, { nome: "A caixa de cada uma", itens: CAIXAS.slice(0, n + 1).map((c, i) => item(c, "", i === n ? "pronto" : "")) }], [conta("Caixas diferentes", n + 1)]));
      },
    },
    duas: {
      titulo: "Duas caixas, uma regra",
      codigo: ["livres e ocupados: total 4", "guardar: sai de uma, entra na outra", "retirar: o caminho de volta", "recusar antes de mexer"],
      rodar(foto) {
        const livres = [1, 2, 3, 4];
        const onde = new Map();
        const ver = (linha, texto, novo = [], estado = "atual") => foto(linha, texto, [{ nome: "Livres", itens: livres.map((a) => item(String(a), "", novo.includes(a) ? estado : "")) }, { nome: "Ocupados", itens: [...onde].map(([e, a]) => item(String(a), `etiqueta ${e}`, novo.includes(a) ? estado : "")) }], [conta("Livres mais ocupados", `${livres.length} + ${onde.size} = ${livres.length + onde.size}`)]);
        ver(0, "Quatro armários livres, em ordem. A regra: a soma das duas caixas é sempre 4.");
        const guardar = (e) => onde.set(e, livres.shift());
        ["A", "B", "C"].forEach(guardar);
        ver(1, "Chegaram A, B e C. Cada mala levou o menor armário livre.", [1, 2, 3]);
        livres.unshift(onde.get("A"));
        onde.delete("A");
        ver(2, "A mala A saiu, e o armário 1 voltou para os livres.", [1]);
        guardar("D");
        ver(1, "A mala D chegou e ficou com o 1, o menor de novo.", [1]);
        ver(3, "Outra mala com a etiqueta D? Recusa antes de tirar um armário dos livres.", [1], "marcado");
      },
    },
    empate: {
      titulo: "Quem desempata?",
      codigo: ["(prioridade, nome)", "(prioridade, chegada, nome)", "sai sempre a menor tupla"],
      rodar(foto) {
        const CHEGOU = [[2, "Ana"], [1, "Seu Gil"], [2, "Beto"], [1, "Dona Lia"]];
        const menor = (a, b) => (a[0] - b[0]) || (typeof a[1] === "number" ? a[1] - b[1] : a[1] < b[1] ? -1 : 1);
        const itens = (lista, quem, estado) => lista.map((t) => item(t.at(-1), t.slice(0, -1).join(", "), t.at(-1) === quem ? estado : ""));
        foto(0, "Quatro pessoas, na ordem em que chegaram. A prioridade 1 passa na frente.", [{ nome: "Chegaram", itens: itens(CHEGOU, "", "") }], [conta("Primeiro a sair", "?")]);
        const semNumero = [...CHEGOU].sort(menor);
        foto(0, "No empate, o Python compara o nome. A Dona Lia passa o Seu Gil, que chegou antes.", [{ nome: "Ordem de saída", itens: itens(semNumero, semNumero[0].at(-1), "marcado") }], [conta("Primeiro a sair", semNumero[0].at(-1))]);
        const comNumero = CHEGOU.map(([p, n], i) => [p, i, n]);
        foto(1, "Um número de chegada entra no meio da tupla.", [{ nome: "Chegaram", itens: itens(comNumero, "", "") }], [conta("Primeiro a sair", "?")]);
        const certo = [...comNumero].sort(menor);
        foto(2, "Agora o empate é de quem chegou antes. E o nome nunca é comparado.", [{ nome: "Ordem de saída", itens: itens(certo, certo[0].at(-1), "pronto") }], [conta("Primeiro a sair", certo[0].at(-1))]);
      },
    },
  });
})();
