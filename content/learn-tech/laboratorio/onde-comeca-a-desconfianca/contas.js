// O voto que cruza a fronteira, as seis perguntas, o dado que não existe e a história de abuso. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    fronteira: {
      titulo: "O voto cruza o risco",
      codigo: ["quem controla este lugar?", "nós: segue", "outra pessoa: confere do lado de dentro"],
      rodar(foto) {
        const ver = (linha, texto, onde, voto, marca = {}) => foto(linha, texto, [
          { nome: "Do lado do ouvinte", itens: [item("página no celular", onde === 0 && !marca.outro ? "aqui" : "", marca.pagina ?? ""), item("outro programa", marca.outro ? "aqui" : "", marca.outro ?? "")] },
          { nome: "Do nosso lado", itens: [item("site", onde === 1 ? "aqui" : "", marca.site ?? ""), item("banco", onde === 2 ? "aqui" : "", marca.banco ?? "")] },
        ], [conta("O voto diz", voto)]);
        ver(0, "A página roda no celular do ouvinte. Quem controla esse lugar é ele, e não a rádio.", 0, "1 voto", { pagina: "atual" });
        ver(0, "A página confere: um voto por pessoa. Ajuda quem erra. Mas ele pode mudar a página.", 0, "1 voto", { pagina: "atual" });
        ver(0, "Ou nem usar a página: um programa manda o pedido direto, dizendo que vale 500.", 0, "500 votos", { outro: "marcado" });
        ver(2, "O voto cruzou o risco. Aqui dentro se confere tudo de novo, como se ninguém tivesse olhado.", 1, "500 votos", { site: "atual" });
        ver(2, "Recusado. O voto torto não chega ao banco.", 1, "recusado", { site: "pronto" });
      },
    },
    letras: {
      titulo: "Seis perguntas por peça",
      codigo: ["pega uma peça do desenho", "vê que letras combinam com ela", "soma as perguntas"],
      rodar(foto) {
        const LETRAS = { S: "fingir", T: "adulterar", R: "negar", I: "revelar", D: "derrubar", E: "subir de poder" };
        const PECAS = [["ouvinte", "SR", "O ouvinte é uma pessoa de fora: pode fingir ser outro, ou negar o que fez."], ["voto", "TID", "O voto a caminho pode ser adulterado, visto por outros ou não chegar."], ["site", "STRIDE", "O site é um programa. Para ele valem as seis."], ["banco", "TID", "O banco guarda. Vale o mesmo que para o caminho: adulterar, revelar, derrubar."]];
        let total = 0;
        const ver = (linha, texto, n) => foto(linha, texto, [
          { nome: "As peças", itens: PECAS.map(([p, l], i) => item(p, i <= n ? `${l.length} perguntas` : "?", i === n ? "atual" : i < n ? "pronto" : "")) },
          { nome: "Perguntas para esta peça", itens: n < 0 || n > 3 ? [] : [...PECAS[n][1]].map((l) => item(l, LETRAS[l])) },
        ], [conta("Perguntas até aqui", total)]);
        ver(0, "Quatro peças do desenho da votação. Quantas perguntas saem daqui?", -1);
        PECAS.forEach(([, l, texto], i) => { total += l.length; ver(1, texto, i); });
        ver(2, "Catorze perguntas, meia hora de conversa. A lista não responde: ela impede que alguém pule uma linha.", 4);
      },
    },
    par: {
      titulo: "O dado que não existe",
      codigo: ["o que precisamos saber?", "guarda só isso", "e se vazar?"],
      rodar(foto) {
        const ver = (linha, texto, tabelas, vaza, estado = "") => foto(linha, texto, tabelas.map(([nome, itens]) => ({ nome, itens: itens.map((x) => (Array.isArray(x) ? item(x[0], x[1], estado) : item(x, "", estado))) })), [conta("Se vazar, mostra", vaza)]);
        const JUNTO = [["Uma tabela só", [["Lia", "votou no samba"], ["Rosa", "votou no forró"], ["Zé", "votou no samba"]]]];
        const SEPARADO = [["Quem já votou, em ordem alfabética", ["Lia", "Rosa", "Zé"]], ["A contagem", [["samba", "2"], ["forró", "1"]]]];
        ver(0, "A votação precisa de duas coisas: a contagem, e não deixar ninguém votar duas vezes.", JUNTO, "?");
        ver(2, "O jeito fácil guarda o par, pessoa e voto. Se vazar, todos sabem em que cada um votou.", JUNTO, "quem votou em quê", "marcado");
        ver(1, "O outro jeito separa: de um lado, quem já votou; do outro, só a soma.", SEPARADO, "?", "atual");
        ver(2, "Se vazar, mostra quem participou, e não o voto. O dado que não existe não vaza.", SEPARADO, "quem participou", "pronto");
        ver(1, "Cuidado: hora e ordem de chegada juntam o par de novo. Tire-as das duas tabelas, do registro de acessos e das cópias.", SEPARADO, "quem participou", "pronto");
      },
    },
    abuso: {
      titulo: "A história de abuso",
      codigo: ["escreve a história de uso", "troca a pessoa e a intenção", "decide e escreve um teste"],
      rodar(foto) {
        const ver = (linha, texto, quem, quer, decisao = "", teste = "") => foto(linha, texto, [
          { nome: "A história", itens: [item("quem", quem, linha === 1 ? "marcado" : ""), item("quer", quer, linha === 1 ? "marcado" : "")] },
          { nome: "A resposta", itens: decisao ? [item("decisão", decisao, "atual"), item("teste", teste, "atual")] : [] },
        ], []);
        ver(0, "Uma história de uso: a ouvinte quer mandar um recado para a mãe.", "ouvinte", "mandar 1 recado");
        ver(1, "Troque a pessoa: o engraçadinho quer mandar o mesmo recado quinhentas vezes.", "engraçadinho", "mandar 500");
        ver(2, "Vira decisão e teste: um limite por conta e por hora, e um teste que passa do limite.", "engraçadinho", "mandar 500", "limite por conta e hora", "passar do limite");
        ver(1, "Agora, o ex-namorado quer saber a que horas a Lia manda recado. Não há defeito nenhum aqui.", "ex-namorado", "ver o horário dela");
        ver(2, "Nenhuma ferramenta acha esse caso: é preciso pensar em pessoas. A decisão é não mostrar a hora.", "ex-namorado", "ver o horário dela", "não mostrar a hora", "procurar na resposta");
      },
    },
  });
})();
