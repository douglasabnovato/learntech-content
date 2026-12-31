// Cinco tarefas e um dia de 300 minutos livres: o que entra depende da ordem. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CONVITE = ["convite", 120], LIMPAR = ["arrumar o papel", 60], ESTUDAR = ["estudar", 90], MSG = ["mensagens", 60], VITRINE = ["vitrine", 45];
  const dia = (titulo, ordem, livres, abertura, falas, fim) => ({
    titulo,
    codigo: ["ponha as tarefas em ordem", "cabe no que resta do dia?", "o que ficou para depois?"],
    rodar(foto) {
      let resta = livres; const onde = [];
      // O fecho troca o nome da conta: assim a página a traz para cima do painel no celular.
      const ver = (l, t, i, r) => foto(l, t, [{ nome: "Na ordem escolhida", itens: ordem.map(([n, m], k) => item(n, `${m} min${onde[k] ? `, ${onde[k]}` : ""}`, onde[k] === "depois" ? "marcado" : k === i ? "atual" : onde[k] ? "pronto" : "")) }], [conta(l === 2 ? "Sobram no fim" : "Restam", r)]);
      ver(0, abertura, -1, `${livres} min`);
      ordem.forEach(([, m], k) => { const cabe = m <= resta; if (cabe) resta -= m; onde[k] = cabe ? "hoje" : "depois"; ver(1, falas[k], k, `${resta} min`); });
      ver(2, fim, -1, `${resta} min`);
    },
  });
  return motor({
    importancia: dia("O importante primeiro", [CONVITE, LIMPAR, ESTUDAR, MSG, VITRINE], 300, "Números inventados. O Tomé tem 300 minutos livres e cinco tarefas. O que cabe?", ["O convite tem hora e é importante: 300 − 120 = 180.", "Arrumar o papel é importante: 180 − 60 = 120.", "Estudar o programa novo também: 120 − 90 = 30.", "As mensagens pedem 60, e só restam 30.", "A vitrine pede 45. Também não cabe."], "Sobram 30 minutos: dá para responder só às mensagens que têm hora."),
    chegada: dia("Na ordem em que chegou", [MSG, VITRINE, LIMPAR, ESTUDAR, CONVITE], 300, "As mesmas tarefas, na ordem em que apareceram. O convite chegou por último. Ele cabe?", ["Mensagens primeiro: 300 − 60 = 240.", "A vitrine: 240 − 45 = 195.", "O papel: 195 − 60 = 135.", "Estudar: 135 − 90 = 45.", "O convite pede 120, e só restam 45."], "Quatro tarefas feitas, e a única importante com prazo ficou de fora. Foi um dia cheio, e não um dia bom."),
    interrupcao: dia("Uma hora a menos", [CONVITE, LIMPAR, ESTUDAR, MSG, VITRINE], 240, "Um imprevisto levou 60 minutos. Restam 240. O que sai do dia, na ordem do importante?", ["O convite: 240 − 120 = 120.", "O papel: 120 − 60 = 60.", "Estudar pede 90, e só restam 60. Fica para depois.", "As mensagens pedem 60 e cabem: 60 − 60 = 0.", "Não resta nada para a vitrine."], "Estudar perdeu a vez. Se isso acontece todo dia, dê a ele um horário marcado."),
    historia: {
      titulo: "Quanto demora de verdade?",
      codigo: ["anote quanto você acha", "olhe as últimas três vezes", "some e divida por três", "refaça o dia"],
      rodar(foto) {
        const V = [["convite 1", 100], ["convite 2", 130], ["convite 3", 160]], soma = V.reduce((s, x) => s + x[1], 0), media = soma / 3;
        const ver = (l, t, e, a, b) => foto(l, t, [{ nome: "Os últimos convites", itens: V.map(([n, m]) => item(n, l ? `${m} min` : "…", e)) }], [conta("Estimativa", a), conta("Resta de 300", b)]);
        ver(0, "“Uns 120 minutos, se eu correr.” É uma estimativa ou um desejo?", "", "120 min", "30 min");
        ver(1, "Os três últimos levaram 100, 130 e 160. Dois passaram dos 120.", "atual", "120 min", "30 min");
        ver(2, `(100 + 130 + 160) ÷ 3 = ${soma} ÷ 3 = ${media}. Dez a mais que o palpite.`, "atual", `${media} min`, "…");
        ver(3, `Convite, papel (60) e estudo (90): 300 − ${media} − 60 − 90 = ${300 - media - 150}. Cabe, com menos folga.`, "pronto", `${media} min`, `${300 - media - 150} min`);
      },
    },
  });
})();
