// As cenas desta demonstração: dois falando juntos, a troca de antena com e sem margem, e o túnel.
globalThis.Oficina = Memoria(
  (() => {
    const cru = (texto) => ({ toString: () => texto });
    const sinais = (v) => cru(v.map((n) => String(n).replace("-", "−")).join(", "));
    const [ANA, BETO] = [
      [1, -1, 1, -1],
      [1, 1, -1, -1],
    ];
    const somar = (a, b) => a.map((n, i) => n + b[i]);
    const trocar = (v) => v.map((n) => -n || 0);
    // Multiplica sinal por sinal, soma e divide por 4.
    const ouvir = (ar, codigo) => ar.reduce((s, n, i) => s + n * codigo[i], 0) / 4;

    const A = [9, 8, 7, 6, 5, 6, 4, 5, 3, 2];
    const B = [3, 4, 6, 7, 6, 5, 6, 4, 7, 8];
    // Uma foto nas medidas em que algo muda, e uma no fim.
    function andar(m, foto, margem, textos, falha) {
      const v = m.variaveis;
      let [com, trocas] = ["A", 0];
      A.forEach((a, i) => {
        const outra = com === "A" ? "B" : "A";
        const forca = { A: a, B: B[i] };
        const muda = forca[outra] > forca[com] + margem;
        if (muda) [com, trocas] = [outra, trocas + 1];
        const texto = textos[i + 1];
        if (!texto) return;
        const fim = i + 1 === A.length;
        Object.assign(v, { medida: i + 1, "força de A": a, "força de B": B[i], usando: cru(com), trocas });
        const marca = muda ? { muda: ["usando", "trocas"] } : { olha: ["força de A", "força de B"] };
        foto(muda ? 1 : 0, texto, fim && falha ? { errado: ["trocas"], falha } : marca);
      });
    }

    return {
      juntos: {
        titulo: "Dois falando ao mesmo tempo",
        codigo: ["para 1, o código", "para 0, o código trocado", "no ar, os dois somados", "vezes o código, some, ÷ 4"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.Ana = sinais(ANA);
          foto(0, "Ana manda 1: transmite o próprio código.", { muda: ["Ana"] });
          v.Beto = sinais(trocar(BETO));
          foto(1, "Beto manda 0: os sinais do código dele, trocados.", { muda: ["Beto"] });
          const ar = somar(ANA, trocar(BETO));
          v["no ar"] = sinais(ar);
          foto(2, "A antena recebe a soma. Parece uma bagunça.", { muda: ["no ar"], olha: ["Ana", "Beto"] });
          v["ouve Ana"] = sinais([ouvir(ar, ANA)]);
          foto(3, "Pelo código da Ana: (0 + 2 + 2 + 0) ÷ 4 = 1. Ela mandou 1.", { muda: ["ouve Ana"], olha: ["no ar"] });
          v["ouve Beto"] = sinais([ouvir(ar, BETO)]);
          foto(3, "Pelo do Beto: (0 − 2 − 2 + 0) ÷ 4 = −1. Ele mandou 0.", { muda: ["ouve Beto"], olha: ["no ar"] });
        },
      },
      parecidos: {
        titulo: "Erro: códigos parecidos",
        codigo: ["código 1:  1, 1, 1, 1", "código 2:  1, 1, 1, −1", "# o certo", "códigos cuja conta dá zero"],
        rodar(m, foto) {
          const v = m.variaveis;
          const [um, dois] = [
            [1, 1, 1, 1],
            [1, 1, 1, -1],
          ];
          const ar = somar(um, trocar(dois));
          v["no ar"] = sinais(ar);
          foto(1, "O primeiro manda 1, e o segundo manda 0.", { muda: ["no ar"] });
          v["ouve o 1º"] = cru(String(ouvir(ar, um)).replace(".", ","));
          foto(0, "Deveria dar 1. O outro entrou na conta.", { errado: ["ouve o 1º"], olha: ["no ar"], falha: "o resultado não é 1 nem −1" });
          v["Ana × Beto"] = ouvir(ANA, BETO) * 4;
          foto(3, "Os da cena anterior: 1 − 1 − 1 + 1 = 0. Um não aparece no outro.", { muda: ["Ana × Beto"] });
        },
      },
      sem: {
        titulo: "Erro: trocar assim que passar",
        codigo: ["meça as duas antenas", "a outra é melhor? troque"],
        rodar(m, foto) {
          andar(
            m,
            foto,
            0,
            {
              1: "Começa perto da antena A.",
              4: "B passou na frente. Troca.",
              6: "A passou de novo. Volta.",
              7: "B outra vez.",
              8: "A de novo.",
              9: "B mais uma vez. Foi só um quarteirão.",
              10: "Cada troca é uma chance de a conversa falhar.",
            },
            "5 trocas para andar um quarteirão",
          );
        },
      },
      com: {
        titulo: "Exigir uma margem",
        codigo: ["meça as duas antenas", "melhor por mais de 2? troque"],
        rodar(m, foto) {
          andar(m, foto, 2, {
            1: "Começa perto da antena A.",
            4: "B está melhor por 1. É pouco: fica.",
            7: "Melhor por 2, e a regra pede mais de 2. Fica na pior por um tempo.",
            9: "7 é maior que 3 + 2. Agora vale trocar.",
            10: "Uma troca só. O preço foi usar um sinal mais fraco no caminho.",
          });
        },
      },
      tunel: {
        titulo: "A casa que reencaminha",
        codigo: ["avise o agente de casa", "Bia escreve para casa", "o agente põe em outro pacote", "você abre o de fora"],
        rodar(m, foto) {
          const v = m.variaveis;
          const agente = m.criar("Agente de casa", { "203.0.113.20": cru("está em casa") });
          agente.campos = { "203.0.113.20": cru("198.51.100.7") };
          foto(0, "Você chegou a outra rede e avisou o endereço de visita.", { muda: ["1.203.0.113.20"] });
          v["para (dentro)"] = cru("203.0.113.20");
          v.milissegundos = 80;
          foto(1, "Ela não sabe que você saiu. O pacote chega à sua casa.", { muda: ["para (dentro)", "milissegundos"] });
          v["para (fora)"] = cru("198.51.100.7");
          v.milissegundos = 80 + 90;
          foto(2, "O pacote dela viaja dentro de outro. É um túnel.", { muda: ["para (fora)", "milissegundos"], olha: ["1.203.0.113.20"] });
          v["para (fora)"] = cru("aberto");
          foto(3, "Dentro está o original, intacto. Mesmo com Bia na sua sala, foram 170 ms.", { muda: ["para (fora)"], olha: ["para (dentro)", "milissegundos"] });
        },
      },
    };
  })(),
);
