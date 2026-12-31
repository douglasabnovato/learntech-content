// As cenas desta demonstração: o ponto de pedido do pão, a conferência na entrada e o prazo que mudou sem aviso.
globalThis.Oficina = Memoria(
  (() => {
    const pontoDePedido = (porDia, dias, reserva) => porDia * dias + reserva;

    return {
      ponto: {
        titulo: "Quando pedir pão?",
        codigo: ["ponto = 60 por dia × 2 dias + 40", "venda o dia", "estoque no ponto, ou menos? compre", "espere a entrega", "guarde o que chegou"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { dia: 0, estoque: 280, ponto: pontoDePedido(60, 2, 40) });
          foto(0, "Até o pedido chegar, saem 120. Com a reserva de 40, o ponto é 160.", { muda: ["ponto"] });
          const vender = () => {
            v.dia++;
            v.estoque -= 60;
          };
          vender();
          foto(1, "Sobraram 220, acima de 160. Nada a fazer, e nenhum aviso.", { muda: ["dia", "estoque"], olha: ["ponto"] });
          vender();
          v.aviso = "compre pão";
          foto(2, "Chegou a 160. Aparece uma linha, a única do relatório novo.", { muda: ["dia", "estoque", "aviso"], olha: ["ponto"] });
          vender();
          v.aviso = "pedido feito";
          foto(3, "O pão continua saindo enquanto a entrega não vem.", { muda: ["dia", "estoque", "aviso"] });
          vender();
          foto(3, "Restam 40: é a reserva. Num dia mais cheio, ela seria usada.", { muda: ["dia", "estoque"] });
          v.estoque += 240;
          v.aviso = "nenhum";
          foto(4, "Chegaram 240. Ninguém ficou sem pão, e ninguém leu 40 páginas.", { muda: ["estoque", "aviso"] });
        },
      },
      critica: {
        titulo: "Conferir na entrada",
        codigo: ["o item existe?", "a quantidade é maior que zero?", "o dia já aconteceu, neste mês?", "tudo certo: guarde", "é muito para este item? pergunte"],
        rodar(m, foto) {
          const HOJE = 5;
          const { campos } = m.criar("Linha digitada", { dia: 0, item: "", quantidade: 0 });
          const v = m.variaveis;
          v.guardadas = 0;
          const digitar = (dia, item, quantidade, texto) => {
            Object.assign(campos, { dia, item, quantidade });
            const casos = [
              [item !== "pao", 0, "item desconhecido", "1.item"],
              [quantidade <= 0, 1, "quantidade inválida", "1.quantidade"],
              [dia < 1 || dia > HOJE, 2, "dia impossível", "1.dia"],
            ];
            const [, linha, resposta, onde] = casos.find(([ruim]) => ruim) ?? [true, quantidade > 300 ? 4 : 3, quantidade > 300 ? "são 600 mesmo?" : "guardada", ""];
            v.resposta = resposta;
            if (resposta === "guardada") v.guardadas++;
            const resto = ["1.dia", "1.item", "1.quantidade"].filter((c) => c !== onde);
            foto(linha, texto, { muda: linha === 3 ? ["resposta", "guardadas"] : ["resposta"], olha: resto, errado: onde ? [onde] : [] });
          };
          digitar(3, "pao", 60, "Passou nas três perguntas.");
          digitar(3, "paozinho", 12, "Para o computador, pao e paozinho são dois itens. Avise quem digitou, na hora.");
          digitar(45, "pao", 10, "Nenhum mês tem dia 45.");
          digitar(4, "pao", -5, "Não se vendem menos cinco pães. Se foi devolução, ela tem outro nome.");
          digitar(4, "pao", 600, "É possível, e é estranho. Pergunte, e não proíba: pode ser uma festa.");
        },
      },
      prazo: {
        titulo: "Erro: o prazo mudou, e ninguém contou",
        codigo: ["ponto = 25 por dia × 4 dias + 30", "chegou ao ponto: peça mais suco", "venda enquanto espera", "# o certo", "ponto = 25 por dia × 6 dias + 30"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { ponto: pontoDePedido(25, 4, 30), "entrega de verdade": "6 dias", estoque: 130, "faltaram": 0 });
          foto(0, "O sistema ainda acha que a entrega leva 4 dias.", { olha: ["ponto", "entrega de verdade"] });
          foto(1, "Com 130, ele manda pedir. Pela conta velha, está na hora certa.", { olha: ["estoque", "ponto"] });
          v.estoque -= 4 * 25;
          foto(2, "Passaram os 4 dias. Restam 30, e o caminhão não veio.", { muda: ["estoque"] });
          v.estoque -= 25;
          foto(2, "Quinto dia. Restam 5.", { muda: ["estoque"] });
          v.faltaram = 25 - v.estoque;
          v.estoque = 0;
          foto(2, "Sexto dia. Vieram 25 pessoas, e havia 5 sucos.", { errado: ["faltaram", "estoque"], falha: "faltaram 20 sucos, com a conta certa e o prazo velho" });
          v.ponto = pontoDePedido(25, 6, 30);
          foto(4, "O ponto sobe para 180. O prazo é um dado, e alguém precisa cuidar dele.", { muda: ["ponto"], olha: ["entrega de verdade"] });
        },
      },
    };
  })(),
);
