// A feira no fim do dia 7: planejado, feito e gasto; duas previsões; o prazo pelo caminho; e a regra do 0 ou 100. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
  const reais = (n) => `R$ ${br(n)}`;
  const VALOR = { A: 200, B: 100, C: 600, D: 900, E: 700, F: 200, G: 1300 };
  const TOTAL = Object.values(VALOR).reduce((a, b) => a + b);
  const FEITO = VALOR.A + VALOR.B + VALOR.D;
  const PLANEJADO = FEITO + (VALOR.C * 2) / 6;
  const GASTO = 1500;
  return motor({
    dia7: {
      titulo: "No fim do dia 7",
      codigo: ["ritmo = feito ÷ planejado", "rendimento = feito ÷ gasto", "menos de 1: abaixo do plano"],
      rodar(foto) {
        const ver = (linha, texto, ate, contas = 0) => foto(linha, texto, [{ nome: "Em reais do plano", itens: [["planejado", PLANEJADO], ["feito", FEITO], ["gasto", GASTO]].map(([n, v], i) => item(n, i < ate ? br(v) : "?", i === ate - 1 && !contas ? "atual" : "")) }], [conta("Ritmo", contas ? br(FEITO / PLANEJADO) : "…"), conta("Rendimento", contas > 1 ? br(FEITO / GASTO) : "…")]);
        ver(undefined, "Regras, pátio e cartaz estão prontos. Os expositores nem começaram. Como está o projeto?", 0);
        ver(undefined, "Era para ter feito 1.400: as três tarefas e 2 dos 6 dias dos expositores.", 1);
        ver(undefined, "O que está pronto valia 1.200 no plano.", 2);
        ver(undefined, "E já foram gastos 1.500: o cartaz saiu mais caro.", 3);
        ver(0, "Ritmo de 0,86: fizemos menos do que devíamos.", 3, 1);
        ver(1, "Rendimento de 0,8: cada real gasto rendeu 80 centavos.", 3, 2);
      },
    },
    previsao: {
      titulo: "Quanto vai custar?",
      codigo: ["vai continuar assim: total ÷ rendimento", "foi um tropeço só: gasto + o que falta"],
      rodar(foto) {
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Previsão do total", itens: [item("no plano", reais(TOTAL)), item("se continuar assim", ate > 0 ? reais(TOTAL / (FEITO / GASTO)) : "?", ate === 1 ? "atual" : ""), item("se foi um tropeço só", ate > 1 ? reais(GASTO + TOTAL - FEITO) : "?", ate === 2 ? "atual" : "")] }], [conta("Acima do plano", ate === 0 ? "…" : reais(ate === 1 ? TOTAL / (FEITO / GASTO) - TOTAL : GASTO - FEITO))]);
        ver(undefined, "O plano era de 4.000. Com rendimento de 0,8, quanto a feira vai custar?", 0);
        ver(0, "Se tudo render 80 centavos por real, 5.000.", 1);
        ver(1, "Se só o cartaz fugiu, falta gastar o resto do plano: 4.300.", 2);
        ver(undefined, "As duas contas estão certas. Diga qual hipótese você usou.", 3);
      },
    },
    prazo: {
      titulo: "E o prazo?",
      codigo: ["os expositores começam depois do dia…", "depois vêm o mapa, 2 dias, e a feira, 1", "o outro caminho acaba em 15"],
      rodar(foto) {
        const fim = (comeca, dias) => Math.max(15, comeca + dias + 2 + 1);
        const ver = (linha, texto, comeca, dias = 6, sabe = true) => foto(linha, texto, [{ nome: "Expositores", itens: [item("começam depois do dia", `${comeca}`, sabe ? "atual" : ""), item("levam", `${dias} dias`, dias === 6 ? "" : "atual")] }, { nome: "A entrega", itens: [item("a feira acaba no dia", sabe ? `${fim(comeca, dias)}` : "?", !sabe ? "" : fim(comeca, dias) > 15 ? "marcado" : "pronto")] }], [conta("Atraso", sabe ? `${fim(comeca, dias) - 15}` : "…")]);
        ver(undefined, "O ritmo é 0,86. Isso diz em que dia a feira acaba?", 5, 6, false);
        ver(0, "Não: quem diz é o caminho. No plano, eles começavam depois do dia 5: acaba em 15.", 5);
        ver(0, "Depois do 6, ainda dá 15. A folga era de um dia.", 6);
        ver(0, "Hoje é o fim do 7: acaba em 16, um dia atrasada.", 7);
        ver(1, "Com mais uma pessoa ligando, 5 dias em vez de 6. Volta a 15.", 7, 5);
      },
    },
    quase: {
      titulo: "Quase pronto",
      codigo: ["por palpite: quase vale 0,9", "0 ou 100: só conta o que acabou"],
      rodar(foto) {
        const P = [...Array(4).fill("pronto"), ...Array(5).fill("quase"), "nada"];
        const ver = (linha, texto, quase, contas = 2) => foto(linha, texto, [{ nome: "Dez pacotes iguais", itens: P.map((p, i) => item(`${i + 1}`, p === "nada" ? "não começou" : p, p === "pronto" ? "pronto" : p === "quase" && contas === 2 && !quase ? "marcado" : "")) }], [conta("Feito, por palpite", contas ? `${br(100 * (4 + 5 * 0.9) / 10)}%` : "…"), conta("Feito, 0 ou 100", contas > 1 ? `${(100 * 4) / 10}%` : "…")]);
        ver(undefined, "Quatro prontos, cinco quase e um que não começou. Quanto está feito?", true, 0);
        ver(0, "Se cada quase valer 90%, são 85%. Na semana que vem, será 85% de novo.", true, 1);
        ver(1, "Contando só o que acabou, 40%. É duro, e ninguém discute.", false);
        ver(undefined, "Os cinco quase viram a pergunta da semana: o que falta, em lista?", false);
      },
    },
  });
})();
