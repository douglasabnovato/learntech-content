// Escolher alguém para uma vaga: que pista serve, quando fixar o peso e com quem um programa erra. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toFixed(1).replace(".", ",");
  const NA = ["4, 5 e 4", "3, 3 e 4", "5, 5 e 5"], NB = ["5, 5 e 4", "4, 4 e 5", "1, 1 e 1"]; // As médias entram na conta sem arredondar.
  const A = [13 / 3, 10 / 3, 5], B = [14 / 3, 13 / 3, 1], t = (n, e) => 4 * n[0] + 3 * n[1] + e * n[2];
  return motor({
    pistas: {
      titulo: "Que pista serve?",
      codigo: ["o que a pessoa vai fazer?", "esta pista fala disso?", "fique só com o que fala"],
      rodar(foto) {
        const P = [["dobrou dez folhetos", "serve"], ["foto na praia", "não serve"], ["quer ter filhos?", "não pode"], ["contou um erro e o conserto", "serve"]]; let n = 0;
        const ver = (l, x, r) => foto(l, x, [{ nome: "Pistas sobre a pessoa", itens: P.map(([p, s], i) => item(p, i < n ? s : "", i >= n ? "" : l === 1 && i === n - 1 ? "atual" : s === "serve" ? "pronto" : "marcado")) }], [conta("Servem", r)]);
        ver(0, "Tudo inventado. A vaga: dobrar, cortar e avisar quando algo dá errado. Que pistas falam disso?", "…");
        n = 1; ver(1, "Dobrar folhetos é parecido com o trabalho. Serve.", 1);
        n = 2; ver(1, "A foto na praia fala da folga dela, e não do serviço.", 1);
        n = 3; ver(1, "Filhos não têm relação com a vaga. A lei proíbe discriminar por situação familiar.", 1);
        n = 4; ver(1, "Contar um erro e como consertou fala de avisar. Serve.", 2);
        ver(2, "Duas de quatro. As outras duas só trazem risco de escolher mal.", 2);
      },
    },
    peso: {
      titulo: "O peso vem antes",
      codigo: ["escolha os pesos", "some peso × média das notas", "e se o peso mudar depois?"],
      rodar(foto) {
        const ver = (l, x, e, a, b, p) => foto(l, x, [["Pessoa A", NA], ["Pessoa B", NB]].map(([n, v]) => ({ nome: n, itens: ["amostra", "entrevista", "experiência"].map((c, i) => item(c, v[i], i === e ? "atual" : "")) })), [conta("Peso da experiência", p), conta("A e B", `${a} e ${b}`)]);
        ver(0, "Pesos: amostra 4, entrevista 3, experiência 1. A tem mais experiência. Quem fica na frente?", -1, "…", "…", 1);
        ver(1, "B foi melhor na amostra e na entrevista, que pesam mais. Mas é quase empate: vale outra conversa.", -1, br(t(A, 1)), br(t(B, 1)), 1);
        ver(2, "Agora alguém diz: “a experiência devia pesar 3”. Quem passa à frente?", 2, "…", "…", 3);
        ver(2, "A, e com folga. Mudar o peso depois de ver as notas pode ser um jeito de escolher a pessoa.", 2, br(t(A, 3)), br(t(B, 3)), 3);
      },
    },
    discordam: {
      titulo: "A média esconde",
      codigo: ["tire a média das três notas", "maior nota menos menor nota", "3 pontos ou mais? conversem"],
      rodar(foto) {
        const N = [["Pessoa A", [3, 3, 4]], ["Pessoa C", [5, 2, 5]]], q = ["Marli", "Neide", "Zuleica"];
        const ver = (l, x, e, a, b) => foto(l, x, N.map(([n, v]) => ({ nome: `Entrevista, ${n.toLowerCase().replace("pessoa a", "pessoa A").replace("pessoa c", "pessoa C")}`, itens: v.map((y, i) => item(q[i], `nota ${y}`, e(n, y))) })), [conta("Médias, A e C", a), conta("Diferença, A e C", b)]);
        ver(0, "Cada irmã deu nota sozinha, antes de conversar. Calcule as duas médias.", () => "", "…", "…");
        ver(0, "A: 10 ÷ 3 ≈ 3,3. C: 12 ÷ 3 = 4. C parece melhor. Está decidido?", () => "", "≈ 3,3 e 4", "…");
        ver(1, "Em A, 4 − 3 = 1. Em C, 5 − 2 = 3.", (n) => (n === "Pessoa C" ? "atual" : ""), "≈ 3,3 e 4", "1 e 3");
        ver(2, "A Neide pode ter ouvido algo, ou usado outra régua. Perguntem a ela antes de usar a média.", (n, y) => (y === 2 ? "marcado" : ""), "≈ 3,3 e 4", "1 e 3");
      },
    },
    triagem: {
      titulo: "Aprova 90% dos bons",
      codigo: ["conte os erros no total", "conte os erros por bairro", "com quem ele erra?"],
      rodar(foto) {
        const G = [["bairro 1", 80, 2], ["bairro 2", 20, 8]], pc = ([, n, e]) => `${String((100 * e) / n).replace(".", ",")}%`;
        const ver = (l, x, i, a, b) => foto(l, x, [{ nome: "Pessoas boas recusadas por engano", itens: G.map((g, k) => item(g[0], `${g[2]} em ${g[1]}`, k === i ? "atual" : l === 2 && k === 1 ? "marcado" : "")) }], [conta("Erro no total", a), conta("Bairros 1 e 2", b)]);
        ver(0, "Cem pessoas boas para a vaga, em dois bairros inventados. O programa recusou 10. É pouco?", -1, "…", "…");
        ver(0, "(2 + 8) ÷ 100 = 10% de erro. “Aprova 90% das pessoas boas”, diz o anúncio.", -1, "10%", "…");
        ver(1, `No bairro 1, 2 em 80: ${pc(G[0])}. E no bairro 2?`, 0, "10%", `${pc(G[0])} e …`);
        ver(1, `8 em 20: ${pc(G[1])}. Dezesseis vezes mais.`, 1, "10%", `${pc(G[0])} e ${pc(G[1])}`);
        ver(2, "O número era verdadeiro, e escondia quem fica de fora. Peça sempre o erro por grupo.", -1, "10%", `${pc(G[0])} e ${pc(G[1])}`);
      },
    },
  });
})();
