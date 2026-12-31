// A regra dos 100%, nomes de coisas prontas, a estimativa de três pontos e a folga escondida. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  return motor({
    cem: {
      titulo: "Falta algo? Sobra algo?",
      codigo: ["leia só os filhos de um pai", "juntos, são tudo o que ele é?", "algum deles está no \"o que não é\"?"],
      rodar(foto) {
        const TUDO = ["mesas montadas", "pátio limpo"];
        const ver = (linha, texto, filhos, sabe = true) => { const sobra = filhos.filter((f) => !TUDO.includes(f)); foto(linha, texto, [{ nome: "Filhos de: 1.4 O dia", itens: filhos.map((f) => item(f, "", !sabe ? "" : sobra.includes(f) ? "marcado" : "pronto")) }], [conta("Faltam", sabe ? TUDO.filter((f) => !filhos.includes(f)).length : "…"), conta("Sobram", sabe ? sobra.length : "…")]); };
        ver(undefined, "A feira é numa tarde, e o termo diz: sem som, e pátio limpo às 19h. Os filhos estão certos?", ["mesas montadas", "som ao vivo"], false);
        ver(2, "Sobra o som: estava no que a feira não é.", ["mesas montadas", "som ao vivo"]);
        ver(1, "Sem o som, ainda falta um. Ninguém ficou com a limpeza.", ["mesas montadas"]);
        ver(1, "Agora os filhos são tudo o que o pai é, e nada além.", TUDO);
      },
    },
    nomes: {
      titulo: "Dá para dizer pronto?",
      codigo: ["o nome é uma coisa que se aponta?", "não: troque por uma"],
      rodar(foto) {
        const N = [["mexer no cartaz", "cartaz impresso"], ["pesquisar", "três orçamentos comparados"], ["ver a escola", "autorização assinada"]];
        const ver = (linha, texto, ate, sabe = true) => foto(linha, texto, [{ nome: "Pacotes", itens: N.map(([ruim, bom], i) => (i < ate ? item(bom, "", "pronto") : item(ruim, "", sabe && i === ate ? "marcado" : ""))) }], [conta("Dá para dizer pronto", sabe ? `${ate} de ${N.length}` : "…")]);
        ver(0, "Três pacotes. De qual deles alguém pode dizer que acabou?", 0, false);
        ver(0, "De nenhum. Mexer no cartaz pode durar para sempre.", 0);
        ver(1, "Cartaz impresso: está na mão ou não está.", 1);
        ver(1, "Pesquisar acaba quando? Com três orçamentos comparados.", 2);
        ver(1, "E ver a escola virou um papel com assinatura.", 3);
      },
    },
    pontos: {
      titulo: "Estique o caso ruim",
      codigo: ["estimativa = (bom + 4 × provável + ruim) ÷ 6"],
      rodar(foto) {
        const conta3 = (b, p, r) => (b + 4 * p + r) / 6;
        const ver = (linha, texto, b, p, r, mudou = "", sabe = true) => foto(linha, texto, [{ nome: "A autorização, em dias", itens: [["bom", b], ["provável", p], ["ruim", r]].map(([n, v]) => item(n, `${v}`, n === mudou ? "atual" : "")) }], [conta("Estimativa", sabe ? `${br(conta3(b, p, r))} dias` : "…")]);
        ver(undefined, "Bom, 2 dias; provável, 4; ruim, 12. A estimativa fica em 4, abaixo ou acima?", 2, 4, 12, "", false);
        ver(0, "Fica em 5, acima: o azar vai mais longe que a sorte.", 2, 4, 12);
        ver(0, "Se o ruim fosse 6, tão longe quanto o bom, daria o provável: 4.", 2, 4, 6, "ruim");
        ver(0, "Se o ruim for 24, sobe para 7. O provável não mudou.", 2, 4, 24, "ruim");
      },
    },
    folga: {
      titulo: "O diazinho de cada um",
      codigo: ["some as folgas escondidas", "tire das tarefas", "ponha uma reserva só, no fim, com dono"],
      rodar(foto) {
        const T = 7;
        const ver = (linha, texto, cada, reserva, sabe = true) => foto(linha, texto, [{ nome: "Folga em cada tarefa, em dias", itens: Array.from({ length: T }, (_, i) => item("ABCDEFG"[i], !sabe ? "?" : `${cada}`, sabe && cada ? "marcado" : "")) }, { nome: "Reserva do projeto", itens: [item("no fim", `${reserva} dias`, reserva ? "pronto" : "")] }], [conta("Escondida", sabe ? `${T * cada} dias` : "…"), conta("À vista", `${reserva} dias`)]);
        ver(undefined, "Sete tarefas, sete donos. Cada um guardou um pouco, e ninguém contou. Quanto há?", 2, 0, false);
        ver(0, "Dois dias em cada uma: 14. Ninguém pode usar onde precisa.", 2, 0);
        ver(1, "Tire das tarefas: as estimativas ficam honestas, e o plano, sem rede.", 0, 0);
        ver(2, "Com 5 dias no fim, à vista de todos, qualquer tarefa pode pedir.", 0, 5);
      },
    },
  });
})();
