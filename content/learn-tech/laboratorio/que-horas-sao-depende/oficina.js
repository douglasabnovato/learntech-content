// As cenas desta demonstração: o relógio lógico, a comparação de vetores, a média de Berkeley e a duração negativa.
globalThis.Oficina = Memoria(
  (() => {
    const GENTE = ["Ana", "Beto", "Caio"];
    const cru = (texto) => ({ toString: () => texto });
    const EVENTOS = [
      { quem: 0, nome: "a1", fala: "Ana trabalha. O número dela passa a 1." },
      {
        quem: 0,
        nome: "a2",
        envia: "x",
        fala: "Ana envia a Beto. A mensagem leva o número 2.",
      },
      { quem: 1, nome: "b1", fala: "Beto trabalha, sem saber de Ana." },
      {
        quem: 1,
        nome: "b2",
        recebe: "x",
        fala: "Beto tinha 1 e recebeu 2. O maior é 2, mais 1 dá 3.",
      },
      {
        quem: 1,
        nome: "b3",
        envia: "y",
        fala: "Beto envia a Caio. A mensagem leva o 4.",
      },
      {
        quem: 2,
        nome: "c1",
        fala: "Caio trabalha. Não sabe de ninguém: número 1.",
      },
      {
        quem: 2,
        nome: "c2",
        recebe: "y",
        fala: "Caio tinha 1 e recebeu 4. O maior é 4, mais 1 dá 5.",
      },
    ];

    return {
      numeros: {
        titulo: "O maior dos dois, mais 1",
        codigo: ["a cada acontecimento, some 1", "a mensagem leva o seu número", "recebeu? o maior dos dois, mais 1"],
        rodar(m, foto) {
          const gente = GENTE.map((nome) => m.criar(nome, { número: 0, vetor: cru("0, 0, 0") }));
          const sabe = GENTE.map(() => [0, 0, 0]);
          const cartas = {};
          for (const { quem, envia, recebe, fala } of EVENTOS) {
            const { campos } = gente[quem];
            const carta = cartas[recebe];
            if (carta) {
              campos.número = Math.max(campos.número, carta.numero);
              sabe[quem] = sabe[quem].map((n, i) => Math.max(n, carta.vetor[i]));
            }
            campos.número++;
            sabe[quem][quem]++;
            campos.vetor = cru(sabe[quem].join(", "));
            if (envia) cartas[envia] = { numero: campos.número, vetor: [...sabe[quem]] };
            const id = quem + 1;
            foto(recebe ? 2 : envia ? 1 : 0, fala, {
              muda: [`${id}.número`, `${id}.vetor`],
              olha: carta ? [`${id - 1}.número`] : [],
            });
          }
        },
      },
      vetores: {
        titulo: "Antes ou ao mesmo tempo?",
        codigo: ["compare posição por posição", "nenhum valor maior? veio antes", "cada um ganha numa? ao mesmo tempo"],
        rodar(m, foto) {
          const a1 = m.criar("a1", { vetor: cru("1, 0, 0") });
          const c2 = m.criar("c2", { vetor: cru("2, 3, 2") });
          foto(0, "O primeiro acontecimento de Ana e o último de Caio.", {
            olha: ["1.vetor", "2.vetor"],
          });
          m.variaveis.resposta = "a1 veio antes";
          foto(1, "1 ≤ 2, 0 ≤ 3, 0 ≤ 2. O a1 não ganha em nenhuma.", {
            muda: ["resposta"],
            olha: ["1.vetor", "2.vetor"],
          });
          Object.assign(a1, { classe: "c1" }).campos.vetor = cru("0, 0, 1");
          Object.assign(c2, { classe: "a2" }).campos.vetor = cru("2, 0, 0");
          m.variaveis.resposta = "falta comparar";
          foto(0, "Agora o primeiro de Caio e o envio de Ana.", {
            muda: ["1.vetor", "2.vetor", "resposta"],
          });
          m.variaveis.resposta = "ao mesmo tempo";
          foto(2, "O a2 ganha na primeira posição, e o c1, na terceira. Ninguém sabia do outro.", {
            muda: ["resposta"],
            olha: ["1.vetor", "2.vetor"],
          });
        },
      },
      berkeley: {
        titulo: "Três relógios combinam a hora",
        codigo: ["pergunte a hora a todos", "tire a média", "mande a correção de cada um"],
        rodar(m, foto) {
          const minutos = [0, 12, -6];
          const hora = (n) => cru(n < 0 ? `9h${60 + n}` : `10h${String(n).padStart(2, "0")}`);
          const r = m.criar("Relógios", {});
          minutos.forEach((n, i) => (r.campos[GENTE[i]] = hora(n)));
          foto(0, "Ninguém tem a hora certa. Cada um diz a sua.", {
            olha: ["1.Ana", "1.Beto", "1.Caio"],
          });
          const media = minutos.reduce((s, n) => s + n, 0) / minutos.length;
          m.variaveis.média = hora(media);
          foto(1, "Em minutos a partir das 10h: 0, +12 e −6. A soma é 6, e a média, 2.", {
            muda: ["média"],
            olha: ["1.Ana", "1.Beto", "1.Caio"],
          });
          minutos.forEach((n, i) => (r.campos[GENTE[i]] = cru(`${media - n > 0 ? "+" : "−"}${Math.abs(media - n)}`)));
          foto(2, "Cada um recebe só a diferença. O de Beto anda mais devagar até acertar.", {
            muda: ["1.Ana", "1.Beto", "1.Caio"],
            olha: ["média"],
          });
        },
      },
      duracao: {
        titulo: "Erro: medir pela hora do dia",
        codigo: [
          "começo = hora do dia",
          "faça a tarefa",
          "duração = hora do dia − começo",
          "# o certo",
          "performance.now() só anda para a frente",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { relógio: 40, começo: 40 });
          foto(0, "O relógio marca 40 segundos. A tarefa vai levar 2.", {
            muda: ["começo"],
            olha: ["relógio"],
          });
          v.relógio = 37;
          foto(1, "No meio, o sistema acerta o relógio 5 segundos para trás.", {
            muda: ["relógio"],
          });
          v.duração = v.relógio - v.começo;
          foto(2, "37 − 40. A conta está certa, e o relógio é que não serve.", {
            errado: ["duração"],
            olha: ["relógio", "começo"],
            falha: "a tarefa durou −3 segundos",
          });
          v.duração = 2;
          foto(4, "O relógio de duração não é acertado: responde 2.", {
            muda: ["duração"],
          });
        },
      },
    };
  })(),
);
