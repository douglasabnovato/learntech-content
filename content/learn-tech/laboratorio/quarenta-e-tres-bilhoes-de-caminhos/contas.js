// Contar rotas, testar todas num mapa pequeno, as quatro peças e o ganho de não refazer contas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const br = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  const rotas = (n) => { let r = 1; for (let i = 2; i < n; i++) r *= i; return r / 2; };
  const LUGARES = { "0": [40, 95], A: [130, 25], B: [285, 40], C: [205, 160] };
  const dist = (a, b) => Math.hypot(LUGARES[a][0] - LUGARES[b][0], LUGARES[a][1] - LUGARES[b][1]) / 10;
  const volta = (r) => r.map((x, i) => [x, r[(i + 1) % r.length]]);
  const tamanho = (r) => volta(r).reduce((s, [a, b]) => s + dist(a, b), 0);
  return motor({
    contar: {
      titulo: "Cinco pontos",
      codigo: ["o depósito é fixo", "quantos podem ser o próximo?", "multiplique as escolhas", "ida e volta são a mesma: ÷ 2"],
      rodar(foto) {
        const ver = (linha, texto, feitas, total = "…") => foto(linha, texto, [{ nome: "Opções para cada parada", itens: [4, 3, 2, 1].map((x, i) => item(`${i + 1}ª parada`, i < feitas ? x : "?", i === feitas - 1 && linha === 1 ? "atual" : "")) }], [conta("Rotas", total)]);
        ver(0, "Um depósito e quatro entregas. Quantas ordens existem?", 0);
        ver(1, "Para a primeira parada, há quatro opções.", 1);
        ver(1, "Uma já foi: sobram três.", 2);
        ver(1, "Depois, duas. E a última não tem escolha.", 4);
        ver(2, "4 × 3 × 2 × 1.", 4, 24);
        ver(3, "Andar a rota ao contrário dá os mesmos quilômetros.", 4, rotas(5));
        foto(3, "Com mais pontos, a mesma conta explode.", [{ nome: "Rotas", itens: [5, 8, 10, 12, 15].map((n) => item(`${n} pontos`, br(rotas(n)), n === 15 ? "marcado" : "")) }], [conta("Rotas", br(rotas(15)))]);
      },
    },
    testar: {
      titulo: "Testar todas",
      codigo: ["escolha uma ordem", "some os trechos", "é a menor até aqui? guarde"],
      rodar(foto) {
        const todas = [["0", "B", "A", "C"], ["0", "A", "C", "B"], ["0", "A", "B", "C"]];
        let melhor = Infinity;
        const ver = (linha, texto, i, q) => foto(linha, texto, [{ nome: "Rotas", itens: todas.map((r, k) => item(r.join(" "), k <= i ? br(tamanho(r)) : "?", k <= i && tamanho(r) === melhor ? "pronto" : k === i ? "atual" : "")) }], [conta("A menor até aqui", melhor === Infinity ? "…" : br(melhor))], mapa(LUGARES, i < 0 ? [] : volta(todas[q ?? i]), 190, {}, () => (i < 0 ? "" : "usada")));
        ver(undefined, "Quatro pontos, três rotas. Dá para testar tudo.", -1);
        todas.forEach((r, i) => { melhor = Math.min(melhor, tamanho(r)); ver(i ? 2 : 1, ["A primeira cruza o próprio caminho.", "Esta também cruza. Ficou menor?", "Sem cruzar, é a menor. E agora é certeza."][i], i); });
      },
    },
    pecas: {
      titulo: "As quatro peças",
      codigo: ["solução: o que se escolhe", "regra: o que não pode faltar", "nota: o que é melhor", "espaço: tudo o que é possível"],
      rodar(foto) {
        const P = [["solução", "o turno de cada pessoa"], ["regra", "ninguém vira a noite e volta cedo"], ["nota", "domingos seguidos: menos é melhor"], ["espaço", "todas as escalas possíveis"]];
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "A escala de um hospital", itens: P.map(([a, b], i) => item(a, i < n ? b : "?", i === n - 1 ? "atual" : "")) }]);
        ver(undefined, "Uma escala de plantão parece outro problema. Quais são as quatro peças?", 0);
        ver(0, "A solução diz quem trabalha quando.", 1);
        ver(1, "A regra separa o que serve do que não serve.", 2);
        ver(2, "A nota compara duas escalas que servem. Sem ela, não há \"melhor\".", 3);
        ver(3, "O espaço é onde o método procura. Conte antes de escolher o método.", 4);
      },
    },
    guardar: {
      titulo: "Não refazer contas",
      codigo: ["testar todas as rotas", "guardar o fim de cada caminho"],
      rodar(foto) {
        const N = [5, 10, 15];
        const guardadas = (n) => (n - 1) * 2 ** (n - 2) + 1;
        const ver = (linha, texto, a, b) => foto(linha, texto, [{ nome: "Testar todas: rotas", itens: N.map((n, i) => item(`${n} pontos`, i < a ? br(rotas(n)) : "?", i < a && linha === 0 ? "atual" : "")) }, { nome: "Guardar: respostas guardadas", itens: N.map((n, i) => item(`${n} pontos`, i < b ? br(guardadas(n)) : "?", i < b ? "pronto" : "")) }]);
        ver(undefined, "Duas rotas que já passaram pelos mesmos pontos e estão no mesmo lugar terminam igual.", 0, 0);
        ver(0, "Testar todas refaz esse fim a cada rota.", 3, 0);
        ver(1, "Guardando, com 5 pontos não se ganha nada.", 3, 1);
        ver(1, "Com 10, são 2.305 contra 181.440.", 3, 2);
        ver(1, "Com 15, cabe em um segundo. Mas isso também cresce: com 40, não cabe.", 3, 3);
      },
    },
  });
})();
