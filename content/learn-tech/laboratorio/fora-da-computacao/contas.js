// Uma fila inventada, três regras e quem cada uma prejudica. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PESSOAS = [{ n: "Ana", g: 1, e: 90 }, { n: "Beto", g: 3, e: 10 }, { n: "Caio", g: 1, e: 120 }];
  const ordenar = (l) => [...l].sort((a, b) => b.g - a.g || b.e - a.e);
  const linha = (l, m = {}) => l.map((p) => item(p.n, `nível ${p.g}, ${p.e} min`, m[p.n] ?? ""));
  const sobe = (teto) => (p) => ({ ...p, g: Math.max(p.g, Math.min(teto, p.g + Math.floor(p.e / 60))) });
  const degraus = (titulo, teto, abertura, fim, novo) => ({
    titulo,
    codigo: ["a cada 60 min, suba 1 nível", `pare no nível ${teto}`, "maior nível primeiro", "empate: quem espera há mais tempo"],
    rodar(foto) {
      const base = ordenar(PESSOAS), subiu = PESSOAS.map(sobe(teto)), com = novo ? [...subiu, novo] : subiu, nova = ordenar(com);
      const ver = (l, t, f, m, r) => foto(l, t, [{ nome: "A fila", itens: linha(f, m) }], [conta("Primeiro", r)]);
      ver(0, abertura, base, {}, base[0].n);
      const caio = subiu.find((p) => p.n === "Caio");
      ver(caio.g === 3 ? 0 : 1, caio.g === 3 ? "Caio esperou 120 minutos, dois degraus: 1 + 2 = 3. Ana sobe um e chega ao 2." : "Caio esperou 120 minutos, dois degraus, mas o teto para no 2. Ana também chega ao 2.", base.map(sobe(teto)), { Caio: "atual", Ana: "atual" }, "…");
      if (novo) ver(2, "Chegou a Duda, com nível 2 e sem espera. Quem vai antes dela?", [...ordenar(subiu), novo], { Duda: "atual" }, "…");
      ver(3, fim, nova, { [nova[0].n]: "pronto" }, nova[0].n);
    },
  });
  return motor({
    ordem: {
      titulo: "Quem é chamado primeiro?",
      codigo: ["maior nível de gravidade primeiro", "empate: quem espera há mais tempo"],
      rodar(foto) {
        const f = ordenar(PESSOAS), m = {};
        const ver = (l, t, q, r) => foto(l, t, [{ nome: l < 0 ? "" : "Pessoas na sala", itens: linha(q, m) }], [conta("Ordem", r)]);
        ver(0, "Fila inventada, que não serve para atendimento real. Quem é chamado primeiro?", PESSOAS, "…");
        m[f[0].n] = "pronto"; ver(0, "Beto tem o nível mais alto, 3. Vai antes, mesmo tendo chegado agora.", PESSOAS, "Beto");
        m[f[1].n] = "pronto"; ver(1, "Ana e Caio têm nível 1. Caio espera há mais tempo.", PESSOAS, "Beto, Caio");
        m[f[2].n] = "pronto"; ver(1, "Beto, Caio, Ana. Parece justo. Falta a quinta pergunta: quem fica pior?", f, "Beto, Caio, Ana");
      },
    },
    nunca: {
      titulo: "Quem nunca é chamado",
      codigo: ["chame o maior nível", "chega mais alguém grave", "passam 30 minutos; repita"],
      rodar(foto) {
        let espera = 120; const vindos = ["Beto", "Eva", "Gil", "Lia", "Rui"];
        const ver = (l, t, i, c) => foto(l, t, [{ nome: "Na sala", itens: [item("Caio", `nível 1, ${espera} min`, "marcado"), ...(vindos[i] ? [item(vindos[i], "nível 3", "atual")] : [])] }], [conta("Já chamados", c)]);
        ver(0, "Uma pessoa grave é chamada, e chega outra. Quando será a vez do Caio?", 0, 0);
        espera = 150; ver(2, "Beto foi chamado. Chegou a Eva, com nível 3.", 1, 1);
        espera = 180; ver(2, "Eva foi chamada. Chegou o Gil. Caio continua na mesma cadeira.", 2, 2);
        espera = 240; ver(2, "Quatro horas. Ninguém escreveu “deixe o Caio esperando”. A regra faz isso sozinha.", 4, 4);
      },
    },
    tres: degraus("A espera sobe até 3", 3, "Um conserto: esperar também dá nível. Quem passa à frente?", "Caio passou à frente do Beto, que é grave. O conserto criou outro problema."),
    dois: degraus("A espera sobe até 2", 2, "Outro teto: a espera só leva até o nível 2. E agora?", "Beto, grave, vai antes. Caio e Ana ganham da Duda no empate. Mas, se só chegar gente de nível 3, a vez deles não vem.", { n: "Duda", g: 2, e: 0 }),
    grupos: {
      titulo: "O total esconde",
      codigo: ["conte os erros no total", "conte os erros em cada grupo", "compare"],
      rodar(foto) {
        const G = [["grupo A", 80, 4], ["grupo B", 20, 6]], pc = (e, n) => `${(100 * e) / n}%`;
        const ver = (l, t, k, a, b, c) => foto(l, t, [{ nome: "Erros da regra", itens: G.map(([x, n, e], i) => item(x, `${e} em ${n}`, k === i ? "atual" : k === 2 && i === 1 ? "marcado" : "")) }], [conta("Total", a), conta("Grupo A", b), conta("Grupo B", c)]);
        const T = pc(10, 100), A = pc(4, 80), B = pc(6, 20);
        ver(0, "Uma regra errou com 10 de 100 pessoas. O erro pesa igual nos dois grupos? Faça as contas.", -1, "…", "…", "…");
        ver(0, "No total, 10% de erro. O relatório para aqui.", -1, T, "…", "…");
        ver(1, "No grupo A, 4 em 80: 5%.", 0, T, A, "…");
        ver(1, "No grupo B, 6 em 20. Diga o número antes de avançar.", 1, T, A, "…");
        ver(2, "30%: seis vezes o do grupo A. O total escondia isso.", 2, T, A, B);
      },
    },
    medidas: {
      titulo: "Duas medidas de justiça",
      codigo: ["marcados: quantos reincidem?", "não reincidem: quantos marcados?", "as duas ficaram iguais?"],
      rodar(foto) {
        const G = { A: { sim: 50, marcados: 50, certos: 30 }, B: { sim: 20, marcados: 20, certos: 12 } };
        const um = (g) => (100 * G[g].certos) / G[g].marcados, dois = (g) => (100 * (G[g].marcados - G[g].certos)) / (100 - G[g].sim);
        // Quatro fileiras de duas caixas: no celular, a conta cabe junto com o que ela usa.
        const fila = (g, sim, nao, qual, x, y) => ({ nome: `Grupo ${g}: ${sim + nao} ${qual}`, itens: [item(sim, "reincidem", x), item(nao, "não reincidem", y)] });
        const ver = (l, t, a, b, e = "") => foto(l, t, [...["A", "B"].map((g) => fila(g, G[g].certos, G[g].marcados - G[g].certos, "marcados", l === 0 ? e : "", l === 1 ? e : "")), ...["A", "B"].map((g) => fila(g, G[g].sim - G[g].certos, 100 - G[g].sim - (G[g].marcados - G[g].certos), "sem marca", "", l === 1 ? e : ""))], [conta("1ª medida, A e B", a), conta("2ª medida, A e B", b)]);
        ver(0, "Tudo inventado: A e B têm 100 pessoas cada e não são raça.", "…", "…");
        ver(0, "A regra marca quem teria mais risco de reincidir. Ela é justa?", "…", "…");
        ver(0, "Dos marcados, 30 de 50 reincidem no A, e 12 de 20 no B. Mesma proporção.", `${um("A")}% e ${um("B")}%`, "…", "atual");
        ver(1, "Agora só quem não reincide: 50 pessoas no A e 80 no B. Que parte delas foi marcada?", `${um("A")}% e ${um("B")}%`, "…", "atual");
        ver(1, "20 de 50 no A, e 8 de 80 no B. Quatro vezes mais, para quem não reincidiu.", `${um("A")}% e ${um("B")}%`, `${dois("A")}% e ${dois("B")}%`, "atual");
        ver(2, "Pela primeira medida, é igual. Pela segunda, não. Qual vale é escolha de pessoas.", `${um("A")}% e ${um("B")}%`, `${dois("A")}% e ${dois("B")}%`);
      },
    },
  });
})();
