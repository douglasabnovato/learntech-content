// Três questões resolvidas por eliminação e a conta dos acertos sem os chutes. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const questao = (titulo, codigo, opcoes, passos) => ({
    titulo, codigo,
    rodar(foto) {
      const estado = opcoes.map(() => "");
      for (const [linha, texto, i, vira, valor] of passos) {
        const itens = opcoes.map((o, k) => item("abcd"[k], o, k === i && !vira ? "atual" : k === i ? vira : estado[k]));
        if (vira) estado[i] = vira;
        foto(linha, texto, [{ nome: "As opções", itens }], [conta("Opções vivas", estado.filter((e) => e !== "marcado").length), ...(valor ? [conta("Resposta", valor)] : [])]);
      }
    },
  });
  const N = "marcado", S = "pronto";
  return motor({
    negacao: questao("Negar “algum”", ["o que a pergunta pede?", "procure um caso que derrube a opção", "confira a que sobrou"],
      ["algum está preso", "nenhum está solto", "todos estão soltos", "nem todos estão soltos"], [
        [0, "Qual é a negação de “algum cabo está solto”? Procure o que torna a frase falsa."],
        [1, "a: três cabos, um preso e dois soltos. A opção vale, e a frase também. Não nega.", 0, N],
        [1, "c: todos soltos. Então algum está solto: a frase continua valendo.", 2, N],
        [1, "d: o mesmo exemplo dos três cabos serve. As duas valem juntas.", 3, N],
        [2, "b: se nenhum está solto, a frase é falsa. Se algum está, a opção é falsa. Uma nega a outra.", 1, S, "b"],
      ]),
    rede: questao("Endereços numa /27", ["quantos bits sobram?", "corte o que não bate", "tire os dois reservados"],
      ["30", "32", "27", "14"], [
        [0, "Quantos equipamentos cabem numa rede /27, no uso comum? O endereço tem 32 bits."],
        [0, "32 − 27 = 5 bits para os equipamentos. 2 × 2 × 2 × 2 × 2 = 32 endereços."],
        [1, "c: 27 é o tamanho da parte da rede, e não a quantidade de endereços.", 2, N],
        [1, "d: 14 seria com 4 bits, numa rede /28.", 3, N],
        [2, "b: 32 é o total. O primeiro nomeia a rede, e o último avisa a todos.", 1, N],
        [2, "a: 32 − 2 = 30. É a única que resta, e a conta confirma.", 0, S, "a"],
      ]),
    porcento: questao("Sobe 10%, desce 10%", ["ponha um número fácil", "faça as duas contas", "compare com o começo"],
      ["volta ao mesmo valor", "1% maior", "1% menor", "10% menor"], [
        [0, "Um preço sobe 10% e depois cai 10%. Como fica? Comece com 100 reais."],
        [1, "Sobe 10% de 100: 110. A queda agora é sobre 110. Quanto é 10% de 110?"],
        [1, "110 − 11 = 99. Não voltou a 100: a opção a cai.", 0, N],
        [2, "b: 99 é menor que 100. Não pode ser “maior”.", 1, N],
        [2, "d: 10% menor seria 90.", 3, N],
        [2, "c: de 100 para 99 é 1% menor. Serve para qualquer preço inicial.", 2, S, "c"],
      ]),
    chutes: {
      titulo: "Acertou ou teve sorte?",
      codigo: ["conte os acertos do bloco", "tire os marcados com “?”", "calcule o que você sabe"],
      rodar(foto) {
        const R = [["1", "certa"], ["2", "certa ?"], ["3", "errada"], ["4", "certa"], ["5", "certa ?"]];
        const ver = (l, t, f, a, p) => foto(l, t, [{ nome: "Um bloco de cinco", itens: R.map(([n, d]) => item(n, d, f(d))) }], [conta("Acertos", a), conta("Do bloco", p)]);
        ver(0, "O “?” marca o que foi no chute. Quantos acertos levar para o plano?", () => "", "…", "…");
        ver(0, "No gabarito, são quatro certas em cinco.", (d) => (d.startsWith("certa") ? "atual" : ""), "4", "80%");
        ver(1, "Duas foram no chute. Hoje deram certo; em outra prova, talvez não.", (d) => (d === "certa ?" ? "marcado" : d === "certa" ? "atual" : ""), "4 − 2", "…");
        ver(2, "2 ÷ 5 = 40%. É esse, e não 80%, o número a levar. Com cinco questões, ainda é só uma pista.", (d) => (d === "certa ?" ? "marcado" : d === "certa" ? "pronto" : ""), "2", "40%");
      },
    },
  });
})();
