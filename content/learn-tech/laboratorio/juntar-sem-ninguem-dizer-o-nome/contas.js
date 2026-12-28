// O k-médias com dois começos, o cotovelo e a corrente de casas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const RUAS = [[3, 2], [4, 3], [2, 3], [12, 4], [13, 3], [11, 5], [5, 14], [4, 13], [6, 15]];
  const NOMES = [..."ABCDEFGHI"];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const virgula = (n) => n.toFixed(1).replace(".", ",");
  const donos = (centros) => RUAS.map((r) => centros.map((c) => dist(r, c)).reduce((m, d, i, l) => (d < l[m] ? i : m), 0));
  const medias = (centros, dono) => centros.map((c, i) => {
    const meus = RUAS.filter((_, j) => dono[j] === i);
    return meus.length ? [0, 1].map((k) => meus.reduce((s, r) => s + r[k], 0) / meus.length) : c;
  });
  const aperto = (centros, dono) => RUAS.reduce((s, r, j) => s + dist(r, centros[dono[j]]) ** 2, 0);
  // Cada volta tem dois passos: as ruas escolhem o centro, e o centro anda.
  function voltas(centros) {
    const fotos = [];
    let dono = RUAS.map(() => -1);
    while (true) {
      const novo = donos(centros);
      const mudou = novo.map((d, i) => d !== dono[i]);
      dono = novo;
      const parou = !mudou.includes(true);
      fotos.push({ fase: parou ? 3 : 1, dono, mudou, centros, aperto: aperto(centros, dono) });
      if (parou) return fotos;
      centros = medias(centros, dono);
      fotos.push({ fase: 2, dono, mudou: mudou.map(() => false), centros, aperto: aperto(centros, dono) });
    }
  }
  const CODIGO = ["escolha onde começam os centros", "cada rua vai ao centro mais próximo", "cada centro vai à média das suas ruas", "nenhuma rua mudou: pare"];
  function cena(foto, comeco, textos) {
    const desenhar = (linha, texto, f) => foto(linha, texto, [0, 1, 2].map((g) => ({ nome: `Grupo ${g}: centro em ${f.centros[g].map(virgula).join(" e ")}`, itens: RUAS.flatMap((r, i) => (f.dono[i] === g ? [item(NOMES[i], r.join(" e "), f.fase === 3 ? "pronto" : f.mudou[i] ? "atual" : "")] : [])) })), [conta("Aperto", f.aperto === null ? "ainda não há" : virgula(f.aperto))]);
    desenhar(0, textos[0], { fase: 0, dono: RUAS.map((_, i) => comeco.indexOf(i)), mudou: RUAS.map(() => true), centros: comeco.map((i) => RUAS[i]), aperto: null });
    voltas(comeco.map((i) => RUAS[i])).forEach((f, n) => desenhar(f.fase, textos[n + 1], f));
  }
  const combinar = (k, de = 0) => (k === 0 ? [[]] : NOMES.flatMap((_, i) => (i < de ? [] : combinar(k - 1, i + 1).map((c) => [i, ...c]))));
  const MELHOR = [1, 2, 3, 4, 5].map((k) => Math.min(...combinar(k).map((c) => voltas(c.map((i) => RUAS[i])).at(-1).aperto)));
  const CASAS = [[0, 0], [1, 0], [2, 1], [3, 1], [4, 2], [5, 2], [6, 3], [1, 8]];
  return motor({
    espalhado: {
      titulo: "Começo espalhado",
      codigo: CODIGO,
      rodar(foto) {
        cena(foto, [0, 3, 6], ["Os centros começam nas ruas A, D e G, longe umas das outras.", "Cada rua escolhe o centro mais próximo. Os três tipos já se separam.", "Os centros andam para o meio das suas ruas, e o aperto cai.", "Ninguém troca de grupo. Três grupos de três ruas."]);
      },
    },
    amontoado: {
      titulo: "Começo amontoado",
      codigo: CODIGO,
      rodar(foto) {
        cena(foto, [0, 1, 2], ["Agora os centros começam em A, B e C, três ruas quase iguais.", "O centro de B fica com quase todo mundo.", "Ele anda para o meio de papel e plástico, onde não há rua nenhuma.", "Só a rua B muda de grupo: ficou mais perto de A.", "Os centros se ajustam pouco. O aperto quase não melhora.", "Parou, e muito pior. O programa não avisa: quem conta é o aperto."]);
      },
    },
    cotovelo: {
      titulo: "Quantos grupos?",
      codigo: ["teste um grupo a mais", "veja quanto o aperto caiu", "pare onde ele quase não cai mais"],
      rodar(foto) {
        const TEXTOS = ["Um grupo só: o centro fica no meio de tudo, longe de todos.", "Com dois, melhora muito. Será que três melhoram mais?", "Com três, o aperto despenca para 10,7. São as ruas pequenas, as de papel e as de plástico.", "Com quatro, quase nada. O quarto grupo só parte um dos três.", "O aperto sempre cai. O cotovelo é onde ele para de cair muito: em três."];
        TEXTOS.forEach((texto, n) => foto(n === 0 ? 0 : n < 3 ? 1 : 2, texto, [{ nome: "Menor aperto com cada quantidade", itens: MELHOR.slice(0, n + 1).map((a, i) => item(i === 0 ? "1 grupo" : `${i + 1} grupos`, virgula(a), n === 4 && i === 2 ? "pronto" : i === n ? "atual" : "")) }], [conta("Caiu", n === 0 ? "ainda não há" : virgula(MELHOR[n - 1] - MELHOR[n]))]));
      },
    },
    corrente: {
      titulo: "A fila de casas",
      codigo: ["conte as vizinhas no raio de 1,5", "duas ou mais: é miolo", "miolos vizinhos se emendam", "quem está perto de um miolo entra", "sem miolo por perto: ponto solto"],
      rodar(foto) {
        const vizinhas = CASAS.map((c) => CASAS.filter((o) => o !== c && dist(c, o) <= 1.5).length);
        const nome = (i) => String(i + 1);
        const lugares = Object.fromEntries(CASAS.map(([x, y], i) => [nome(i), [24 + 42 * x, 150 - 15 * y]]));
        const pares = CASAS.flatMap((c, i) => CASAS.flatMap((o, j) => (j > i && dist(c, o) <= 1.5 ? [[nome(i), nome(j)]] : [])));
        const miolo = vizinhas.map((v) => v >= 2);
        const ver = (linha, texto, ruas, estado, dentro) => foto(linha, texto, [], [conta("Casas no grupo", dentro)], mapa(lugares, ruas, 172, Object.fromEntries(CASAS.map((_, i) => [nome(i), estado(i)])), () => ""));
        ver(0, "Oito casas: sete ao longo do rio e uma longe. Nenhuma linha ainda.", [], () => "", 0);
        ver(0, "Cada linha liga duas casas a até 1,5 de distância. A casa 8 ficou sem linha.", pares, () => "", 0);
        ver(1, "As casas de 2 a 6 têm duas vizinhas cada: são o miolo.", pares, (i) => (miolo[i] ? "atual" : ""), 0);
        ver(2, "Miolos ligados formam um grupo só, comprido como o rio.", pares, (i) => (miolo[i] ? "pronto" : ""), 5);
        ver(3, "As pontas, 1 e 7, têm uma vizinha só, mas ela é miolo. Entram também.", pares, (i) => (miolo[i] ? "pronto" : vizinhas[i] === 1 ? "atual" : ""), 7);
        ver(4, "A casa 8 fica de fora. Pode ser um erro de cadastro, ou a casa que mais interessa.", pares, (i) => (vizinhas[i] ? "pronto" : "marcado"), 7);
      },
    },
  });
})();
