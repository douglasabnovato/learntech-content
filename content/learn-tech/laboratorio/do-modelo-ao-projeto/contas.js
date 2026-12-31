// O empréstimo mensagem por mensagem, a ordem que evita o sumiço e o cruzamento do modelo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const LUGARES = { Página: [42, 66], Casa: [140, 66], Empréstimo: [262, 22], Lote: [262, 110] };
  class Lote {
    constructor(nome, estado, pacotes) { Object.assign(this, { nome, estado, pacotes }); }
    podeSair(n) { return this.estado === "disponível" && n <= this.pacotes; }
    retirar(n) { if (!this.podeSair(n)) throw new Error("lote não pode sair"); this.pacotes -= n; }
  }
  const pedido = (titulo, codigo, juntos, textos) => ({
    titulo,
    codigo,
    rodar(foto) {
      const L1 = new Lote("L1, feijão", "disponível", 10), L2 = new Lote("L2, milho", "em teste", 4), marcas = {};
      let k = 0, resposta = "…";
      const ver = (linha) => foto(linha, textos[k++], [{ nome: "Os lotes do pedido", itens: [L1, L2].map((l) => item(l.nome, `${l.pacotes} pac.`, marcas[l.nome] ?? "")) }], [conta("Empréstimo", resposta), conta("Pacotes de feijão", L1.pacotes)]);
      ver(0);
      if (juntos) {
        marcas[L1.nome] = L1.podeSair(1) ? "pronto" : "marcado";
        ver(0);
        marcas[L2.nome] = L2.podeSair(1) ? "pronto" : "marcado";
        ver(1);
        resposta = "recusado";
        ver(1);
      } else {
        marcas[L1.nome] = "atual";
        L1.retirar(1);
        ver(1);
        marcas[L1.nome] = "";
        marcas[L2.nome] = "marcado";
        try { L2.retirar(1); } catch { resposta = "recusado"; }
        ver(0);
        marcas[L1.nome] = "marcado";
        ver(2);
      }
    },
  });
  return motor({
    mensagens: {
      titulo: "Quem chama quem",
      codigo: ["emprestar(socio, itens, hoje)", "atrasado(hoje), em cada empréstimo", "a soma vai de 1 a 3?", "podeSair(…), em cada item", "retirar(…), em cada item", "cria o empréstimo", "devolve o empréstimo"],
      rodar(foto) {
        const falaram = [];
        const ver = (linha, texto, de, para, estados) => {
          const d = mapa(LUGARES, [["Página", "Casa"], ["Casa", "Empréstimo"], ["Casa", "Lote"]], 134, estados, (a, b) => ((a === de && b === para) || (a === para && b === de) ? "usada" : ""));
          foto(linha, texto, [], [conta("Mensagens", falaram.push(linha))], { ...d, descricao: `Página fala com Casa, e Casa fala com Empréstimo e com Lote. Agora: ${de === para ? `${de}, sozinha` : `de ${de} para ${para}`}.` });
        };
        ver(0, "A página só repassa o pedido: Rute quer 1 pacote de feijão.", "Página", "Casa", { Casa: "atual", Página: "pronto" });
        ver(1, "R1. Cada empréstimo sabe o dia, o prazo e o que já voltou. Ele responde.", "Casa", "Empréstimo", { Empréstimo: "atual", Casa: "pronto" });
        ver(2, "R2. O empréstimo novo ainda não existe. Quem soma é a própria Casa.", "Casa", "Casa", { Casa: "atual" });
        ver(3, "R3. O lote tem o estado, a validade e a quantidade. A Casa pergunta a todos.", "Casa", "Lote", { Lote: "atual", Casa: "pronto" });
        ver(4, "Só agora se retira. O número de pacotes muda dentro do lote.", "Casa", "Lote", { Lote: "atual", Casa: "pronto" });
        ver(5, "R4. Nasce o empréstimo, que sabe calcular o dobro.", "Casa", "Empréstimo", { Empréstimo: "atual", Casa: "pronto" });
        ver(6, "A resposta volta: deve 2. A página mostra, e não calcula nada.", "Casa", "Página", { Página: "atual", Casa: "pronto" });
      },
    },
    todos: pedido("Pergunte a todos primeiro", ["pergunte a cada lote", "algum não pode: pare aqui", "retire de cada um"], true, ["O pedido: 1 de feijão, que tem, e 1 de milho, que ainda está em teste.", "O feijão pode sair. Ainda não retire.", "O milho não pode: falta o teste.", "Recusado, e o feijão continua com 10. Nada foi baixado."]),
    cedo: pedido("Retire logo em seguida", ["pergunte a um lote", "pode: retire já", "o que sobrou do pedido?"], false, ["O mesmo pedido, com a ordem trocada.", "O feijão pode, e já saiu 1: ficaram 9.", "O milho não pode. O pedido para no meio.", "Não há empréstimo, e o feijão tem 9. Um pacote sumiu do registro."]),
    cruzar: {
      titulo: "Cruzar o modelo",
      codigo: ["cada regra está em algum caso?", "cada operação é chamada?", "leve os achados a quem pediu"],
      rodar(foto) {
        const CASOS = { Emprestar: ["R1", "R2", "R3"], Devolver: ["R4", "R5"], Testar: ["R3"] }, REGRAS = ["R1", "R2", "R3", "R4", "R5", "R6"];
        const OPS = ["emprestar", "devolver", "atrasado", "receber", "testar", "podeSair", "retirar", "descartar"], CHAMADAS = OPS.slice(0, 7);
        const cobertas = [];
        const ver = (linha, texto, agora, regrasFim, opsFim) => foto(linha, texto, [
          { nome: "Regras", itens: REGRAS.map((r) => item(r, "", agora.includes(r) ? "atual" : cobertas.includes(r) ? "pronto" : regrasFim ? "marcado" : "")) },
          { nome: "Operações", itens: OPS.map((o) => item(o, "", !opsFim ? "" : CHAMADAS.includes(o) ? "pronto" : "marcado")) },
        ], [conta("Achados", (regrasFim ? REGRAS.filter((r) => !cobertas.includes(r)).length : 0) + (opsFim ? OPS.length - CHAMADAS.length : 0))]);
        ver(0, "Seis regras e oito operações. O programa risca as que alguém usa.", []);
        const FALAS = { Emprestar: "Emprestar sementes cuida de R1, R2 e R3.", Devolver: "Devolver sementes cuida de R4 e R5.", Testar: "Testar um lote também usa a R3." };
        for (const c of Object.keys(CASOS)) { ver(0, FALAS[c], CASOS[c]); cobertas.push(...CASOS[c]); }
        ver(0, "Sobrou a R6, o aviso. Todos leram a regra, e ninguém desenhou quem avisa.", [], true);
        ver(1, "Sete operações são chamadas. Descartar existe, e ninguém a chama.", [], true, true);
        ver(2, "A R6 era um esquecimento. Descartar era uma pergunta boa. Só uma pessoa sabe a diferença.", [], true, true);
      },
    },
    rute: {
      titulo: "A história de Rute",
      codigo: ["alguma devolução atrasada?", "o lote pode sair?", "leva: deve o dobro", "devolve: a dívida cai"],
      rodar(foto) {
        const feijao = new Lote("feijão", "disponível", 10), milho = new Lote("milho", "em teste", 4), emprestimos = [];
        const deve = () => emprestimos.reduce((s, e) => s + e.deve, 0);
        const ver = (linha, texto, hoje, resposta) => foto(linha, texto, [{ nome: "Empréstimos de Rute", itens: emprestimos.map((e) => item(`dia ${e.dia}`, e.deve ? `deve ${e.deve}` : "devolvido", !e.deve ? "pronto" : hoje > e.dia + 240 ? "marcado" : e.dia === hoje && resposta === "leva" ? "atual" : "")) }], [conta("Hoje", `dia ${hoje}`), conta("Resposta", resposta), conta("Rute deve", deve())]);
        const pede = (lote, n, hoje, texto) => {
          if (emprestimos.some((e) => e.deve && hoje > e.dia + 240)) return ver(0, texto, hoje, "há atraso");
          if (!lote.podeSair(n)) return ver(1, texto, hoje, "lote não sai");
          lote.retirar(n);
          emprestimos.push({ dia: hoje, deve: 2 * n });
          return ver(2, texto, hoje, "leva");
        };
        pede(feijao, 2, 40, "Rute leva 2 de feijão. Deve 4, até o dia 280.");
        pede(milho, 1, 100, "Pede 1 de milho, que ainda está em teste.");
        pede(feijao, 1, 100, "Leva 1 de feijão. Deve, mas está no prazo: a R1 deixa.");
        pede(feijao, 1, 280, "É o último dia do primeiro prazo. Ainda pode levar.");
        pede(feijao, 1, 281, "Um dia depois, o primeiro empréstimo está atrasado.");
        emprestimos[0].deve = 0;
        ver(3, "Devolve os 4 do primeiro. Nasce um lote novo, em teste.", 281, "recebido");
        pede(feijao, 1, 281, "No mesmo dia, sem atraso, leva de novo.");
      },
    },
  });
})();
