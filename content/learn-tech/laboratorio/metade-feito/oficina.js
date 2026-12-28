// As cenas desta demonstração: a viagem desfeita, a cobrança com e sem chave e o efeito dominó.
globalThis.Oficina = Memoria(
  (() => {
    const VOLTAS = ["A volta a 8", "B volta a 5", "A volta a 3", "B volta a 0", "A volta a 0"];

    return {
      saga: {
        titulo: "Desfazer de trás para a frente",
        codigo: ["fez voo", "fez hotel", "falhou carro", "desfez hotel", "desfez voo"],
        rodar(m, foto) {
          const { campos } = m.criar("Viagem", {
            voo: "não",
            hotel: "não",
            carro: "não",
          });
          campos.voo = "reservado";
          foto(0, "A primeira empresa reserva o voo.", { muda: ["1.voo"] });
          campos.hotel = "reservado";
          foto(1, "A segunda reserva o hotel.", { muda: ["1.hotel"] });
          campos.carro = "falhou";
          foto(2, "Não há carro. A viagem está pela metade.", {
            muda: ["1.carro"],
            olha: ["1.voo", "1.hotel"],
          });
          campos.hotel = "cancelado";
          foto(3, "Desfaz a última que deu certo.", { muda: ["1.hotel"] });
          campos.voo = "cancelado";
          foto(4, "E depois a anterior. Cancelado não é apagado: o e-mail do voo já saiu.", { muda: ["1.voo"] });
        },
      },
      sem: {
        titulo: "Erro: repetir a cobrança sem chave",
        codigo: ["cobre 50", "silêncio? cobre de novo", "# o certo", "mande a mesma chave nas duas"],
        rodar(m, foto) {
          const v = m.variaveis;
          const cobrar = () => (v.cobrado += 50);
          Object.assign(v, { cobrado: 0, "quem pediu sabe?": "não" });
          cobrar();
          foto(0, "O cartão foi cobrado, e a resposta se perdeu na volta.", {
            muda: ["cobrado"],
            olha: ["quem pediu sabe?"],
          });
          cobrar();
          v["quem pediu sabe?"] = "sim";
          foto(1, "Repetiu. Para quem cobra, são duas compras.", {
            errado: ["cobrado"],
            muda: ["quem pediu sabe?"],
            falha: "cobrou 100 por uma compra de 50",
          });
          foto(3, "Falta algo que diga: é a mesma compra.", {
            olha: ["cobrado"],
          });
        },
      },
      chave: {
        titulo: "A chave que evita a segunda cobrança",
        codigo: [
          "crie a chave uma vez",
          "chave nova? cobre e guarde a resposta",
          "chave conhecida? devolva a guardada",
          "mesma chave, outro valor? recuse",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          const guardadas = m.criar("Chaves guardadas", {});
          const pedir = (chave, valor) => {
            const antes = guardadas.campos[chave];
            if (antes === undefined) {
              v.cobrado += valor;
              guardadas.campos[chave] = `cobrou ${valor}`;
            } else if (antes !== `cobrou ${valor}`) return "recusado";
            return guardadas.campos[chave];
          };
          Object.assign(v, { chave: "compra-77", cobrado: 0 });
          foto(0, "A chave nasce antes da primeira tentativa.", {
            olha: ["chave"],
          });
          v.resposta = pedir(v.chave, 50);
          foto(1, "Cobra, e guarda a resposta junto da chave.", {
            muda: ["cobrado", "1.compra-77", "resposta"],
            olha: ["chave"],
          });
          v.resposta = pedir(v.chave, 50);
          foto(2, "A repetida recebe a resposta guardada. Nada é cobrado.", {
            muda: ["resposta"],
            olha: ["cobrado", "1.compra-77"],
          });
          v.resposta = pedir(v.chave, 80);
          foto(3, "Mesma chave, com 80? É defeito de quem chamou.", {
            muda: ["resposta"],
            olha: ["cobrado", "1.compra-77"],
          });
        },
      },
      domino: {
        titulo: "Os pontos salvos caem em fila",
        codigo: VOLTAS,
        rodar(m, foto) {
          const { campos } = m.criar("Volta ao instante", { A: 12, B: 12 });
          const falas = [
            "A cai no 12 e volta ao último ponto salvo.",
            "No 9,5, B recebeu algo que A enviou no 9. Para A, isso ainda não saiu.",
            "No 7, A recebeu algo que B enviou no 6. Agora B está no 5.",
            "No 4,5, B recebeu o que A enviou no 4. A está no 3.",
            "No 2, A recebeu o que B enviou no 1. Os dois recomeçam do zero.",
          ];
          VOLTAS.forEach((linha, i) => {
            const [quem, , , ponto] = linha.split(" ");
            campos[quem] = Number(ponto);
            foto(i, falas[i], {
              muda: [`1.${quem}`],
              olha: i ? [`1.${quem === "A" ? "B" : "A"}`] : [],
            });
          });
        },
      },
    };
  })(),
);
