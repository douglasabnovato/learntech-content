// As cenas desta demonstração: os bytes de um texto, lidos com a tabela certa e com a errada.
globalThis.Oficina = Memoria(
  (() => {
    // Um valor que aparece sem aspas.
    const cru = (texto) => ({ toString: () => texto });
    const hexa = (bytes) =>
      cru(
        bytes
          .map((b) => b.toString(16).toUpperCase().padStart(2, "0"))
          .join(" "),
      );

    // Cada caractere vira de 1 a 4 bytes em UTF-8.
    function utf8(texto) {
      return [...texto].flatMap((letra) => {
        const n = letra.codePointAt(0);
        if (n < 0x80) return [n];
        const cauda = (vezes) =>
          Array.from(
            { length: vezes },
            (_, i) => 0x80 | ((n >> (6 * (vezes - 1 - i))) & 63),
          );
        if (n < 0x800) return [0xc0 | (n >> 6), ...cauda(1)];
        if (n < 0x10000) return [0xe0 | (n >> 12), ...cauda(2)];
        return [0xf0 | (n >> 18), ...cauda(3)];
      });
    }
    // Na Latin-1, cada byte é uma letra.
    const latin1 = (bytes) => bytes.map((b) => String.fromCharCode(b)).join("");
    const LOSANGO = "\uFFFD";
    const ACAO = "ação";
    const TORTO = latin1(utf8(ACAO));

    return {
      letras: {
        titulo: "Quatro letras, seis bytes",
        codigo: ["a", "ç", "ã", "o"],
        rodar(m, foto) {
          const arquivo = m.criar("arquivo", {});
          const v = m.variaveis;
          v.bytes = 0;
          const frases = [
            "O a é comum em inglês: 1 byte.",
            "O ç fica fora do começo da tabela: 2 bytes.",
            "O ã também: 2 bytes, e o primeiro se repete.",
            "O o ocupa 1. São 4 letras e 6 bytes.",
          ];
          [...ACAO].forEach((letra, i) => {
            arquivo.campos[letra] = hexa(utf8(letra));
            v.bytes += utf8(letra).length;
            foto(i, frases[i], { muda: [`1.${letra}`, "bytes"] });
          });
        },
      },
      torto: {
        titulo: "Erro: ler com a outra tabela",
        codigo: [
          "grave em UTF-8",
          "abra como Latin-1",
          "# o certo",
          "abra como UTF-8",
        ],
        rodar(m, foto) {
          m.criar("arquivo", { bytes: hexa(utf8(ACAO)) });
          foto(0, "O arquivo guarda seis números. Nenhum deles é uma letra.", {
            muda: ["1.bytes"],
          });
          m.variaveis.leu = TORTO;
          foto(
            1,
            "Na Latin-1, cada byte é uma letra: C3 é Ã, A7 é §, A3 é £.",
            {
              errado: ["leu"],
              olha: ["1.bytes"],
              falha: "os bytes estão certos, e a leitura, errada",
            },
          );
          m.variaveis.leu = ACAO;
          foto(
            3,
            "Nada se perdeu. Os mesmos bytes, com a tabela certa, dão o texto certo.",
            { muda: ["leu"], olha: ["1.bytes"] },
          );
        },
      },
      salvou: {
        titulo: "Erro: salvar o texto torto",
        codigo: [
          "abra como Latin-1",
          "salve em UTF-8",
          "# o certo",
          "feche sem salvar",
          "abra como UTF-8",
        ],
        rodar(m, foto) {
          const arquivo = m.criar("arquivo", { bytes: hexa(utf8(ACAO)) });
          m.variaveis.leu = TORTO;
          foto(
            0,
            "O texto apareceu torto. Os bytes ainda são os seis de antes.",
            { muda: ["leu"], olha: ["1.bytes"] },
          );
          arquivo.campos.bytes = hexa(utf8(TORTO));
          foto(
            1,
            "Agora foram gravados os bytes de Ã, § e £. De 6, passaram a 10.",
            {
              errado: ["1.bytes"],
              olha: ["leu"],
              falha: "o arquivo mudou, e cada volta piora",
            },
          );
          arquivo.campos.bytes = hexa(utf8(ACAO));
          foto(3, "Sem salvar, o arquivo fica como estava.", {
            muda: ["1.bytes"],
          });
          m.variaveis.leu = ACAO;
          foto(4, "Basta abrir de novo, dizendo a tabela.", {
            muda: ["leu"],
            olha: ["1.bytes"],
          });
        },
      },
      losango: {
        titulo: "Erro: salvar com o losango",
        codigo: [
          "grave em Latin-1",
          "abra como UTF-8",
          "salve",
          "# o certo",
          "abra como Latin-1",
        ],
        rodar(m, foto) {
          const antigo = [...ACAO].map((letra) => letra.charCodeAt(0));
          const arquivo = m.criar("arquivo", { bytes: hexa(antigo) });
          foto(0, "Num arquivo antigo, cada letra é um byte: são quatro.", {
            muda: ["1.bytes"],
          });
          m.variaveis.leu = `a${LOSANGO}${LOSANGO}o`;
          foto(
            1,
            "E7 e E3 sozinhos não formam nada em UTF-8. O losango quer dizer: não entendi.",
            { muda: ["leu"], olha: ["1.bytes"] },
          );
          arquivo.campos.bytes = hexa(utf8(m.variaveis.leu));
          foto(
            2,
            "Os dois losangos foram gravados com os mesmos bytes: EF BF BD.",
            {
              errado: ["1.bytes"],
              olha: ["leu"],
              falha: "não dá mais para saber qual era o ç e qual era o ã",
            },
          );
          arquivo.campos.bytes = hexa(antigo);
          m.variaveis.leu = ACAO;
          foto(
            4,
            "Quem não salvou ainda tem os quatro bytes. A tabela certa resolve.",
            { muda: ["leu", "1.bytes"] },
          );
        },
      },
      corte: {
        titulo: "Erro: cortar no meio da letra",
        codigo: ["guarde só 4 bytes", "# o certo", "guarde só letras inteiras"],
        rodar(m, foto) {
          const quatro = utf8(ACAO).slice(0, 4);
          const arquivo = m.criar("campo", { bytes: hexa(quatro) });
          m.variaveis.leu = `aç${LOSANGO}`;
          foto(0, "O campo aceita 4 bytes. O corte caiu no meio do ã.", {
            errado: ["1.bytes"],
            olha: ["leu"],
            falha: "sobrou meio ã",
          });
          arquivo.campos.bytes = hexa(utf8("aç"));
          m.variaveis.leu = "aç";
          foto(
            2,
            "Volte até a última letra inteira. São 3 bytes, e o texto abre.",
            { muda: ["1.bytes", "leu"] },
          );
        },
      },
      tamanho: {
        titulo: "Quantas letras tem?",
        codigo: ['"ação"', '"😀"'],
        rodar(m, foto) {
          const v = m.variaveis;
          const medir = (texto) =>
            Object.assign(v, {
              letras: [...texto].length,
              bytes: utf8(texto).length,
              "no JavaScript": texto.length,
            });
          medir(ACAO);
          foto(
            0,
            "Quatro letras e seis bytes. O JavaScript também diz quatro.",
            { muda: ["letras", "bytes", "no JavaScript"] },
          );
          medir("😀");
          foto(
            1,
            "Um desenho e quatro bytes. O JavaScript diz 2, porque guarda de outro jeito.",
            { muda: ["letras", "bytes", "no JavaScript"] },
          );
        },
      },
    };
  })(),
);
