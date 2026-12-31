// As cenas desta demonstração: a lista que perde metade, a devolução com versão e a página com validade.
globalThis.Oficina = Memoria(
  (() => {
    // O servidor guarda o texto e a versão. Quem abre leva uma cópia dos dois.
    function pasta(m) {
      const servidor = m.criar("No servidor", { lista: "vazia", versão: 1 });
      const pessoas = {};
      return {
        abre(quem) {
          pessoas[quem] ??= m.criar(`Cópia de ${quem}`, {});
          Object.assign(pessoas[quem].campos, {
            lista: servidor.campos.lista,
            "trouxe a": servidor.campos.versão,
          });
        },
        escreve: (quem, texto) => (pessoas[quem].campos.lista = texto),
        fecha(quem, confere) {
          const { campos } = pessoas[quem];
          if (confere && campos["trouxe a"] !== servidor.campos.versão) return false;
          servidor.campos.lista = campos.lista;
          campos["trouxe a"] = ++servidor.campos.versão;
          return true;
        },
      };
    }

    return {
      perde: {
        titulo: "Erro: o último a fechar vence",
        codigo: ["abra: traga uma cópia", "escreva na sua", "feche: devolva", "# o certo", "devolva dizendo que versão trouxe"],
        rodar(m, foto) {
          const p = pasta(m);
          p.abre("Ana");
          p.abre("Beto");
          foto(0, "Ana e Beto trazem a mesma lista, na versão 1.", {
            muda: ["2.lista", "3.lista"],
            olha: ["1.versão"],
          });
          p.escreve("Ana", "Iracema");
          p.escreve("Beto", "Vidas Secas");
          foto(1, "Cada um escreve na própria cópia. Um não vê o outro.", {
            muda: ["2.lista", "3.lista"],
          });
          p.fecha("Ana");
          foto(2, "Ana fecha. A lista dela chega ao servidor.", {
            muda: ["1.lista", "1.versão"],
            olha: ["2.lista"],
          });
          p.fecha("Beto");
          foto(2, "Beto fecha, e a dele cobre a de Ana.", {
            errado: ["1.lista"],
            muda: ["1.versão"],
            olha: ["3.lista"],
            falha: "Iracema sumiu, sem nenhum aviso",
          });
          foto(4, "Beto trouxe a versão 1, e o servidor já estava na 2. Dava para perceber.", { olha: ["1.versão"] });
        },
      },
      confere: {
        titulo: "Devolver dizendo a versão",
        codigo: ["feche: que versão você trouxe?", "é a atual? aceite", "já é outra? recuse e mostre", "junte e devolva de novo"],
        rodar(m, foto) {
          const p = pasta(m);
          p.abre("Ana");
          p.abre("Beto");
          p.escreve("Ana", "Iracema");
          p.escreve("Beto", "Vidas Secas");
          foto(0, "Os dois trouxeram a versão 1 e escreveram.", {
            olha: ["2.trouxe a", "3.trouxe a", "1.versão"],
          });
          p.fecha("Ana", true);
          foto(1, "Ana devolve a 1. É a atual: aceita, e vira a 2.", {
            muda: ["1.lista", "1.versão"],
          });
          const aceitou = p.fecha("Beto", true);
          m.variaveis.resposta = aceitou ? "aceita" : "recusada";
          foto(2, "Beto devolve a 1, e a atual é a 2. O servidor recusa.", {
            muda: ["resposta"],
            olha: ["3.trouxe a", "1.versão"],
          });
          p.abre("Beto");
          p.escreve("Beto", "Iracema, Vidas Secas");
          p.fecha("Beto", true);
          m.variaveis.resposta = "aceita";
          foto(3, "Beto traz a 2, junta as duas linhas e devolve. Nada se perdeu.", {
            muda: ["1.lista", "1.versão", "3.lista", "resposta"],
          });
        },
      },
      validade: {
        titulo: "Vale por 60 segundos",
        codigo: [
          "sem cópia, ou vencida? pergunte à origem",
          "dentro da validade? responda com a cópia",
          "venceu e não mudou? continue com ela",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          const falas = {
            0: "Não há cópia. A página vem da origem.",
            30: "Dentro da validade: a cópia responde sozinha.",
            59: "A página mudou aos 50. A cópia ainda não sabe, e isso foi combinado.",
            61: "Venceu. A origem manda a versão 2.",
            100: "Nova validade, e a cópia responde de novo.",
            130: "Venceu, mas não mudou. A cópia continua, sem baixar nada.",
          };
          let copia = null;
          for (const [segundo, fala] of Object.entries(falas)) {
            const agora = Number(segundo);
            const origem = agora < 50 ? 1 : 2;
            let de = "cópia";
            if (!copia || agora - copia.quando >= 60) {
              de = copia?.versao === origem ? "conferida" : "origem";
              copia = { versao: origem, quando: agora };
            }
            Object.assign(v, {
              segundo: agora,
              "na origem": origem,
              "veio de": de,
              "versão vista": copia.versao,
            });
            foto({ origem: 0, cópia: 1, conferida: 2 }[de], fala, {
              muda: ["segundo", "veio de", "versão vista"],
              olha: ["na origem"],
            });
          }
        },
      },
    };
  })(),
);
