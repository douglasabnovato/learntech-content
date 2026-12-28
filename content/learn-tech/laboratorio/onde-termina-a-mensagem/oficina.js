// As cenas desta demonstração: bytes que chegam grudados ou aos pedaços, e o leitor que os separa.
globalThis.Oficina = Memoria(
  (() => {
    const cru = (texto) => ({ toString: () => texto });
    // Os bytes de um texto em UTF-8. encodeURIComponent já os escreve, em hexadecimal.
    const bytes = (texto) =>
      encodeURIComponent(texto)
        .match(/%..|./g)
        .map((p) => (p.length === 3 ? parseInt(p.slice(1), 16) : p.charCodeAt(0)));
    const vestir = (texto) => [0, 0, 0, bytes(texto).length, ...bytes(texto)];
    const ver = (v) => cru(v.length ? v.join(" ") : "nada");
    // Uma letra cortada no meio aparece como losango.
    const ler = (v) => {
      const inteiros = v.length - (v.at(-1) >= 192 ? 1 : 0);
      const texto = v.slice(0, inteiros).map((b) => `%${b.toString(16).padStart(2, "0")}`);
      return decodeURIComponent(texto.join("")) + (inteiros < v.length ? "\uFFFD" : "");
    };
    const LEITOR = ["junte o que chegou", "há tamanho e texto? entregue", "tire e olhe de novo", "falta? espere"];

    return {
      tamanho: {
        titulo: "O tamanho na frente",
        codigo: ['texto = "olá"', "conte os bytes", "4 bytes com o número", "depois, o texto"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.texto = "olá";
          foto(0, "São três letras.", { muda: ["texto"] });
          v.bytes = bytes("olá").length;
          foto(1, "O á ocupa dois bytes: 195 e 161. São quatro.", { muda: ["bytes"], olha: ["texto"] });
          v.envia = ver(vestir("olá").slice(0, 4));
          foto(2, "O número vai primeiro, sempre com quatro bytes.", { muda: ["envia"], olha: ["bytes"] });
          v.envia = ver(vestir("olá"));
          foto(3, "Oito bytes para a rede.", { muda: ["envia"] });
        },
      },
      pedacos: {
        titulo: "Chegou aos pedaços",
        codigo: LEITOR,
        rodar(m, foto) {
          const v = m.variaveis;
          const tudo = [...vestir("oi"), ...vestir("sim")];
          v.guardado = ver(tudo.slice(0, 5));
          foto(3, "O tamanho diz 2, e só chegou um byte do texto. Espera.", { muda: ["guardado"] });
          v.guardado = ver(tudo.slice(0, 9));
          foto(0, "Junta o pedaço novo ao que sobrou.", { muda: ["guardado"] });
          m.tela.push("oi");
          v.guardado = ver(tudo.slice(6, 9));
          foto(1, "A primeira está inteira. Entrega, e ficam três bytes.", { muda: ["guardado"] });
          foto(3, "Três bytes não formam nem o tamanho. Espera.", { olha: ["guardado"] });
          v.guardado = ver(tudo.slice(6));
          foto(0, "Chegou o resto.", { muda: ["guardado"] });
          m.tela.push("sim");
          v.guardado = ver([]);
          foto(1, "Entrega a segunda. Os pedaços não importaram.", { muda: ["guardado"] });
        },
      },
      grudadas: {
        titulo: "Erro: olhar uma vez só",
        codigo: ["if (há mensagem) entregue", "# o certo", "while (há mensagem) entregue"],
        rodar(m, foto) {
          const v = m.variaveis;
          const tudo = [...vestir("oi"), ...vestir("sim")];
          v.guardado = ver(tudo);
          foto(0, "As duas mensagens chegaram num pedaço só.", { muda: ["guardado"] });
          m.tela.push("oi");
          v.guardado = ver(tudo.slice(6));
          foto(0, "Entregou a primeira e foi embora.", { errado: ["guardado"], falha: "a segunda ficou esquecida, inteira" });
          m.tela.push("sim");
          v.guardado = ver([]);
          foto(2, "Olhando enquanto houver, a segunda também sai.", { muda: ["guardado"] });
        },
      },
      letras: {
        titulo: "Erro: contar letras",
        codigo: ["tamanho = letras", "leia tantos bytes", "# o certo", "tamanho = bytes"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.texto = "José";
          v.tamanho = [..."José"].length;
          foto(0, "Quatro letras, e o programa anuncia 4.", { muda: ["tamanho"], olha: ["texto"] });
          v.leu = ler(bytes("José").slice(0, 4));
          foto(1, "O é ocupa dois bytes. Quem lê para no meio dele.", { errado: ["leu"], olha: ["tamanho"], falha: "a última letra se perdeu" });
          v.tamanho = bytes("José").length;
          v.leu = ler(bytes("José"));
          foto(3, "São cinco bytes. Agora chega inteiro.", { muda: ["tamanho", "leu"] });
        },
      },
    };
  })(),
);
