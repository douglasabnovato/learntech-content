// Os estados de uma encomenda, a ordem das mensagens e o tempo da oficina. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const PASSAGENS = { orçada: ["confirmada", "cancelada"], confirmada: ["pronta", "cancelada"], pronta: ["entregue"], entregue: [], cancelada: [] };
  const destinos = ["confirmada", "pronta", "entregue", "cancelada"];
  const casas = Object.keys(PASSAGENS).flatMap((de) => destinos.map((para) => ({ de, para, aceita: PASSAGENS[de].includes(para) })));
  const motivos = { confirmada: "Sinal aceito, e a vaga é reservada.", pronta: "A placa foi concluída.", entregue: "O saldo foi pago." };

  // As oito combinações de três campos de sim ou não.
  const combinacoes = faixa(0, 7, 1).map((v) => {
    const [paga, pronta, cancelada] = [v & 4, v & 2, v & 1].map(Boolean);
    return { paga, pronta, cancelada, absurda: pronta && (cancelada || !paga) };
  });
  const fileira = (rotulo, f) => ({ rotulo, casas: combinacoes.map((c) => (f(c) ? 1 : 0)) });
  const grade = {
    regras: [fileira("Sinal pago", (c) => c.paga), fileira("Pronta", (c) => c.pronta), fileira("Cancelada", (c) => c.cancelada), fileira("Faz sentido", (c) => !c.absurda)],
    separa: combinacoes.map(() => false),
  };

  return motor({
    tabela: {
      titulo: "A tabela dos nãos",
      controle: "Casa da tabela",
      legenda: "Linha cheia: quantos “sim” até aqui. Linha tracejada: quantos “não”.",
      valores: faixa(1, casas.length, 1),
      inicio: 1,
      mostrar: (v) => `De ${casas[v - 1].de} para ${casas[v - 1].para}`,
      foto(v) {
        const { de, para, aceita } = casas[v - 1];
        const sim = casas.slice(0, v).filter((c) => c.aceita).length;
        return {
          texto: aceita ? `Aceita. ${motivos[para] ?? (de === "confirmada" ? "Desistência, e a vaga volta." : "Desistência, sem vaga para devolver.")}` : `Recusa: “Encomenda ${de} não pode ficar ${para}.”`,
          conta: [`${de} → ${para}`, aceita ? "aceita" : "recusa"],
          barras: [barra("Sim", sim, 20, String(sim)), barra("Não", v - sim, 20, String(v - sim))],
          ys: [sim, v - sim],
        };
      },
    },
    ordem: {
      titulo: "Conferir antes de reservar",
      controle: "Sinais recusados no dia",
      legenda: "Linha cheia: vagas presas quando se reserva antes. Linha tracejada: quando se confere antes.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (v) => (v === 1 ? "1 sinal recusado" : `${v} sinais recusados`),
      foto(v) {
        return {
          texto: v === 0 ? "Sem recusa, a ordem não faz diferença. O defeito fica escondido." : v < 4 ? "Quem reserva antes de conferir perde uma vaga a cada recusa." : "O dia lotou sem nenhuma placa. A próxima pessoa ouve que não há vaga.",
          conta: ["1. o sinal chega até a metade?", "2. só então, reservar a vaga"],
          barras: [barra("Reserva antes", v, 4, `${v} de 4`), barra("Confere antes", 0, 4, "0 de 4")],
          ys: [v, 0],
        };
      },
    },
    juntas: {
      titulo: "Corte e arte ao mesmo tempo",
      controle: "Quanto a arte demora",
      legenda: "Linha cheia: corte e arte juntos. Linha tracejada: tudo em fila.",
      valores: faixa(10, 90, 10),
      inicio: 50,
      mostrar: (v) => `Arte de ${v} minutos`,
      foto(v) {
        const juntas = Math.max(30, v) + 40;
        return {
          texto: v < 30 ? "O corte é o mais demorado: apressar a arte não adianta nada." : v === 30 ? "Os dois acabam juntos, e ninguém espera ninguém." : "A arte é a mais demorada. Cada minuto a mais nela atrasa a placa inteira.",
          conta: [`juntos: ${Math.max(30, v)} + 40 = ${juntas}`, `em fila: 30 + ${v} + 40 = ${70 + v}`],
          barras: [barra("Juntos", juntas, 160, `${juntas} min`), barra("Em fila", 70 + v, 160, `${70 + v} min`)],
          ys: [juntas, 70 + v],
        };
      },
    },
    caixinhas: {
      titulo: "Três caixinhas de sim ou não",
      controle: "Combinação",
      legenda: "1 é sim, e 0 é não. Das que fazem sentido, duas são “cancelada”, e nenhuma guarda “entregue”.",
      valores: faixa(0, 7, 1),
      inicio: 0,
      mostrar: (v) => `Combinação ${v + 1} de 8`,
      foto(v) {
        const { paga, pronta, cancelada, absurda } = combinacoes[v];
        return {
          texto: pronta && cancelada ? "Absurda: placa pronta não se cancela. Mas o banco aceita gravar." : absurda ? "Absurda: ninguém começa a placa sem sinal. Mas o banco aceita gravar." : cancelada ? (paga ? "Faz sentido: desistiu depois do sinal." : "Faz sentido: desistiu antes do sinal.") : pronta ? "Faz sentido: é a pronta." : paga ? "Faz sentido: é a confirmada." : "Faz sentido: é a orçada.",
          conta: [`sinal pago: ${paga ? "sim" : "não"}`, `pronta: ${pronta ? "sim" : "não"}`, `cancelada: ${cancelada ? "sim" : "não"}`],
          barras: [barra("Faz sentido", absurda ? 0 : 1, 1, absurda ? "não" : "sim")],
          grade,
        };
      },
    },
  });
})();
