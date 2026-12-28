// As cenas desta demonstração: o resto feito com XOR, a paridade, o comutador e as marcas do PPP.
globalThis.Oficina = Memoria(
  (() => {
    const cru = (texto) => ({ toString: () => texto });
    // Põe o divisor embaixo do bit i e faz XOR.
    const xor = (bits, divisor, i) => [...bits].map((b, k) => (k >= i && k < i + divisor.length ? Number(b) ^ Number(divisor[k - i]) : b)).join("");

    // Uma foto por XOR. No fim sobram os últimos bits.
    function dividir(m, foto, bits, divisor) {
      let vez = 0;
      for (let i = 0; i + divisor.length <= bits.length; i++) {
        if (bits[i] === "0") continue;
        bits = xor(bits, divisor, i);
        m.variaveis.sobrou = cru(bits);
        foto(1, `${++vez}º XOR: o divisor entra embaixo do ${i + 1}º bit.`, { muda: ["sobrou"], olha: ["divisor"] });
      }
      return bits.slice(1 - divisor.length);
    }

    return {
      enviar: {
        titulo: "Calcular o resto",
        codigo: ["ponha 3 zeros no fim", "onde houver 1, faça XOR", "o resto são os 3 últimos", "envie os dados e o resto"],
        rodar(m, foto) {
          const v = m.variaveis;
          const [dados, divisor] = ["101101", "1011"];
          v.divisor = cru(divisor);
          v.sobrou = cru(`${dados}000`);
          foto(0, "Os dados são 101101. O divisor tem 4 bits: entram 3 zeros.", { muda: ["sobrou"], olha: ["divisor"] });
          v.resto = cru(dividir(m, foto, `${dados}000`, divisor));
          foto(2, "Já não cabe o divisor. O que ficou é o resto.", { muda: ["resto"], olha: ["sobrou"] });
          v.envia = cru(`${dados}${v.resto}`);
          foto(3, "O resto viaja no lugar dos zeros.", { muda: ["envia"], olha: ["resto"] });
        },
      },
      receber: {
        titulo: "Erro: um bit virou no caminho",
        codigo: ["chegou", "onde houver 1, faça XOR", "o resto é zero?"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.divisor = cru("1011");
          v.sobrou = cru("101111011");
          foto(0, "Saiu 101101011, e o 5º bit chegou trocado.", { errado: ["sobrou"], olha: ["divisor"] });
          v.resto = cru(dividir(m, foto, "101111011", "1011"));
          foto(2, "Se tivesse chegado inteiro, o resto seria 000.", { errado: ["resto"], falha: "o resto não é zero: o quadro é jogado fora" });
        },
      },
      paridade: {
        titulo: "Erro: dois bits trocados",
        codigo: ["conte os 1", "é par? aceite", "# o certo", "use o resto"],
        rodar(m, foto) {
          const v = m.variaveis;
          const uns = (b) => b.replaceAll("0", "").length;
          v.saiu = cru("1011010");
          v["1 na saída"] = uns("1011010");
          foto(0, "Quatro 1: é par, e o bit de paridade é 0.", { muda: ["1 na saída"], olha: ["saiu"] });
          v.chegou = cru("1101010");
          v["1 na chegada"] = uns("1101010");
          foto(1, "Um 0 virou 1, e um 1 virou 0. Continuam quatro.", {
            errado: ["chegou"],
            olha: ["1 na chegada"],
            falha: "o erro passou sem ninguém notar",
          });
          foto(3, "Aqui o trecho estragado tem 2 bits. Um resto de 3 bits percebe.", { olha: ["chegou"] });
        },
      },
      comutador: {
        titulo: "O comutador aprende",
        codigo: ["anote quem enviou, e a porta", "conhece o destino? só para ele", "não conhece? para as outras"],
        rodar(m, foto) {
          const v = m.variaveis;
          const t = m.criar("Tabela", {});
          t.campos = { A: cru("porta 1") };
          v.chegou = cru("A → B, pela 1");
          v["manda para"] = cru("2, 3 e 4");
          foto(2, "Aprende onde está A. De B, ainda não sabe nada.", { muda: ["1.A", "manda para"], olha: ["chegou"] });
          t.campos = { A: cru("porta 1"), B: cru("porta 2") };
          v.chegou = cru("B → A, pela 2");
          v["manda para"] = cru("1");
          foto(1, "Aprende B. E A já está na tabela.", { muda: ["1.B", "manda para"], olha: ["1.A", "chegou"] });
          v.chegou = cru("A → B, pela 1");
          v["manda para"] = cru("2");
          foto(1, "Agora as portas 3 e 4 já não escutam a conversa.", { muda: ["manda para"], olha: ["1.B", "chegou"] });
        },
      },
      marcas: {
        titulo: "A marca dentro dos dados",
        codigo: ["7e marca começo e fim", "7e nos dados vira 7d 5e", "7d nos dados vira 7d 5d"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.dados = cru("48 7e 49 7d");
          v.quadro = cru("7e 48");
          foto(0, "O quadro abre com a marca. O 48 passa como está.", { muda: ["quadro"], olha: ["dados"] });
          v.quadro = cru("7e 48 7d 5e");
          foto(1, "Este 7e é dado, e não fim. Vira dois bytes.", { muda: ["quadro"], olha: ["dados"] });
          v.quadro = cru("7e 48 7d 5e 49 7d 5d");
          foto(2, "O 49 passa. O 7d também precisa de disfarce.", { muda: ["quadro"], olha: ["dados"] });
          v.quadro = cru("7e 48 7d 5e 49 7d 5d 7e");
          foto(0, "Fecha com a marca. Dentro do quadro não sobrou nenhum 7e.", { muda: ["quadro"] });
        },
      },
    };
  })(),
);
