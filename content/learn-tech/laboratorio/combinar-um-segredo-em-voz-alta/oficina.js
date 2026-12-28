// As cenas desta demonstração: o segredo combinado em público, o impostor no meio e o curioso que tenta todas.
globalThis.Oficina = Memoria(
  (() => {
    // Potência com o resto tirado a cada passo, para o número não crescer.
    const potencia = (base, vezes, resto) => {
      let r = 1;
      for (let i = 0; i < vezes; i++) r = (r * base) % resto;
      return r;
    };
    const [BASE, RESTO, ANA, BETO, IMPOSTOR] = [5, 23, 6, 15, 13];
    const [diz, dizBeto, dizImpostor] = [ANA, BETO, IMPOSTOR].map((n) => potencia(BASE, n, RESTO));

    return {
      segredo: {
        titulo: "Os dois chegam ao mesmo número",
        codigo: ["em público: 5 e 23", "cada um escolhe em silêncio", "diz 5 elevado a ele, resto por 23", "eleva o que ouviu"],
        rodar(m, foto) {
          const ana = m.criar("Ana", { escolhe: ANA });
          const beto = m.criar("Beto", { escolhe: BETO });
          foto(1, "Ninguém mais sabe o 6 e o 15.", { muda: ["1.escolhe", "2.escolhe"] });
          ana.campos.diz = diz;
          m.tela.push(`Ana: ${diz}`);
          foto(2, "Ana calcula 5⁶ e tira o resto por 23. Todos ouvem.", { muda: ["1.diz"], olha: ["1.escolhe"] });
          beto.campos.diz = dizBeto;
          m.tela.push(`Beto: ${dizBeto}`);
          foto(2, "Beto faz a mesma conta com o 15.", { muda: ["2.diz"], olha: ["2.escolhe"] });
          ana.campos.segredo = potencia(dizBeto, ANA, RESTO);
          foto(3, "Ana eleva o 19 ao número dela.", { muda: ["1.segredo"], olha: ["2.diz", "1.escolhe"] });
          beto.campos.segredo = potencia(diz, BETO, RESTO);
          foto(3, "Beto eleva o 8 ao dele. Deu igual, e o 2 nunca foi dito.", { muda: ["2.segredo"], olha: ["1.diz", "2.escolhe"] });
        },
      },
      impostor: {
        titulo: "Erro: combinar sem saber com quem",
        codigo: ["troque os números", "cifre com o segredo", "# o certo", "confira a assinatura do site"],
        rodar(m, foto) {
          const ana = m.criar("Ana", { ouviu: dizImpostor });
          const beto = m.criar("Beto", { ouviu: dizImpostor });
          const meio = m.criar("Impostor", { escolhe: IMPOSTOR });
          foto(0, "O impostor corta a conversa e diz 21 aos dois.", { muda: ["1.ouviu", "2.ouviu"], olha: ["3.escolhe"] });
          ana.campos.segredo = potencia(dizImpostor, ANA, RESTO);
          beto.campos.segredo = potencia(dizImpostor, BETO, RESTO);
          meio.campos["com Ana"] = potencia(diz, IMPOSTOR, RESTO);
          meio.campos["com Beto"] = potencia(dizBeto, IMPOSTOR, RESTO);
          foto(1, "Ele abre com um segredo, lê, fecha com o outro e passa adiante.", {
            errado: ["3.com Ana", "3.com Beto"],
            olha: ["1.segredo", "2.segredo"],
            falha: "a cifra é perfeita, e o impostor leu tudo",
          });
          ana.campos = { ouviu: dizImpostor, assinatura: "não confere" };
          beto.campos = { ouviu: dizImpostor };
          meio.campos = { escolhe: IMPOSTOR };
          foto(3, "O número veio sem a assinatura do Beto. Ana para antes de mandar nada.", { muda: ["1.assinatura"] });
        },
      },
      curioso: {
        titulo: "O curioso tenta todas",
        codigo: ["ouviu: 5, 23 e 8", "tente 1, 2, 3…", "deu 8? achou"],
        rodar(m, foto) {
          const v = m.variaveis;
          const textos = ["5 não é 8.", "25 tira 23: resto 2.", "2 vezes 5.", "50 tira 46: resto 4.", "4 vezes 5. Ainda não.", "100 tira 92. É o número da Ana, em seis tentativas."];
          for (let n = 1; n <= ANA; n++) {
            v.tentativa = n;
            v.resto = potencia(BASE, n, RESTO);
            foto(n === ANA ? 2 : 1, textos[n - 1], { muda: ["tentativa", "resto"] });
          }
        },
      },
      tamanho: {
        titulo: "Por que os números são enormes",
        codigo: ["tentativas = resto − 1", "dobre os algarismos", "dobre de novo"],
        rodar(m, foto) {
          const v = m.variaveis;
          const cru = (texto) => ({ toString: () => texto });
          v["resto por"] = 23;
          v.tentativas = 22;
          foto(0, "Com 23, são no máximo 22. Dá para fazer à mão.", { muda: ["tentativas"], olha: ["resto por"] });
          v["resto por"] = cru("um de 9 algarismos");
          v.tentativas = cru("centenas de milhões");
          foto(1, "Um computador comum ainda resolve depressa.", { muda: ["resto por", "tentativas"] });
          v["resto por"] = cru("um de 600 algarismos");
          v.tentativas = cru("um número de 600 algarismos");
          foto(2, "Há atalhos melhores que tentar todas. Nenhum conhecido chega perto.", { muda: ["resto por", "tentativas"] });
        },
      },
    };
  })(),
);
