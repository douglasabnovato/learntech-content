// As cenas desta demonstração: achar no anel de vizinho em vizinho, com atalhos, tirar um computador e a conta do resto.
globalThis.Oficina = Memoria(
  (() => {
    const [CASAS, NOS] = [64, [3, 8, 15, 22, 30, 37, 41, 52, 59]];
    const lista = (v) => ({ toString: () => v.join(", ") });
    const dono = (casa, nos = NOS) => nos.find((n) => n >= casa % CASAS) ?? nos[0];
    const casas = Array.from({ length: CASAS }, (_, i) => i);

    return {
      vizinho: {
        titulo: "De vizinho em vizinho",
        codigo: ["a casa 45 é sua?", "não: passe ao seguinte"],
        rodar(m, foto) {
          const v = m.variaveis;
          const caminho = [8];
          Object.assign(v, { procura: 45, passos: 0, caminho: lista(caminho) });
          foto(0, "O 8 procura a casa 45. Ele só conhece o 15.", {
            olha: ["procura", "caminho"],
          });
          while (caminho.at(-1) !== dono(45)) {
            const agora = NOS[NOS.indexOf(caminho.at(-1)) + 1];
            caminho.push(agora);
            v.passos++;
            v.caminho = lista(caminho);
            const achou = agora === dono(45);
            foto(achou ? 0 : 1, achou ? "O 52 é o primeiro da 45 em diante. Achou, em 6 passos." : `O ${agora} vem antes da 45. Segue.`, {
              muda: ["passos", "caminho"],
              olha: ["procura"],
            });
          }
        },
      },
      atalhos: {
        titulo: "Com a lista de atalhos",
        codigo: ["olhe as casas a 1, 2, 4, 8, 16 e 32", "pule para o mais longe que não passe", "o seguinte guarda? entregue"],
        rodar(m, foto) {
          const v = m.variaveis;
          const a = m.criar("Atalhos do 8", {});
          for (const d of [1, 2, 4, 8, 16, 32]) a.campos[`a ${d}`] = dono(8 + d);
          Object.assign(v, { procura: 45, passos: 0, caminho: lista([8]) });
          foto(0, "O 8 sabe quem cuida das casas 9, 10, 12, 16, 24 e 40.", {
            olha: ["1", "procura"],
          });
          v.passos = 1;
          v.caminho = lista([8, 41]);
          foto(1, "O 41 é o mais longe que não passa da 45.", {
            muda: ["passos", "caminho"],
            olha: ["1.a 32"],
          });
          v.passos = 2;
          v.caminho = lista([8, 41, 52]);
          foto(2, "Entre o 41 e o seguinte está a 45. Achou, em 2 passos.", {
            muda: ["passos", "caminho"],
            olha: ["procura"],
          });
        },
      },
      sai: {
        titulo: "O 52 vai embora",
        codigo: ["o 52 sai do anel", "o seguinte fica com as casas dele", "os outros não mexem em nada"],
        rodar(m, foto) {
          const v = m.variaveis;
          const conta = (n, nos) => casas.filter((c) => dono(c, nos) === n).length;
          const g = m.criar("Casas de cada um", {
            "o 41": conta(41, NOS),
            "o 52": conta(52, NOS),
            "o 59": conta(59, NOS),
          });
          foto(0, "O 52 cuida das casas 42 a 52.", { olha: ["1.o 52"] });
          const sem = NOS.filter((n) => n !== 52);
          Object.assign(g.campos, { "o 52": "saiu", "o 59": conta(59, sem) });
          foto(1, "O 59 passa a cuidar das duas partes.", {
            muda: ["1.o 52", "1.o 59"],
          });
          v["mudaram de dono"] = `${casas.filter((c) => dono(c) !== dono(c, sem)).length} de ${CASAS}`;
          foto(2, "Só as casas do 52 mudaram.", {
            muda: ["mudaram de dono"],
            olha: ["1.o 41"],
          });
        },
      },
      resto: {
        titulo: "Erro: dividir pelo número de computadores",
        codigo: ["dono = casa % 9", "um computador sai", "dono = casa % 8", "# o certo", "use o anel"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { casa: 45, dono: 45 % 9 });
          foto(0, "45 dividido por 9 deixa resto 0. A ficha está no computador 0.", { muda: ["dono"], olha: ["casa"] });
          v.computadores = 8;
          foto(1, "Agora são 8, e a conta muda para todo mundo.", {
            muda: ["computadores"],
          });
          v.dono = 45 % 8;
          v["mudaram de dono"] = `${casas.filter((c) => c % 9 !== c % 8).length} de ${CASAS}`;
          foto(2, "45 dividido por 8 deixa resto 5. E não foi só a casa 45.", {
            errado: ["dono", "mudaram de dono"],
            olha: ["casa"],
            falha: "quase todas as fichas viajam pela rede",
          });
          foto(4, "No anel, a saída de um só mexe com o seguinte.", {
            olha: ["mudaram de dono"],
          });
        },
      },
    };
  })(),
);
