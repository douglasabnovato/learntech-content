// Os pacotes da casa de sementes: a volta, a ordem e quem sente a mudança. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const ANTES = { telas: ["empréstimos", "catálogo"], empréstimos: ["sócios", "catálogo", "avisos"], catálogo: ["empréstimos"], avisos: ["sócios"], sócios: [] };
  const DEPOIS = { ...ANTES, telas: ["empréstimos", "catálogo", "consultas"], consultas: ["empréstimos", "catálogo"], catálogo: [] };
  const LUGARES = { telas: [60, 20], consultas: [240, 20], empréstimos: [80, 90], catálogo: [250, 90], avisos: [60, 160], sócios: [190, 160] };
  const desenho = (g, estados, usada = () => false) => {
    const ruas = Object.keys(g).flatMap((a) => g[a].map((b) => [a, b]));
    const d = mapa(Object.fromEntries(Object.keys(g).map((n) => [n, LUGARES[n]])), ruas, 184, estados, (a, b) => (usada(a, b) ? "usada" : ""), () => "", true);
    // Ida e volta entre os mesmos pacotes: duas linhas, cada uma com a sua ponta à vista, fora das caixas.
    const ligacoes = d.ligacoes.map((l, i) => {
      const [a, b] = ruas[i];
      if (!g[b].includes(a)) return l;
      const lado = l.x2 > l.x1 ? -9 : 9, recuo = l.x2 > l.x1 ? -6 : 20;
      return { ...l, y1: l.y1 + lado, y2: l.y2 + lado, x2: l.x2 + recuo };
    });
    return { ...d, ligacoes, descricao: `Quem precisa de quem: ${ruas.map(([a, b]) => `${a} precisa de ${b}`).join("; ")}.` };
  };
  const estados = (nomes, estado) => Object.fromEntries(nomes.map((n) => [n, estado]));
  const mudou = (titulo, g, textos) => ({
    titulo,
    codigo: ["marque o pacote que mudou", "ache quem aponta para ele", "repita com quem foi alcançado", "acabou: conte quem conferir"],
    rodar(foto) {
      const vistos = ["sócios"];
      let novos = [], k = 0;
      const ver = (linha) => foto(linha, textos[k++], [], [conta("Pacotes a conferir", vistos.length - 1)], desenho(g, { ...estados(vistos, "pronto"), ...estados(novos, "atual"), sócios: "marcado" }, (a, b) => novos.includes(a) && vistos.includes(b) && !novos.includes(b)));
      ver(0);
      for (let linha = 1; ; linha = 2) {
        novos = Object.keys(g).filter((p) => !vistos.includes(p) && g[p].some((q) => vistos.includes(q)));
        if (!novos.length) break;
        vistos.push(...novos);
        ver(linha);
      }
      ver(3);
    },
  });
  return motor({
    siga: {
      titulo: "Siga as setas",
      codigo: ["entre num pacote", "siga a próxima seta dele", "sem seta: feche e volte", "já está aberto: é uma volta"],
      rodar(foto) {
        const aberto = [], fechado = [];
        const ver = (linha, texto, volta = []) => foto(linha, texto, [{ nome: "Caminho aberto", itens: aberto.map((p) => item(p)) }], [conta("Volta", volta.length ? "achada" : "procurando")], desenho(ANTES, { ...estados(fechado, "pronto"), ...(volta.length ? estados(volta, "marcado") : estados(aberto.slice(-1), "atual")) }, (a, b) => volta.includes(a) && volta.includes(b)));
        aberto.push("telas");
        ver(0, "Comece pelas telas, que ninguém usa. A seta sai de quem precisa.");
        aberto.push("empréstimos");
        ver(1, "Telas precisa de empréstimos. O caminho cresce.");
        aberto.push("sócios");
        ver(1, "Empréstimos precisa de sócios.");
        fechado.push(aberto.pop());
        ver(2, "De sócios não sai nenhuma seta. Feche e volte a empréstimos.");
        aberto.push("catálogo");
        ver(1, "Empréstimos também precisa de catálogo.");
        ver(3, "Catálogo precisa de empréstimos, que já está no caminho. É uma volta: um não se testa sem o outro.", ["empréstimos", "catálogo"]);
      },
    },
    conserto: {
      titulo: "O conserto e a ordem",
      codigo: ["tire a seta que faz a volta", "crie quem olha os dois", "monte quem só usa o que está pronto"],
      rodar(foto) {
        const prontos = [];
        const ver = (linha, texto, g, marca) => foto(linha, texto, [{ nome: "Ordem de montagem", itens: prontos.map((p) => item(p)) }], [conta("Prontos", `${prontos.length} de ${Object.keys(g).length}`)], desenho(g, { ...estados(prontos, "pronto"), ...marca }, (a, b) => marca.catálogo === "marcado" && a === "catálogo" && b === "empréstimos"));
        ver(0, "O catálogo quer mostrar quantos pacotes estão fora. Por isso pergunta aos empréstimos.", ANTES, { catálogo: "marcado", empréstimos: "marcado" });
        ver(1, "Nasce o pacote consultas, que olha os dois. O catálogo deixa de conhecer os empréstimos.", DEPOIS, { consultas: "atual" });
        const FALAS = { sócios: "Sócios não precisa de ninguém. Pode ser o primeiro.", catálogo: "Catálogo também ficou sem seta de saída.", avisos: "Avisos só precisa de sócios, que já está pronto.", empréstimos: "Empréstimos usa os três que já estão prontos.", consultas: "Consultas usa empréstimos e catálogo.", telas: "Telas fica por último. Há uma ordem, porque não há volta." };
        for (const p of ["sócios", "catálogo", "avisos", "empréstimos", "consultas", "telas"]) {
          if (!DEPOIS[p].every((q) => prontos.includes(q))) throw new Error(`${p} fora de ordem`);
          prontos.push(p);
          ver(2, FALAS[p], DEPOIS, { [p]: "atual" });
        }
      },
    },
    antes: mudou("Mudou sócios, antes", ANTES, ["O cadastro de sócios mudou. Leia as setas ao contrário: quem aponta para ele?", "Empréstimos e avisos usam sócios. Precisam ser conferidos.", "Telas e catálogo usam empréstimos. O catálogo entrou por causa da volta.", "Todos os outros quatro. Foi a surpresa do começo do capítulo."]),
    depois: mudou("Mudou sócios, depois", DEPOIS, ["A mesma mudança, no desenho arrumado.", "Empréstimos e avisos continuam na lista.", "Telas e consultas usam empréstimos. O catálogo não aparece.", "Quatro outra vez, mas o catálogo ficou de fora, e agora há uma ordem para conferir."]),
  });
})();
