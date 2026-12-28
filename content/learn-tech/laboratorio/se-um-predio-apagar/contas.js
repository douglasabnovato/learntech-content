// Quantas ligar em cada zona, o elo fraco e a cópia do passado. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LETRAS = ["A", "B", "C", "D"];
  return motor({
    zonas: {
      titulo: "Quantas em cada zona?",
      codigo: ["quantas zonas?", "as que ficam têm de bastar", "uma zona apaga", "sobraram seis?"],
      rodar(foto) {
        const ver = (linha, texto, zonas, cada, caida, estado = "") => foto(linha, texto, [{ nome: "Cópias do site em cada zona", itens: LETRAS.slice(0, zonas).map((z, i) => item(`zona ${z}`, i === caida ? "apagada" : cada === null ? "?" : `${cada} ligadas`, i === caida ? "marcado" : estado)) }], [conta("Ligadas", cada === null ? "?" : (zonas - (caida === undefined ? 0 : 1)) * cada), conta("Precisa", 6)]);
        ver(0, "A estreia precisa de 6 cópias, mesmo se uma zona apagar. Com uma zona só, basta ligar 6?", 1, 6);
        ver(2, "Faltou luz. As seis estavam no mesmo lugar, e o site parou.", 1, 6, 0);
        for (const zonas of [2, 3, 4]) {
          const cada = Math.ceil(6 / (zonas - 1));
          ver(0, ["Duas zonas. Quantas em cada, para sobrarem 6?", "Três zonas. Agora, cada queda leva um pedaço menor.", "Quatro zonas. Precisa de menos ainda?"][zonas - 2], zonas, null);
          ver(1, `${zonas === 2 ? "A que ficar tem de bastar sozinha: 6 em cada" : `As ${zonas - 1} que ficarem dividem as 6: ${cada} em cada`}. Ao todo, ${cada * zonas}.`, zonas, cada, undefined, "atual");
          ver(3, `A zona A apagou, e sobraram ${cada * (zonas - 1)}. ${["A segurança custou o dobro.", "Custou metade a mais, e não o dobro.", "Custou um terço a mais."][zonas - 2]}`, zonas, cada, 0, "pronto");
        }
      },
    },
    elo: {
      titulo: "Onde está o banco?",
      codigo: ["onde está cada peça?", "uma zona apaga", "uma cópia do banco em cada zona", "a mesma zona apaga"],
      rodar(foto) {
        const ver = (linha, texto, banco, caida, abre, vende) => foto(linha, texto, [
          { nome: "O site", itens: ["A", "B", "C"].map((z) => item(`zona ${z}`, z === caida ? "apagado" : "ligado", z === caida ? "marcado" : "pronto")) },
          { nome: "O banco de dados", itens: ["A", "B", "C"].map((z) => item(`zona ${z}`, !banco.includes(z) ? "nada" : z === caida ? "apagado" : "ligado", !banco.includes(z) ? "" : z === caida ? "marcado" : linha === 2 ? "atual" : "pronto")) },
        ], [conta("O site abre?", abre), conta("Vende?", vende)]);
        ver(0, "O site está em três zonas. A Luzia dorme tranquila. Mas o banco está só na zona A.", ["A"], "", "sim", "sim");
        ver(1, "A zona C apaga. O site segue nas outras duas, e a venda continua.", ["A"], "C", "sim", "sim");
        ver(1, "Outra noite, apaga a zona A. O site abre pelas outras duas, mas não vende um ingresso.", ["A"], "A", "sim", "não");
        ver(2, "O conserto é no elo mais fraco: uma cópia do banco em cada zona.", ["A", "B", "C"], "", "sim", "sim");
        ver(3, "A zona A apaga de novo. O banco continua nas outras, e a venda também.", ["A", "B", "C"], "A", "sim", "sim");
      },
    },
    passado: {
      titulo: "Apagou sem querer",
      codigo: ["guarda uma cópia do passado", "a ordem vai às três cópias", "restaura a do passado", "o que se perdeu?"],
      rodar(foto) {
        const ver = (linha, texto, vivas, guardada, estado = "", noPassado = "", perdeu = "nada ainda") => foto(linha, texto, [
          { nome: "Cópias ligadas do banco", itens: ["A", "B", "C"].map((z) => item(`zona ${z}`, vivas, estado)) },
          { nome: "Cópia do passado", itens: [item("guardada à parte", guardada, noPassado)] },
        ], [conta("Vendas perdidas", perdeu)]);
        ver(0, "Meio-dia: 200 vendas no banco. Uma cópia do passado é guardada a cada 15 minutos.", "200 vendas", "200, das 12h", "", "atual");
        ver(0, "12h14. No ritmo de 2 por minuto, entraram mais 28 vendas. A próxima cópia seria às 12h15.", "228 vendas", "200, das 12h", "atual");
        ver(1, "A Luzia apaga a tabela por engano. A ordem chega às três zonas, e as três obedecem.", "apagada", "200, das 12h", "marcado", "", "228");
        ver(1, "Três cópias iguais não salvam: elas repetem tudo, até o erro.", "apagada", "200, das 12h", "marcado", "", "228");
        ver(2, "A cópia do passado não recebeu a ordem. Ela volta para o banco.", "200 vendas", "200, das 12h", "atual", "atual", "28");
        ver(3, "Perderam-se as 28 vendas de 14 minutos. Quem copia uma vez por noite perderia tudo desde a noite anterior.", "200 vendas", "200, das 12h", "pronto", "pronto", "28");
      },
    },
  });
})();
