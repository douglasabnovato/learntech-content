// As cenas desta demonstração: a tabela de faixas, o mapa, o boato e a troca de portas.
globalThis.Oficina = Memoria(
  (() => {
    const cru = (texto) => ({ toString: () => texto });

    return {
      placa: {
        titulo: "Que linha da tabela ganha?",
        codigo: ["0.0.0.0/0      internet", "10.0.0.0/8     matriz", "10.20.0.0/16   filial", "10.20.30.0/24  laboratório"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.destino = cru("10.20.99.1");
          v.saída = cru("internet");
          foto(0, "O /0 serve para qualquer endereço. É o todo o resto.", { muda: ["saída"], olha: ["destino"] });
          v.saída = cru("matriz");
          foto(1, "Começa com 10. Serve, e é mais específica que a anterior.", { muda: ["saída"], olha: ["destino"] });
          v.saída = cru("filial");
          foto(2, "Começa com 10.20. Mais específica ainda.", { muda: ["saída"], olha: ["destino"] });
          foto(3, "Pede 10.20.30, e o destino é 10.20.99. Não serve: fica a filial.", { olha: ["destino", "saída"] });
        },
      },
      mapa: {
        titulo: "O caminho mais barato no mapa",
        codigo: ["A–B 4   A–C 1   B–C 2", "B–D 5   C–D 8   D–E 3", "feche o mais perto que falta", "refaça a conta dos vizinhos"],
        rodar(m, foto) {
          const custo = m.criar("saindo de A", { A: 0, C: 1, B: 4 });
          m.variaveis.fechados = cru("A");
          foto(3, "De A saem dois fios: até C custa 1, até B custa 4.", { muda: ["1.C", "1.B"], olha: ["fechados"] });
          m.variaveis.fechados = cru("A C");
          custo.campos = { A: 0, C: 1, B: 3, D: 9 };
          foto(3, "Fecha C. Por ele, B sai por 1 + 2 = 3, melhor que o fio direto.", { muda: ["fechados", "1.B", "1.D"], olha: ["1.C"] });
          m.variaveis.fechados = cru("A C B");
          custo.campos = { A: 0, C: 1, B: 3, D: 8 };
          foto(3, "Fecha B. Por ele, D sai por 3 + 5 = 8, e não 9.", { muda: ["fechados", "1.D"], olha: ["1.B"] });
          m.variaveis.fechados = cru("A C B D");
          custo.campos = { A: 0, C: 1, B: 3, D: 8, E: 11 };
          foto(3, "Fecha D. Só por ele se chega a E: 8 + 3 = 11.", { muda: ["fechados", "1.E"], olha: ["1.D"] });
          m.variaveis.fechados = cru("A C B D E");
          foto(2, "Fecha E, e acabou. Todos com o mesmo mapa chegam às mesmas contas.", { muda: ["fechados"] });
        },
      },
      boato: {
        titulo: "Erro: acreditar no boato",
        codigo: ["A –1– B –1– C", "o fio B–C cai", "B pergunta a A", "A pergunta a B", "# o certo", "não conte a B a rota que veio de B"],
        rodar(m, foto) {
          const d = m.criar("distância até C", { "de A": 2, "de B": 1 });
          foto(0, "A chega a C passando por B.", { olha: ["1.de A", "1.de B"] });
          d.campos = { "de A": 2, "de B": cru("não chega") };
          foto(1, "B perdeu o fio, e pergunta aos vizinhos.", { muda: ["1.de B"] });
          d.campos = { "de A": 2, "de B": 3 };
          foto(2, "A diz que chega em 2. B soma 1 e acredita.", { errado: ["1.de B"], olha: ["1.de A"], falha: "a rota de A passava pelo próprio B" });
          d.campos = { "de A": 4, "de B": 3 };
          foto(3, "Agora A soma 1 ao que B disse.", { errado: ["1.de A"], olha: ["1.de B"] });
          d.campos = { "de A": 16, "de B": 15 };
          foto(3, "Na sétima troca, A chega a 16. O protocolo RIP trata 16 como infinito.", { errado: ["1.de A", "1.de B"] });
          d.campos = { "de A": cru("não chega"), "de B": cru("não chega") };
          foto(5, "Se A não devolve a rota a quem a ensinou, B sabe logo que não chega.", { muda: ["1.de A", "1.de B"] });
        },
      },
      nat: {
        titulo: "Muitos aparelhos, um endereço",
        codigo: ["saiu? anote uma porta de fora", "voltou? procure a porta", "não está na lista? jogue fora"],
        rodar(m, foto) {
          const t = m.criar("203.0.113.7", { 40001: cru("192.168.0.5:5000") });
          foto(0, "O .5 abre uma página. O roteador põe o próprio endereço e a porta 40001.", { muda: ["1.40001"] });
          t.campos = { ...t.campos, 40002: cru("192.168.0.8:5000") };
          foto(0, "O .8 usa a mesma porta 5000. Por fora, ganha outra: 40002.", { muda: ["1.40002"], olha: ["1.40001"] });
          m.variaveis.chegou = 40002;
          m.variaveis.entrega = cru("192.168.0.8:5000");
          foto(1, "A resposta para a 40002 vai ao .8.", { muda: ["chegou", "entrega"], olha: ["1.40002"] });
          m.variaveis.chegou = 40009;
          m.variaveis.entrega = cru("ninguém");
          foto(2, "Ninguém de dentro pediu a 40009. O pacote para aqui.", { muda: ["chegou", "entrega"] });
        },
      },
    };
  })(),
);
