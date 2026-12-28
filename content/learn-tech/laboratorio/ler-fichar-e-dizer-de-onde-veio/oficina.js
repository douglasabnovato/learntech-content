// As cenas desta demonstração: de quem é cada frase de uma ficha, e o que se perde sem a marca.
globalThis.Oficina = Memoria(
  (() => {
    // Um valor que aparece sem aspas.
    const cru = (texto) => ({ toString: () => texto });
    const FRASE = cru("a espera cresce antes de lotar");

    return {
      ficha: {
        titulo: "As três vozes de uma ficha",
        codigo: [
          "copie entre aspas, com a página",
          "resuma sem aspas, com a página",
          "marque a sua dúvida com >>",
          "feche com uma frase sua",
        ],
        rodar(m, foto) {
          const ficha = m.criar("ficha", {});
          const v = m.variaveis;
          const linha = (chave, valor, voz, i, texto) => {
            ficha.campos[chave] = cru(valor);
            v.voz = cru(voz);
            foto(i, texto, { muda: [`1.${chave}`, "voz"] });
          };
          linha(
            "p. 12",
            '"a espera cresce"',
            "do autor, igual",
            0,
            "As aspas dizem: estas palavras são dele.",
          );
          linha(
            "p. 14",
            "mediu 3 postos",
            "do autor, por você",
            1,
            "Sem aspas, as palavras são suas. A ideia é dele, e a página fica.",
          );
          linha(
            ">>",
            "vale à noite?",
            "sua",
            2,
            "O sinal separa o que você pensou do que você leu.",
          );
          linha(
            "em uma frase",
            "piora antes de encher",
            "sua",
            3,
            "Se esta frase não sai, falta entender.",
          );
        },
      },
      semAspas: {
        titulo: "Erro: anotar sem aspas",
        codigo: [
          "copie a frase, sem aspas",
          "um mês depois, escreva",
          "# o certo",
          "copie com aspas e página",
          "um mês depois, escreva",
        ],
        rodar(m, foto) {
          const ficha = m.criar("ficha", {
            frase: FRASE,
            "de quem": cru("não diz"),
          });
          foto(0, "Hoje você sabe de quem é. Parece que basta.", {
            muda: ["1.frase"],
            olha: ["1.de quem"],
          });
          const trabalho = m.criar("trabalho", {
            frase: FRASE,
            "de quem": cru("parece sua"),
          });
          foto(1, "A ficha não diz. Você acha que escreveu, e entrega.", {
            errado: ["2.de quem"],
            olha: ["1.de quem"],
            falha: "é plágio, mesmo sem má-fé",
          });
          ficha.campos["de quem"] = cru("autor, p. 12");
          trabalho.campos = {};
          foto(3, "Três segundos a mais na hora de anotar.", {
            muda: ["1.de quem"],
          });
          trabalho.campos = { frase: FRASE, "de quem": cru("autor, p. 12") };
          foto(4, "A citação sai pronta, com o nome e a página.", {
            muda: ["2.frase", "2.de quem"],
            olha: ["1.de quem"],
          });
        },
      },
      leituras: {
        titulo: "Três leituras, e não uma",
        codigo: [
          "5 minutos em cada um",
          "1 hora nos que servem",
          "lápis no que importa",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          const marcar = (textos, minutos) =>
            Object.assign(v, { textos, minutos: (v.minutos ?? 0) + minutos });
          marcar(12, 60);
          foto(0, "Título, resumo, figuras e conclusão de 12 textos.", {
            muda: ["textos", "minutos"],
          });
          marcar(3, 180);
          foto(
            1,
            "Só 3 servem. Nove pararam na primeira leitura, e isso é ler bem.",
            { muda: ["textos", "minutos"] },
          );
          marcar(1, 120);
          foto(
            2,
            "Um deles merece refazer as contas. Foram 6 horas. Ler os 12 inteiros levaria 12.",
            { muda: ["textos", "minutos"] },
          );
        },
      },
      referencias: {
        titulo: "Erro: confiar na lista da IA",
        codigo: [
          "peça cinco referências",
          "cole no trabalho",
          "# o certo",
          "abra uma por uma",
          "use só as que existem",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { citadas: 5, existem: cru("não sei") });
          foto(0, "Vieram com autor, ano e página. Parecem certas.", {
            muda: ["citadas"],
            olha: ["existem"],
          });
          foto(1, "Ninguém abriu nenhuma.", {
            errado: ["existem"],
            olha: ["citadas"],
            falha: "o programa também inventa referências",
          });
          v.existem = 3;
          foto(
            3,
            "Duas não existem em lugar nenhum. Neste exemplo, foram duas.",
            { muda: ["existem"], olha: ["citadas"] },
          );
          v.citadas = 3;
          foto(4, "Entram as três que você leu.", {
            muda: ["citadas"],
            olha: ["existem"],
          });
        },
      },
      licenca: {
        titulo: "Erro: estava na internet",
        codigo: [
          "ache um código sem licença",
          "copie para o seu projeto",
          "# o certo",
          "peça ao autor",
          "copie, com o nome dele",
        ],
        rodar(m, foto) {
          const codigo = m.criar("código", {
            autor: cru("outra pessoa"),
            licença: cru("nenhuma"),
          });
          const v = m.variaveis;
          v.posso = cru("ver");
          foto(0, "Está à vista de todos. Isso deixa ler.", {
            muda: ["posso"],
            olha: ["1.licença"],
          });
          foto(1, "Sem licença escrita, a permissão de copiar não foi dada.", {
            errado: ["1.licença"],
            olha: ["posso"],
            falha: "publicado não quer dizer livre",
          });
          codigo.campos.licença = cru("por escrito");
          foto(3, "O autor respondeu e disse o que pode.", {
            muda: ["1.licença"],
          });
          v.posso = cru("ver e copiar");
          foto(4, "Agora pode. A origem fica no comentário.", {
            muda: ["posso"],
            olha: ["1.autor", "1.licença"],
          });
        },
      },
    };
  })(),
);
