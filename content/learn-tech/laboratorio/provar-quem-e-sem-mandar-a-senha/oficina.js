// As cenas desta demonstração: o caminho do bilhete, a prova repetida, o bilhete copiado e a comparação pelo texto.
globalThis.Oficina = Memoria(
  (() => {
    // Miniatura sem cifra nenhuma: quem não tem a chave certa apenas não abre.
    function acervo(m) {
      const vistos = [];
      const lembra = m.criar("O acervo lembra", { provas: "nenhuma" });
      return (agora, bilhete, prova) => {
        if (prova.chave !== bilhete.chave) return "recusado: não abre";
        if (agora > bilhete.ate) return "recusado: bilhete vencido";
        if (Math.abs(agora - prova.hora) > 60) return "recusado: prova velha";
        if (vistos.includes(prova.numero)) return "recusado: prova repetida";
        vistos.push(prova.numero);
        lembra.campos.provas = vistos.join(", ");
        return `entra, ${bilhete.quem}`;
      };
    }
    const BILHETE = { quem: "Ana", chave: "nova", ate: 300 };

    return {
      caminho: {
        titulo: "O caminho do bilhete",
        codigo: [
          "Ana pede, com um número sorteado",
          "o porteiro cria uma chave nova",
          "Ana confere o número",
          "Ana manda o bilhete e uma prova",
          "o acervo abre os dois",
        ],
        rodar(m, foto) {
          const ana = m.criar("Ana", { "chave dela": "sim", sorteou: 71 });
          const servico = m.criar("Acervo", { "chave dele": "sim" });
          foto(0, "Sou Ana, quero o acervo, e o número é 71. A senha não vai junto.", { olha: ["1.sorteou"] });
          m.variaveis.bilhete = "fechado para o acervo";
          foto(1, "Uma chave nova vai duas vezes: fechada para Ana e dentro do bilhete.", { muda: ["bilhete"] });
          ana.campos["chave nova"] = "sim";
          foto(2, "Ana abre a parte dela. O 71 voltou: a resposta é de agora.", {
            muda: ["1.chave nova"],
            olha: ["1.chave dela", "1.sorteou"],
          });
          m.variaveis.prova = "Ana, hora, número novo";
          foto(3, "A prova vai fechada com a chave nova. O bilhete, Ana não consegue abrir.", {
            muda: ["prova"],
            olha: ["bilhete", "1.chave nova"],
          });
          servico.campos["chave nova"] = "sim";
          m.variaveis.resposta = "entra, Ana";
          foto(4, "O acervo tira a chave nova do bilhete, abre a prova e a deixa entrar.", {
            muda: ["2.chave nova", "resposta"],
            olha: ["bilhete", "prova"],
          });
        },
      },
      tentar: {
        titulo: "Cinco tentativas na porta",
        codigo: [
          "a prova abre com a chave do bilhete?",
          "o bilhete venceu?",
          "a hora da prova é de agora?",
          "esse número já apareceu?",
          "entra",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          const porta = acervo(m);
          const tentar = (agora, prova) =>
            Object.assign(v, {
              segundo: agora,
              resposta: porta(agora, BILHETE, prova),
            });
          tentar(0, { chave: "nova", hora: 0, numero: 18 });
          foto(4, "Ana chega com bilhete e prova. Tudo confere.", {
            muda: ["resposta", "1.provas"],
          });
          tentar(5, { chave: "nova", hora: 0, numero: 18 });
          foto(3, "Alguém gravou a prova 18 e a manda de novo.", {
            muda: ["resposta"],
            olha: ["1.provas"],
          });
          tentar(10, { chave: "inventada", hora: 10, numero: 40 });
          foto(0, "Beto copiou o bilhete, mas não tem a chave nova.", {
            muda: ["resposta"],
          });
          tentar(120, { chave: "nova", hora: 0, numero: 25 });
          foto(2, "Uma prova de 2 minutos atrás, que nunca tinha chegado.", {
            muda: ["resposta"],
            olha: ["segundo"],
          });
          tentar(400, { chave: "nova", hora: 400, numero: 31 });
          foto(1, "A prova é de agora, mas o bilhete valia até 300.", {
            muda: ["resposta"],
            olha: ["segundo"],
          });
        },
      },
      texto: {
        titulo: "Erro: comparar o texto recebido",
        codigo: [
          "guarde o texto da prova",
          "chegou igual? recuse",
          "chegou diferente? deixe entrar",
          "# o certo",
          "guarde o número que está dentro",
        ],
        rodar(m, foto) {
          const v = m.variaveis;
          const provas = m.criar("Provas vistas", { texto: "k7Qz" });
          v.resposta = "entra, Ana";
          foto(0, "A prova chega, e o serviço guarda o texto dela.", {
            muda: ["1.texto", "resposta"],
          });
          v.chegou = "k7Qz";
          v.resposta = "recusada";
          foto(1, "A repetida tem o mesmo texto. Recusa.", {
            muda: ["chegou", "resposta"],
            olha: ["1.texto"],
          });
          v.chegou = "k7Qz ";
          v.resposta = "entra, Ana";
          foto(2, "Com um espaço no fim, o texto é outro. O conteúdo é o mesmo.", {
            errado: ["resposta"],
            olha: ["chegou", "1.texto"],
            falha: "a prova repetida entrou",
          });
          provas.campos = { número: 18 };
          v.resposta = "recusada";
          foto(4, "O espaço não muda o número que está dentro. A repetida para aqui.", {
            muda: ["1.número", "resposta"],
            olha: ["chegou"],
          });
        },
      },
    };
  })(),
);
