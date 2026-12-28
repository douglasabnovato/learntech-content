// A vida de um lote, o vencimento que não é estado e a regra que o desenho não conta. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const LUGARES = { "em teste": [60, 26], disponível: [240, 26], reprovado: [60, 106], esgotado: [240, 106] };
  const SETAS = [["em teste", "disponível"], ["em teste", "reprovado"], ["disponível", "esgotado"]];
  class Lote {
    estado = "em teste";
    constructor(pacotes, vence) { this.pacotes = pacotes; this.vence = vence; }
    testar(germinacao) {
      if (this.estado !== "em teste") return "recusado";
      this.estado = germinacao >= 60 ? "disponível" : "reprovado";
      return this.estado;
    }
    podeSair(quantos, hoje) { return this.estado === "disponível" && hoje <= this.vence && quantos <= this.pacotes; }
    retirar(quantos, hoje) {
      if (!this.podeSair(quantos, hoje)) return "recusado";
      this.pacotes -= quantos;
      if (this.pacotes === 0) this.estado = "esgotado";
      return "saiu";
    }
  }
  const desenho = (lote, de = "", recusou = false) => {
    const d = mapa(LUGARES, SETAS, 132, { ...(de && de !== lote.estado ? { [de]: "pronto" } : {}), [lote.estado]: recusou ? "marcado" : "atual" }, (a, b) => (a === de && b === lote.estado ? "usada" : ""), () => "", true);
    return { ...d, descricao: `Estados de um lote: de em teste para disponível ou reprovado; de disponível para esgotado. Agora: ${lote.estado}.` };
  };
  const CODIGO = ["testar: 60 ou mais é disponível", "testar: menos de 60 é reprovado", "retirar: só de lote disponível", "retirar o último: esgotado"];
  return motor({
    vida: {
      titulo: "A vida de um lote",
      codigo: CODIGO,
      rodar(foto) {
        const l = new Lote(3, 900);
        const ver = (linha, texto, resposta, de = "") => foto(linha, texto, [], [conta("Pacotes", l.pacotes), conta("Resposta", resposta)], desenho(l, de, resposta === "recusado"));
        ver(0, "Chegaram 3 pacotes de feijão. Todo lote nasce em teste.", "…");
        ver(2, "Alguém pede 1 pacote antes do teste. Não há seta para isso.", l.retirar(1, 100));
        ver(0, "Germinaram 72 de cada 100. O lote passa a disponível.", (l.testar(72), "testado"), "em teste");
        ver(2, "Saíram 2, e sobrou 1. O lote continua disponível.", l.retirar(2, 100));
        ver(3, "Saiu o último pacote. O estado muda sozinho, dentro de retirar.", l.retirar(1, 100), "disponível");
        ver(2, "Pedem mais um. Esgotado não tem seta de saída.", l.retirar(1, 100));
      },
    },
    limite: {
      titulo: "Germinou 59",
      codigo: CODIGO,
      rodar(foto) {
        const l = new Lote(4, 900);
        const ver = (linha, texto, resposta, de = "") => foto(linha, texto, [], [conta("Pacotes", l.pacotes), conta("Resposta", resposta)], desenho(l, de, resposta === "recusado"));
        ver(0, "Um lote de milho, com 4 pacotes. A regra R3 pede 60% ou mais.", "…");
        ver(1, "Germinaram 59 de cada 100. Falta um ponto, e a regra é clara: reprovado.", (l.testar(59), "testado"), "em teste");
        ver(2, "Os 4 pacotes existem, mas nenhum pode sair.", l.retirar(1, 100));
        ver(0, "Querem testar de novo. O desenho não tem essa seta: é uma pergunta para a horta.", l.testar(70) === "recusado" ? "recusado" : "testado");
      },
    },
    vencido: {
      titulo: "Vencido não é estado",
      codigo: ["o lote está disponível?", "hoje passou da validade?", "há pacotes que bastem?"],
      rodar(foto) {
        const l = new Lote(5, 300);
        l.testar(80);
        const ver = (linha, texto, hoje) => foto(linha, texto, [], [conta("Hoje", `dia ${hoje}`), conta("Pode sair 1?", l.podeSair(1, hoje) ? "sim" : "não")], desenho(l, "", !l.podeSair(1, hoje)));
        ver(0, "Um lote disponível, com 5 pacotes, que vale até o dia 300.", 299);
        ver(1, "É o último dia de validade. Ainda pode sair.", 300);
        ver(1, "O dia virou. Ninguém mexeu no lote: o estado é o mesmo, e a resposta mudou.", 301);
        ver(1, "Vencido é uma conta feita na hora. Se fosse estado, alguém teria de mudá-lo de madrugada.", 302);
      },
    },
    regra: {
      titulo: "2 itens, 4 pacotes",
      codigo: ["desenho: de 1 a 3 itens", "regra R2: de 1 a 3 pacotes", "vale o pedido que passa nos dois"],
      rodar(foto) {
        const ver = (linha, texto, itens) => {
          const pacotes = itens.reduce((s, [, n]) => s + n, 0), d = itens.length >= 1 && itens.length <= 3, r = pacotes >= 1 && pacotes <= 3;
          foto(linha, texto, [{ nome: "Itens do pedido", itens: itens.map(([nome, n], i) => item(nome, `${n} pac.`, d && r ? "pronto" : i === itens.length - 1 ? "marcado" : "")) }], [conta("Itens", `${itens.length}, ${d ? "aceito" : "recusado"}`), conta("Pacotes", `${pacotes}, ${r ? "aceito" : "recusado"}`)]);
        };
        ver(0, "Um item, com 2 pacotes. Passa nos dois.", [["feijão", 2]]);
        ver(1, "Mais um item, com 2. São 2 itens, e o desenho aceita. São 4 pacotes, e a regra recusa.", [["feijão", 2], ["milho", 2]]);
        ver(2, "Com 1 pacote de milho, passa nos dois.", [["feijão", 2], ["milho", 1]]);
        ver(2, "Três itens de 1 também passam: é o máximo dos dois lados.", [["feijão", 1], ["milho", 1], ["couve", 1]]);
        ver(0, "O quarto item estoura os dois. Escreva R2 numa nota ao lado do desenho.", [["feijão", 1], ["milho", 1], ["couve", 1], ["alface", 1]]);
      },
    },
  });
})();
