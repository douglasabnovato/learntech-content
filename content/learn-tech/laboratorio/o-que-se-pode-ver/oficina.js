// As cenas desta demonstração: a fila única de uma história, a que não tem fila e a pessoa que troca de cópia.
globalThis.Oficina = Memoria(
  (() => ({
    fila: {
      titulo: "Uma fila que explica tudo",
      codigo: ["Beto: g x 2", "Caio e Davi: l x 2", "Ana: g x 1", "Caio e Davi: l x 1"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.x = 0;
        foto(0, "É a história 3. Tudo começa em 0. Procuramos uma ordem única.", { olha: ["x"] });
        v.x = 2;
        foto(0, "Ponha a gravação de Beto primeiro.", { muda: ["x"] });
        m.tela.push("Caio e Davi viram 2");
        foto(1, "Os dois leem 2, como na história.", { olha: ["x"] });
        v.x = 1;
        foto(2, "Agora a de Ana, mesmo que no relógio ela tenha vindo antes.", {
          muda: ["x"],
        });
        m.tela.push("Caio e Davi viram 1");
        foto(3, "Os dois leem 1. A fila existe: a história é sequencial.", {
          olha: ["x"],
        });
      },
    },
    semFila: {
      titulo: "Erro: nenhuma fila serve",
      codigo: [
        "Caio: l x 2, l x 1",
        "Davi: l x 1, l x 2",
        "o 2 antes do 1?",
        "o 1 antes do 2?",
        "# o que ainda vale",
        "causal: as gravações não se conheciam",
      ],
      rodar(m, foto) {
        const v = m.variaveis;
        v["Caio pede"] = "2 e depois 1";
        foto(0, "É a história 2. Caio viu o 2 primeiro.", {
          muda: ["Caio pede"],
        });
        v["Davi pede"] = "1 e depois 2";
        foto(1, "Davi viu ao contrário.", { muda: ["Davi pede"] });
        foto(2, "Com o 2 antes do 1, a leitura de Davi fica sem explicação.", {
          olha: ["Davi pede"],
        });
        foto(3, "Com o 1 antes do 2, quem fica é Caio. Não há outra ordem.", {
          errado: ["Caio pede"],
          olha: ["Davi pede"],
          falha: "a história não é sequencial",
        });
        foto(5, "Ana e Beto não sabiam um do outro. Para o contrato causal, está tudo bem.", { olha: ["Caio pede", "Davi pede"] });
      },
    },
    sessao: {
      titulo: "Erro: trocar de cópia no caminho",
      codigo: ["gravou 5", "leu 5", "leu 3", "leu 6"],
      rodar(m, foto) {
        const v = m.variaveis;
        m.criar("Cópia de casa", { versão: 5 });
        m.criar("Cópia do ônibus", { versão: 3 });
        v["maior vista"] = 5;
        foto(0, "A pessoa grava em casa. A cópia fica na versão 5.", {
          muda: ["1.versão", "maior vista"],
        });
        v.leu = 5;
        foto(1, "Lê da mesma cópia, e vê o que gravou.", {
          muda: ["leu"],
          olha: ["1.versão"],
        });
        v.leu = 3;
        foto(2, "No ônibus, outra cópia responde. Ela está atrasada.", {
          errado: ["leu"],
          olha: ["2.versão", "maior vista"],
          falha: "voltou no tempo, e a gravação sumiu",
        });
        m.objetos[1].campos.versão = 6;
        v.leu = 6;
        v["maior vista"] = 6;
        foto(3, "A cópia se atualiza, e a gravação reaparece.", {
          muda: ["2.versão", "leu", "maior vista"],
        });
      },
    },
    numero: {
      titulo: "Levar o número no bolso",
      codigo: ["mande a maior versão que você viu", "a cópia é mais velha? espere", "alcançou? responda"],
      rodar(m, foto) {
        const v = m.variaveis;
        const onibus = m.criar("Cópia do ônibus", { versão: 3 });
        v["maior vista"] = 5;
        foto(0, "O pedido leva junto: já vi a 5.", { olha: ["maior vista"] });
        v.leu = "espera";
        foto(1, "A cópia está na 3. Em vez de mostrar o velho, ela espera.", {
          muda: ["leu"],
          olha: ["1.versão", "maior vista"],
        });
        onibus.campos.versão = 5;
        v.leu = 5;
        foto(2, "Chegou à 5, e responde. A pessoa vê o que gravou.", {
          muda: ["1.versão", "leu"],
          olha: ["maior vista"],
        });
      },
    },
  }))(),
);
