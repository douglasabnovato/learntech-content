// Fichas que andam pelas três versões da devolução: a que trava, a que paga duas vezes e a certa. E os tempos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // A barra que fecha tem uma vaga para cada caminho.
  const ESPERA = ["espera: conferência", "espera: cálculo"];
  const rodada = (foto, lugares) => {
    const fichas = {};
    let pagos = 0;
    const ver = (linha, texto, marca = "atual") => foto(linha, texto, [{ nome: "Fichas em cada lugar", itens: lugares.map((l) => item(l, `${fichas[l] ?? 0}`, fichas[l] ? marca : "")) }], [conta("Fichas na mesa", Object.values(fichas).reduce((a, b) => a + b, 0)), conta("Vezes que se paga", pagos)]);
    const tira = (l) => { if (!fichas[l]) throw new Error(`sem ficha em ${l}`); fichas[l]--; };
    const poe = (l) => { fichas[l] = (fichas[l] ?? 0) + 1; };
    return {
      ver,
      poe,
      anda: (de, ...para) => { tira(de); para.forEach(poe); },
      some: (de) => tira(de),
      // A barra só passa com uma ficha de cada caminho.
      barra: (para) => { if (!ESPERA.every((l) => fichas[l])) return false; ESPERA.forEach(tira); poe(para); return true; },
      paga: () => { tira("pagar"); pagos++; },
    };
  };
  return motor({
    trava: {
      titulo: "Versão 1: a que trava",
      codigo: ["a barra abre: uma ficha em cada caminho", "com defeito: revisar, e acaba ali", "a barra que fecha espera as duas"],
      rodar(foto) {
        const r = rodada(foto, ["conferir", "calcular", "revisar", ...ESPERA, "pagar"]);
        r.poe("conferir");
        r.poe("calcular");
        r.ver(0, "Devolver acabou, e a barra copiou a ficha. A bicicleta tem defeito. O que vai acontecer?");
        r.anda("calcular", "espera: cálculo");
        r.ver(2, "O cálculo terminou. A ficha dele chega à barra e espera a outra.");
        r.anda("conferir", "revisar");
        r.ver(1, "Conferir achou o defeito: a outra ficha vai para revisar.");
        r.some("revisar");
        r.ver(1, "Revisar terminou, e esse caminho acaba ali. A ficha sumiu.");
        r.ver(r.barra("pagar") ? 0 : 2, "A barra ainda espera. Não vem ninguém, e pagar nunca abre.", "marcado");
      },
    },
    repete: {
      titulo: "Versão 2: a que paga duas vezes",
      codigo: ["a barra abre: uma ficha em cada caminho", "o losango passa qualquer ficha", "cada ficha que passa faz pagar"],
      rodar(foto) {
        const r = rodada(foto, ["conferir", "calcular", "losango", "pagar"]);
        r.poe("conferir");
        r.poe("calcular");
        r.ver(0, "Trocaram a barra que fecha por um losango. Quantas vezes se vai pagar?");
        r.anda("calcular", "losango");
        r.anda("losango", "pagar");
        r.ver(1, "O cálculo terminou. O losango não espera: a ficha já está em pagar.");
        r.paga();
        r.ver(2, "Pagou uma vez. E ainda há uma ficha em conferir.");
        r.anda("conferir", "losango");
        r.anda("losango", "pagar");
        r.ver(1, "Conferir terminou, e a segunda ficha passa também.");
        r.paga();
        r.ver(2, "Pagou de novo. O cliente foi cobrado duas vezes.");
      },
    },
    certa: {
      titulo: "Versão 3: a certa",
      codigo: ["a barra abre: uma ficha em cada caminho", "com defeito ou sem, os caminhos se juntam", "a barra que fecha espera as duas"],
      rodar(foto) {
        const r = rodada(foto, ["conferir", "calcular", "revisar", ...ESPERA, "pagar"]);
        r.poe("conferir");
        r.poe("calcular");
        r.ver(0, "De novo com defeito. Agora revisar volta ao caminho, antes da barra. Vai travar?");
        r.anda("calcular", "espera: cálculo");
        r.anda("conferir", "revisar");
        r.ver(1, "O cálculo já espera. A outra ficha está em revisar.");
        r.anda("revisar", "espera: conferência");
        r.ver(1, "Revisar terminou, e a ficha volta ao caminho. Chegou a que faltava.");
        r.barra("pagar");
        r.ver(2, "Com uma de cada caminho, a barra passa: duas fichas viram uma.");
        r.paga();
        r.ver(2, "Pagou uma vez só, e não sobrou ficha na mesa.");
      },
    },
    tempos: {
      titulo: "Quem manda no tempo",
      codigo: ["trecho paralelo = o mais demorado", "total = trecho + pagar"],
      rodar(foto) {
        const PAGAR = 2;
        const br = (n) => n.toLocaleString("pt-BR");
        const ver = (linha, texto, conferir, calcular, revisar, sabe = true) => { const a = conferir + revisar; const trecho = Math.max(a, calcular); foto(linha, texto, [{ nome: "Caminhos, em minutos", itens: [item(revisar ? "conferir e revisar" : "conferir", br(a), sabe && a === trecho ? "pronto" : ""), item("calcular", br(calcular), sabe && calcular === trecho ? "pronto" : "")] }], [conta("Trecho paralelo", sabe ? `${br(trecho)} min` : "…"), conta("Total", sabe ? `${br(trecho + PAGAR)} min` : "…")]); };
        ver(0, "Conferir leva 10 minutos; calcular, 1; pagar, 2. Quanto ao todo?", 10, 1, 0, false);
        ver(1, "São 12: o cálculo corre junto e não soma.", 10, 1, 0);
        ver(0, "E com o cálculo duas vezes mais rápido? Os mesmos 12.", 10, 0.5, 0);
        ver(0, "Conferir em 5 minutos: aí sim, 7. Mexa no mais demorado.", 5, 1, 0);
        ver(1, "Com defeito, revisar soma 15 ao caminho: 27. O cliente deve esperar? A loja decide.", 10, 1, 15);
      },
    },
  });
})();
