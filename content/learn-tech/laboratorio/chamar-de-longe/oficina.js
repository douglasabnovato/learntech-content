// As cenas desta demonstração: a ida que se perde, a volta que se perde, o servidor que lembra e os bytes ao contrário.
globalThis.Oficina = Memoria(
  (() => {
    const cru = (texto) => ({ toString: () => texto });
    // O número em quatro casas de 0 a 255, da maior para a menor.
    const empacotar = (n) => [24, 16, 8, 0].map((casa) => (n >>> casa) & 255);
    const abrir = (bytes) => bytes.reduce((n, b) => n * 256 + b, 0);

    return {
      ida: {
        titulo: "A ida se perdeu",
        codigo: ["empacote e mande", "o servidor reserva", "a resposta volta", "passou do prazo? repita"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { "quem chamou sabe": "nada", reservas: 0 });
          foto(0, "O pedido sai e se perde no caminho.", {
            olha: ["reservas"],
          });
          foto(3, "O prazo passou. Quem chamou não sabe se foi feito.", {
            olha: ["quem chamou sabe"],
          });
          v.reservas++;
          foto(1, "A segunda tentativa chega. É a primeira que o servidor vê.", { muda: ["reservas"] });
          v["quem chamou sabe"] = "reservado";
          foto(2, "Uma reserva só. Neste caso, repetir resolveu.", {
            muda: ["quem chamou sabe"],
            olha: ["reservas"],
          });
        },
      },
      volta: {
        titulo: "Erro: a volta se perdeu",
        codigo: ["o servidor reserva", "a resposta volta", "passou do prazo? repita", "# o certo", "mande o mesmo número de pedido"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { "quem chamou sabe": "nada", reservas: 1 });
          foto(0, "O pedido chegou, e a reserva está feita.", {
            muda: ["reservas"],
          });
          foto(1, "A resposta se perde. Para quem chamou, é o mesmo silêncio de antes.", { olha: ["quem chamou sabe"] });
          foto(2, "O prazo passa, e ele repete, sem saber.", {
            olha: ["quem chamou sabe", "reservas"],
          });
          v.reservas++;
          v["quem chamou sabe"] = "reservado";
          foto(0, "O servidor acha que é outro pedido.", {
            errado: ["reservas"],
            muda: ["quem chamou sabe"],
            falha: "duas reservas para um pedido só",
          });
          foto(4, "Repetir está certo. O que falta é o servidor reconhecer.", {
            olha: ["reservas"],
          });
        },
      },
      lembra: {
        titulo: "O servidor que lembra",
        codigo: ["número novo? faça e guarde a resposta", "número conhecido? devolva a guardada", "guarde no disco, e não só na memória"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { "quem chamou sabe": "nada", reservas: 1 });
          const memoria = m.criar("Pedidos atendidos", {
            "pedido 1": "reservado",
          });
          foto(0, "O pedido 1 é feito, e a resposta fica guardada. A volta se perde.", { muda: ["reservas", "1.pedido 1"] });
          v["quem chamou sabe"] = "reservado";
          foto(1, "Chega o pedido 1 de novo. O servidor só devolve a resposta.", {
            muda: ["quem chamou sabe"],
            olha: ["reservas", "1.pedido 1"],
          });
          memoria.campos = {};
          foto(2, "Se ele cair, a memória some, e o próximo repetido vira outra reserva.", { olha: ["1"] });
          memoria.campos = { "pedido 1": "reservado" };
          foto(2, "Guardada no disco, junto com a reserva, a resposta volta com ele.", { muda: ["1.pedido 1"], olha: ["reservas"] });
        },
      },
      bytes: {
        titulo: "Erro: abrir os bytes ao contrário",
        codigo: ["escreva o 258 em 4 bytes", "mande", "leia o menor primeiro", "# o certo", "combinem a ordem: maior na frente"],
        rodar(m, foto) {
          const v = m.variaveis;
          const bytes = empacotar(258);
          v.livro = 258;
          v.bytes = cru(bytes.join(" "));
          foto(0, "258 é 1 × 256 + 2.", { muda: ["bytes"], olha: ["livro"] });
          foto(1, "Os quatro bytes viajam nesta ordem.", { olha: ["bytes"] });
          v.leu = abrir([...bytes].reverse());
          foto(2, "Do outro lado, a máquina começa pelo outro fim: 2 × 16.777.216 + 1 × 65.536.", {
            errado: ["leu"],
            olha: ["bytes"],
            falha: "o livro 258 virou o 33619968",
          });
          v.leu = abrir(bytes);
          foto(4, "Com a ordem combinada, o número chega inteiro.", {
            muda: ["leu"],
            olha: ["bytes"],
          });
        },
      },
    };
  })(),
);
