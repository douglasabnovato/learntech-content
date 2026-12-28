// As cenas desta demonstração: contar repetidos, juntar os mais raros e ler um código sem separador.
globalThis.Oficina = Memoria(
  (() => {
    // Um valor que aparece sem aspas.
    const cru = (texto) => ({ toString: () => texto });
    const repetidos = (texto) =>
      (texto.match(/(.)\1*/g) ?? []).map((s) => s.length + s[0]).join("");
    const inteiro = (n) => cru(String(n).replace(/\B(?=(\d{3})+$)/g, "."));

    // Lê os bits da esquerda para a direita. A cada letra fechada, uma foto.
    function ler(m, foto, bits, letras, codigos, textos) {
      const v = m.variaveis;
      Object.assign(v, { falta: cru(bits), lido: "" });
      let resto = bits;
      textos.forEach((texto) => {
        const i = codigos.findIndex((c) => resto.startsWith(c));
        resto = resto.slice(codigos[i].length);
        v.falta = cru(resto || "nada");
        v.lido += letras[i];
        foto(i, texto, { muda: ["falta", "lido"] });
      });
    }

    return {
      repetidos: {
        titulo: "Contar repetidos num desenho",
        codigo: ["BBBBBBBPPPBBBBBB", "7B 3P 6B"],
        rodar(m, foto) {
          const linha = "BBBBBBBPPPBBBBBB";
          m.variaveis.antes = linha.length;
          foto(0, "Uma linha de um desenho: B é branco, e P é preto.", {
            muda: ["antes"],
          });
          m.variaveis.depois = repetidos(linha).length;
          foto(
            1,
            "7 brancos, 3 pretos, 6 brancos. Junto, 7B3P6B tem 6 letras.",
            { muda: ["depois"], olha: ["antes"] },
          );
        },
      },
      texto: {
        titulo: "Erro: contar repetidos num texto",
        codigo: ["ABRACADABRA", "1A 1B 1R 1A 1C 1A 1D…"],
        rodar(m, foto) {
          const palavra = "ABRACADABRA";
          m.variaveis.antes = palavra.length;
          foto(0, "Nenhuma letra aparece duas vezes seguidas.", {
            muda: ["antes"],
          });
          m.variaveis.depois = repetidos(palavra).length;
          foto(1, "Cada letra ganhou um 1 na frente.", {
            errado: ["depois"],
            olha: ["antes"],
            falha: "o texto dobrou de tamanho",
          });
        },
      },
      juntar: {
        titulo: "Juntar os dois mais raros",
        codigo: [
          "conte as letras",
          "junte os dois mais raros",
          "repita até sobrar um",
        ],
        rodar(m, foto) {
          const grupos = m.criar("ABRACADABRA", {
            A: 5,
            B: 2,
            R: 2,
            C: 1,
            D: 1,
          });
          foto(0, "São 11 letras, e o A é a mais comum.", { olha: ["1"] });
          grupos.campos = { A: 5, B: 2, R: 2, "C e D": 2 };
          foto(1, "C e D aparecem uma vez cada. Viram um grupo que vale 2.", {
            muda: ["1.C e D"],
          });
          grupos.campos = { A: 5, R: 2, "B, C e D": 4 };
          foto(
            2,
            "Há três grupos de 2, e qualquer par serve. Aqui, o B foi com C e D.",
            { muda: ["1.B, C e D"] },
          );
          grupos.campos = { A: 5, "R, B, C e D": 6 };
          foto(2, "Agora os menores são o R e o grupo de 4.", {
            muda: ["1.R, B, C e D"],
          });
          grupos.campos = { todas: 11 };
          foto(
            2,
            "O A entrou por último: fica no alto da árvore, com 1 bit só.",
            { muda: ["1.todas"] },
          );
        },
      },
      ler: {
        titulo: "Ler sem separador",
        codigo: ["A = 0", "B = 10", "N = 11"],
        rodar(m, foto) {
          ler(
            m,
            foto,
            "100110110",
            "ABN",
            ["0", "10", "11"],
            [
              "Começa com 1: não é A. Com o 0, fecha 10, que só pode ser B.",
              "Um 0 sozinho já é A.",
              "11 é N.",
              "0 é A.",
              "11 é N outra vez.",
              "0 é A. Nove bits, e só há um jeito de ler.",
            ],
          );
        },
      },
      ambiguo: {
        titulo: "Erro: um código que começa outro",
        codigo: [
          "A = 0",
          "B = 01",
          "C = 1",
          "# o certo",
          "A = 0, B = 10, C = 11",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          v.chegou = cru("01");
          v.lido = "A";
          foto(0, "Chegam dois bits. O primeiro, 0, já fecha um A.", {
            muda: ["lido"],
            olha: ["chegou"],
          });
          v.lido = cru("B, ou A e C");
          foto(1, "Mas 0 é também o começo de 01, que é B.", {
            errado: ["lido"],
            olha: ["chegou"],
            falha: "os mesmos bits têm duas leituras",
          });
          v.chegou = cru("10");
          v.lido = "B";
          foto(4, "Nenhum código é o começo de outro. 10 só pode ser B.", {
            muda: ["chegou", "lido"],
          });
        },
      },
      sorteado: {
        titulo: "Erro: compactar o que é sorteado",
        codigo: [
          "compacte bytes sorteados",
          "# o certo",
          "compacte o que se repete",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { antes: inteiro(100000), depois: inteiro(100053) });
          foto(0, "Não há nada previsível para encurtar. Medimos com o gzip.", {
            errado: ["depois"],
            olha: ["antes"],
            falha: "o arquivo cresceu 53 bytes",
          });
          Object.assign(v, { antes: inteiro(100004), depois: inteiro(301) });
          foto(
            2,
            "A mesma frase, muitas vezes. Foto, vídeo e zip já perderam essa folga.",
            { muda: ["antes", "depois"] },
          );
        },
      },
    };
  })(),
);
