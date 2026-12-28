// As cenas desta demonstração: o valentão, a eleição em roda e o cabo cortado, com e sem maioria.
globalThis.Oficina = Memoria(
  (() => {
    const lista = (v) => ({ toString: () => v.join(", ") });

    return {
      valentao: {
        titulo: "O maior que estiver vivo",
        codigo: ["pergunte a todos os maiores", "alguém respondeu? saia", "ninguém respondeu? avise que é você"],
        rodar(m, foto) {
          const v = m.variaveis;
          const [TODOS, CAIU] = [5, 5];
          Object.assign(v, {
            chefe: "ninguém",
            perguntas: 0,
            respostas: 0,
            avisos: 0,
          });
          for (let quem = 1; quem < CAIU; quem++) {
            const maiores = TODOS - quem;
            v.perguntas += maiores;
            v.respostas += maiores - 1;
            const ultimo = maiores === 1;
            foto(
              ultimo ? 0 : 1,
              ultimo
                ? "O 4 pergunta ao 5. Silêncio: o 5 caiu."
                : `O ${quem} pergunta a ${maiores} maiores. Respondem ${maiores - 1}, e ele sai.`,
              ultimo ? { muda: ["perguntas"], olha: ["respostas"] } : { muda: ["perguntas", "respostas"] },
            );
          }
          v.chefe = 4;
          v.avisos = 3;
          foto(2, "O 4 venceu e avisa 1, 2 e 3. Foram 10 + 6 + 3 = 19 mensagens.", {
            muda: ["chefe", "avisos"],
            olha: ["perguntas", "respostas"],
          });
        },
      },
      roda: {
        titulo: "A lista que dá a volta",
        codigo: ["ponha o seu número e passe", "voltou a quem começou? o maior manda", "outra volta avisa todos"],
        rodar(m, foto) {
          const v = m.variaveis;
          const nomes = [];
          Object.assign(v, { mensagens: 0 });
          for (const n of [2, 3, 4, 1]) {
            nomes.push(n);
            v.lista = lista(nomes);
            v.mensagens++;
            foto(
              0,
              n === 2
                ? "O 2 percebe a falta e começa a lista."
                : n === 1
                  ? "O 5 não responde e é pulado. O 1 põe o seu número."
                  : `O ${n} põe o seu número e passa adiante.`,
              { muda: ["lista", "mensagens"] },
            );
          }
          v.chefe = Math.max(...nomes);
          foto(1, "A lista voltou ao 2. O maior número dela é o 4.", {
            muda: ["chefe"],
            olha: ["lista"],
          });
          v.mensagens += nomes.length;
          foto(2, "Outra volta conta a novidade. São sempre 8 mensagens, com 4 vivos.", { muda: ["mensagens"], olha: ["chefe"] });
        },
      },
      dois: {
        titulo: "Erro: eleger sem contar",
        codigo: [
          "o cabo entre as salas se rompe",
          "quem não ouve o chefe faz eleição",
          "os dois lados mandam",
          "# o certo",
          "só manda quem tem a maioria de todos",
        ],
        rodar(m, foto) {
          const a = m.criar("Lado de 1 e 2", { quantos: 2, chefe: 5 });
          m.criar("Lado de 3, 4 e 5", { quantos: 3, chefe: 5 });
          foto(0, "Ninguém caiu. Mas um lado não ouve mais o outro.", {
            olha: ["1.quantos", "2.quantos"],
          });
          a.campos.chefe = 2;
          foto(1, "O 1 e o 2 não ouvem o 5. Entre eles, o maior é o 2.", {
            muda: ["1.chefe"],
          });
          foto(2, "Do outro lado, o 5 nunca parou de mandar.", {
            errado: ["1.chefe", "2.chefe"],
            falha: "dois chefes dando ordens ao mesmo tempo",
          });
          a.campos.chefe = "ninguém: espera";
          foto(4, "São 5 ao todo, e a maioria é 3. O lado de 2 fica parado, de propósito.", {
            muda: ["1.chefe"],
            olha: ["1.quantos", "2.quantos"],
          });
        },
      },
    };
  })(),
);
