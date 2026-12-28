// As cenas desta demonstração: a fila por prioridade, os chamados do mês por causa e o teste do rolo reserva.
globalThis.Oficina = Memoria(
  (() => {
    const CHAMADOS = [
      ["mouse", 3, 3, "8h00. O mouse falha: uma pessoa, e dá para esperar."],
      ["caixa", 2, 1, "8h10. O caixa parou, com fila. Passa na frente do mouse."],
      ["rede", 1, 1, "8h20. As três lojas sem rede. Vai para o começo."],
      ["relatório", 2, 3, "8h25. O relatório está lento, e é para sexta. Fica antes do mouse."],
      ["impressora", 3, 1, "8h30. A impressora do caixa: poucos param, e é para já. Fica no meio."],
    ];
    const CAUSAS = [
      ["impressora", 18, 15],
      ["senha", 9, 10],
      ["lentidão", 6, 60],
      ["rede", 4, 90],
      ["outros", 3, 20],
    ];

    return {
      fila: {
        titulo: "Quem vai primeiro?",
        codigo: ["impacto: quantos param? de 1 a 3", "urgência: dá para esperar? de 1 a 3", "prioridade = impacto + urgência − 1", "o menor número vai na frente"],
        rodar(m, foto) {
          const v = m.variaveis;
          const fila = [];
          const { campos } = m.criar("Prioridades", {});
          for (const [nome, impacto, urgencia, texto] of CHAMADOS) {
            const prioridade = impacto + urgencia - 1;
            fila.push([nome, prioridade]);
            fila.sort((a, b) => a[1] - b[1]);
            v.conta = `${impacto} + ${urgencia} − 1 = ${prioridade}`;
            v.fila = fila.map(([n]) => n).join(", ");
            campos[nome] = prioridade;
            foto(3, texto, { muda: ["conta", "fila", `1.${nome}`] });
          }
          foto(3, "O primeiro a chegar ficou por último. Diga isso a ele, com uma previsão.", { olha: ["fila", "1.mouse"] });
        },
      },
      causas: {
        titulo: "Que problema atacar?",
        codigo: ["junte os 40 chamados por causa", "vezes × minutos de cada um", "compare o tempo, e não só a quantidade"],
        rodar(m, foto) {
          const v = m.variaveis;
          const { campos } = m.criar("Minutos no mês", {});
          Object.assign(v, { chamados: 0, minutos: 0 });
          for (const [causa, vezes, cada] of CAUSAS) {
            campos[causa] = vezes * cada;
            v.chamados += vezes;
            v.minutos += vezes * cada;
            foto(1, `${causa[0].toUpperCase()}${causa.slice(1)}: ${vezes} vezes × ${cada} minutos = ${vezes * cada}.`, { muda: [`1.${causa}`, "chamados", "minutos"] });
          }
          v["lentidão e rede"] = `${campos["lentidão"] + campos.rede} de ${v.minutos}`;
          foto(2, "Dez chamados levaram mais da metade do tempo. A impressora, com 18, levou 270 minutos.", {
            muda: ["lentidão e rede"],
            olha: ["1.lentidão", "1.rede", "1.impressora"],
          });
        },
      },
      rolo: {
        titulo: "Erro: conferir só a loja que mudou",
        codigo: ["escreva antes: menos de 5 chamados", "ponha o rolo reserva em uma loja", "conte depois de um mês", "decida só por esse número", "# o certo", "compare com as lojas sem o rolo"],
        rodar(m, foto) {
          const v = m.variaveis;
          const { campos } = m.criar("Chamados por mês", { "com o rolo": 9, "sem o rolo": 9 });
          v.esperado = "menos de 5";
          foto(0, "As lojas tinham 9 chamados cada. O número esperado vai por escrito.", { muda: ["esperado"], olha: ["1.com o rolo", "1.sem o rolo"] });
          foto(1, "Só uma loja recebe o rolo. As outras ficam como estavam.", { olha: ["1.com o rolo"] });
          campos["com o rolo"] = 4;
          campos["sem o rolo"] = 4;
          foto(2, "Um mês depois, a loja do rolo caiu para 4.", { muda: ["1.com o rolo"], olha: ["esperado"] });
          v["conclusão"] = "o rolo resolveu";
          foto(3, "Menos de 5, como previsto. Parece prova.", { errado: ["conclusão"], olha: ["1.com o rolo"], falha: "as lojas sem o rolo também caíram para 4" });
          v["conclusão"] = "não dá para dizer";
          foto(5, "Todas caíram igual. A causa foi outra, como um mês fraco.", { muda: ["conclusão"], olha: ["1.com o rolo", "1.sem o rolo"] });
        },
      },
    };
  })(),
);
