// Duas pessoas no mesmo estoque, com e sem tranca, e uma sala com três vagas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const estoque = (titulo, ordem, textos, tranca = false) => ({
    titulo,
    codigo: tranca ? ["feche a tranca", "leia o estoque", "calcule", "grave", "abra a tranca"] : ["leia o estoque", "calcule", "grave"],
    rodar(foto) {
      const MUDA = { Ana: 5, Beto: -3 }, tem = {}, fez = { Ana: 0, Beto: 0 };
      let guardado = 10, dono = "", k = 0, parado = "";
      const ver = (linha, quem, espera = parado) => foto(linha, textos[k++], [
        { nome: "O que cada um tem na mão", itens: Object.keys(MUDA).map((p) => item(p, espera === p ? "espera" : p in tem ? String(tem[p]) : "nada", espera === p ? "marcado" : p === quem ? "atual" : "")) },
        ...(tranca ? [{ nome: "A tranca", itens: [item(dono ? `com ${dono}` : "aberta", "", dono ? "pronto" : "")] }] : []),
      ], [conta("Estoque", guardado), conta("O certo", 12)]);
      ver(0, "");
      for (const quem of ordem) {
        if (quem.endsWith("?")) { parado = quem.slice(0, -1); ver(0, ""); continue; }
        if (quem === parado) parado = "";
        const passo = fez[quem]++, acao = tranca ? ["fecha", "lê", "calcula", "grava", "abre"][passo] : ["lê", "calcula", "grava"][passo];
        if (acao === "fecha") { if (dono) throw new Error("dois dentro"); dono = quem; }
        if (acao === "lê") tem[quem] = guardado;
        if (acao === "calcula") tem[quem] += MUDA[quem];
        if (acao === "grava") guardado = tem[quem];
        if (acao === "abre") dono = "";
        ver(passo, quem);
      }
    },
  });
  return motor({
    corrida: estoque("A entrada que sumiu", ["Ana", "Beto", "Ana", "Beto", "Ana", "Beto"], ["São 10 cadeiras. Ana vai registrar mais 5, e Beto, menos 3.", "Ana lê 10.", "Beto lê também, antes de Ana gravar: 10.", "Ana calcula 15.", "Beto calcula 7, a partir de um número velho.", "Ana grava 15. Por um instante, parece certo.", "Beto grava 7 por cima. As 5 cadeiras sumiram, e ninguém errou a conta."]),
    tranca: estoque("Com a tranca", ["Ana", "Beto?", "Ana", "Ana", "Ana", "Ana", "Beto", "Beto", "Beto", "Beto", "Beto"], ["Os mesmos dois registros. Agora há uma tranca.", "Ana chegou primeiro e fechou.", "Beto quer entrar e espera. Ele ainda não leu nada.", "Ana lê 10.", "Calcula 15.", "Grava 15.", "Ana abre a tranca.", "Só agora Beto entra e fecha.", "Beto lê 15, o número novo.", "Calcula 12.", "Grava 12, o certo.", "Beto abre a tranca. Quem chegar depois encontra tudo pronto."], true),
    vagas: {
      titulo: "O semáforo conta vagas",
      codigo: ["há vaga: tire uma e entre", "não há: espere na fila", "saiu: chame o primeiro da fila", "sem fila: devolva a vaga"],
      rodar(foto) {
        let vagas = 3;
        const dentro = [], fila = [];
        const ver = (linha, texto, quem = "") => foto(linha, texto, [{ nome: "Na sala", itens: dentro.map((n) => item(n, "", n === quem ? "atual" : "pronto")) }, { nome: "Na fila", itens: fila.map((n) => item(n, "", "marcado")) }], [conta("Vagas", vagas)]);
        const entra = (n) => { if (vagas > 0) { vagas--; dentro.push(n); return 0; } fila.push(n); return 1; };
        const sai = (n) => { dentro.splice(dentro.indexOf(n), 1); const p = fila.shift(); if (p) { dentro.push(p); return 2; } vagas++; return 3; };
        ver(0, "A sala tem três computadores. Cinco alunos vão chegar.");
        for (const [n, t] of [["Ana", "Ana entra. Sobram duas vagas."], ["Beto", "Beto entra. Sobra uma."], ["Caio", "Caio entra. Acabaram as vagas."], ["Duda", "Duda espera na fila."], ["Eva", "Eva espera atrás de Duda."]]) ver(entra(n), t, n);
        ver(sai("Beto"), "Beto saiu, e Duda entrou no lugar. O número de vagas continua zero.", "Duda");
        ver(sai("Ana"), "Ana saiu, e Eva entrou.", "Eva");
        ver(sai("Caio"), "Caio saiu, e não há ninguém na fila. Agora, sim, sobra uma vaga.");
      },
    },
  });
})();
