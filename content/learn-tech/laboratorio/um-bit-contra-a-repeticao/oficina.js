// As cenas desta demonstração: repetir sem marca, repetir com um bit e a cópia velha que o bit não reconhece.
globalThis.Oficina = Memoria(
  (() => {
    const lista = (v) => ({
      toString: () => (v.length ? v.join(" ") : "nada"),
    });

    // Um lado envia, o outro recebe. Sem bit, tudo o que chega é entregue.
    function conversa(m, comBit) {
      const v = m.variaveis;
      const [rede, entregues] = [[], []];
      if (comBit) v.espera = 0;
      const mostrar = () =>
        Object.assign(v, {
          "na rede": lista(rede),
          entregues: lista(entregues),
        });
      mostrar();
      return {
        envia(n) {
          rede.push(n);
          mostrar();
        },
        chega(n) {
          rede.splice(rede.indexOf(n), 1);
          const aceita = !comBit || n % 2 === v.espera;
          if (aceita) {
            entregues.push(n);
            if (comBit) v.espera = 1 - v.espera;
          }
          mostrar();
          return aceita;
        },
      };
    }

    return {
      sem: {
        titulo: "Erro: repetir sem marcar",
        codigo: ["envia 0", "envia 0", "chega 0", "chega 0", "# o certo", "marque cada mensagem com um bit"],
        rodar(m, foto) {
          const c = conversa(m, false);
          c.envia(0);
          foto(0, "A mensagem 0 sai. Agora é esperar a resposta.", {
            muda: ["na rede"],
          });
          c.envia(0);
          foto(1, "Silêncio. Ela não se perdeu, só demora, e sai outra igual.", { muda: ["na rede"] });
          c.chega(0);
          foto(2, "A primeira chega e é entregue.", {
            muda: ["na rede", "entregues"],
          });
          c.chega(0);
          foto(3, "Chega a segunda. Quem recebe não tem como saber que é a mesma.", {
            errado: ["entregues"],
            olha: ["na rede"],
            falha: "a mensagem 0 foi entregue duas vezes",
          });
          foto(5, "Quatro passos bastaram. Falta uma marca em cada mensagem.", {
            olha: ["entregues"],
          });
        },
      },
      com: {
        titulo: "Com o bit, a repetida não entra",
        codigo: ["envie com o bit", "é o bit esperado? entregue e troque", "é o outro? só confirme"],
        rodar(m, foto) {
          const c = conversa(m, true);
          c.envia(0);
          c.envia(0);
          foto(0, "As duas cópias da mensagem 0 levam o bit 0.", {
            muda: ["na rede"],
            olha: ["espera"],
          });
          c.chega(0);
          foto(1, "Esperava 0, chegou 0. Entrega, e passa a esperar o 1.", {
            muda: ["entregues", "espera"],
            olha: ["na rede"],
          });
          c.chega(0);
          foto(2, "Esperava 1, chegou 0. É repetida: confirma de novo e não entrega.", {
            muda: ["na rede"],
            olha: ["espera", "entregues"],
          });
          c.envia(1);
          c.chega(1);
          foto(1, "Chega a mensagem 1, com o bit 1. Entrega, e volta a esperar o 0.", { muda: ["entregues", "espera"], olha: ["na rede"] });
        },
      },
      velha: {
        titulo: "Erro: a cópia que se atrasou",
        codigo: [
          "envia 0",
          "envia 0",
          "chega 0",
          "chega a confirmação",
          "envia 1",
          "chega 1",
          "chega 0",
          "# o certo",
          "use um número maior que o bit",
        ],
        rodar(m, foto) {
          const c = conversa(m, true);
          c.envia(0);
          foto(0, "A mensagem 0 sai com o bit 0.", { muda: ["na rede"] });
          c.envia(0);
          foto(1, "Sai outra cópia, porque a resposta demorou.", {
            muda: ["na rede"],
          });
          c.chega(0);
          foto(2, "Uma cópia chega. A outra fica presa em algum lugar da rede.", { muda: ["entregues", "espera"], olha: ["na rede"] });
          foto(3, "Quem envia recebe a confirmação e segue para a próxima.", {
            olha: ["na rede"],
          });
          c.envia(1);
          foto(4, "Sai a mensagem 1, com o bit 1.", { muda: ["na rede"] });
          c.chega(1);
          foto(5, "Ela passa na frente da cópia velha. Agora se espera o bit 0.", { muda: ["entregues", "espera"], olha: ["na rede"] });
          c.chega(0);
          foto(6, "A cópia velha chega com o bit 0, bem o que se esperava.", {
            errado: ["entregues"],
            olha: ["espera"],
            falha: "a mensagem 0 entrou no lugar da 2",
          });
          foto(8, "O TCP conta com 32 bits: um número velho quase nunca parece novo.", { olha: ["entregues"] });
        },
      },
    };
  })(),
);
