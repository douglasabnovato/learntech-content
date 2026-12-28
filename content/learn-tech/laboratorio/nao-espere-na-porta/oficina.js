// As cenas desta demonstração: encher o cano e repetir o que se perdeu.
globalThis.Oficina = Memoria(
  (() => {
    const cru = (texto) => ({ toString: () => texto });
    const pct = (n) => cru(`${n.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`);
    // Cada pacote de 12.000 bits, a 100 megabits por segundo, com ida e volta de 30 ms.
    const uso = (janela) => Math.min(100, (100 * janela * 0.12) / 30.12);
    const lista = (v) => cru(v.length ? v.join(" ") : "nenhum");

    return {
      um: {
        titulo: "Erro: um pacote por vez",
        codigo: ["mande um pacote", "espere a resposta", "# o certo", "mande vários sem esperar"],
        rodar(m, foto) {
          const v = m.variaveis;
          v["sem resposta"] = 1;
          foto(0, "O pacote sai em 0,12 ms.", { muda: ["sem resposta"] });
          v["uso da linha"] = pct(uso(1));
          foto(1, "A resposta leva 30 ms. A linha fica parada até ela chegar.", {
            errado: ["uso da linha"],
            olha: ["sem resposta"],
            falha: "a linha passou 99,6% do tempo vazia",
          });
          v["sem resposta"] = 251;
          v["uso da linha"] = pct(uso(251));
          foto(3, "Com 251 pacotes viajando, o primeiro é confirmado antes de o último sair.", {
            muda: ["sem resposta", "uso da linha"],
          });
        },
      },
      cano: {
        titulo: "Encher o cano",
        codigo: ["janela = 1", "janela = 10", "janela = 100", "janela = 251"],
        rodar(m, foto) {
          const v = m.variaveis;
          const textos = [
            "Linha de 100 megabits, ida e volta de 30 ms. Quase tudo é espera.",
            "Dez vezes mais pacotes, dez vezes mais uso.",
            "Ainda falta mais da metade.",
            "Cheio. Aumentar mais não ajuda: a linha já não para.",
          ];
          [1, 10, 100, 251].forEach((janela, i) => {
            v.janela = janela;
            v["uso da linha"] = pct(uso(janela));
            foto(i, textos[i], { muda: ["janela", "uso da linha"] });
          });
        },
      },
      tudo: {
        titulo: "Volta tudo",
        codigo: ["mande até 4 sem resposta", "chegou fora de ordem? jogue fora", "repita desde o perdido"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.enviados = 4;
          v.guardados = lista([0, 1]);
          v["jogados fora"] = lista([]);
          foto(0, "Saem 0, 1, 2 e 3. O 2 se perde no caminho.", { muda: ["enviados", "guardados"] });
          v["jogados fora"] = lista([3]);
          foto(1, "O 3 chegou bem. Mas falta o 2, e quem recebe não guarda.", { muda: ["jogados fora"], olha: ["guardados"] });
          v.enviados = 8;
          v.guardados = lista([0, 1, 2, 3, 4, 5]);
          foto(2, "Volta ao 2: saem 2, 3, 4 e 5. O 3 viaja de novo.", { muda: ["enviados", "guardados"] });
          v.enviados = 10;
          v.guardados = lista([0, 1, 2, 3, 4, 5, 6, 7]);
          foto(0, "Saem 6 e 7. Foram 10 envios para 8 pacotes.", { muda: ["enviados", "guardados"] });
        },
      },
      faltante: {
        titulo: "Só o que falta",
        codigo: ["mande até 4 sem resposta", "chegou fora de ordem? guarde", "repita só o perdido"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.enviados = 4;
          v.guardados = lista([0, 1]);
          foto(0, "O mesmo começo: saem 0, 1, 2 e 3, e o 2 se perde.", { muda: ["enviados", "guardados"] });
          v.guardados = lista([0, 1, 3]);
          foto(1, "Agora o 3 fica guardado, e o aviso diz que falta o 2.", { muda: ["guardados"] });
          v.enviados = 7;
          v.guardados = lista([0, 1, 2, 3, 4, 5]);
          foto(2, "Saem 2, 4 e 5. O 3 não precisa voltar.", { muda: ["enviados", "guardados"] });
          v.enviados = 9;
          v.guardados = lista([0, 1, 2, 3, 4, 5, 6, 7]);
          foto(0, "Saem 6 e 7. Foram 9 envios. O preço é a memória de quem recebe.", { muda: ["enviados", "guardados"] });
        },
      },
    };
  })(),
);
