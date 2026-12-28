// Barreira de rede, as peças da cópia e o registro de entradas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PED = [["site", 443], ["banco", 5432], ["impressora nova", 9100]];
  const barreira = (titulo, codigo, passa, textos) => ({
    titulo, codigo,
    rodar(foto) {
      PED.forEach(([, porta], k) => foto(passa(porta) === (codigo[1].includes("passa")) ? 1 : 0, textos[k], [{ nome: "Pedidos vindos da internet", itens: PED.map(([o, p], i) => item(`${o}, porta ${p}`, i <= k ? (passa(p) ? "passa" : "barrado") : "", i === k ? (passa(p) ? "atual" : "marcado") : i < k ? (passa(p) ? "pronto" : "marcado") : "")) }], [conta("Passaram", PED.slice(0, k + 1).filter(([, p]) => passa(p)).length)]));
    },
  });
  const D = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const copia = (titulo, tipo, ruim, textos) => ({
    titulo,
    codigo: tipo === "diferencial" ? ["cada dia copia tudo desde domingo", "para voltar: domingo e a última", "peça estragada? pare"] : ["cada dia copia só o que mudou", "para voltar: domingo e todas", "peça estragada? pare"],
    rodar(foto) {
      const gb = D.map((_, i) => (i === 0 ? 100 : tipo === "diferencial" ? i * 5 : 5)), precisa = tipo === "diferencial" ? [0, 6] : D.map((_, i) => i);
      const quebra = precisa.indexOf(ruim), usa = quebra < 0 ? precisa : precisa.slice(0, quebra);
      const ver = (l, t, est) => foto(l, t, [{ nome: "As cópias da semana", itens: D.map((d, i) => item(d, i === ruim && l > 0 ? "estragada" : `${gb[i]} GB`, est(i))) }], [conta("Espaço", `${gb.reduce((a, b) => a + b, 0)} GB`), conta("Peças para voltar", l === 0 || (l === 1 && ruim !== null) ? "…" : usa.length), conta("Volta até", l === 2 || (l === 1 && ruim === null) ? (quebra < 0 ? "sábado" : { 1: "domingo", 2: "segunda" }[quebra]) : "…")]);
      ver(0, textos[0], (i) => (i === 0 ? "atual" : ""));
      if (ruim === null) ver(1, textos[1], (i) => (precisa.includes(i) ? "pronto" : ""));
      else { ver(1, textos[1], (i) => (i === ruim ? "marcado" : precisa.includes(i) ? "atual" : "")); ver(2, textos[2], (i) => (i === ruim ? "marcado" : usa.includes(i) ? "pronto" : "")); }
    },
  });
  return motor({
    aberta: barreira("Deixar tudo, menos…", ["está na lista proibida (5432)? barre", "não está? passa"], (p) => p !== 5432, ["O site usa a porta 443. Não está na lista proibida: passa.", "O banco de dados está na lista proibida: barrado.", "A impressora nova chegou, e ninguém avisou. Não está na lista: ficou exposta à internet."]),
    fechada: barreira("Barrar tudo, menos…", ["está na lista permitida (443)? passa", "não está? barre"], (p) => p === 443, ["O site está na lista permitida: passa.", "O banco não está na lista: barrado.", "A impressora também não está. Ninguém precisou prever: barrada."]),
    incremental: copia("Incremental", "incremental", null, ["Domingo copia os 100 GB. Nos outros dias, só os 5 GB que mudaram desde a véspera.", "Para voltar ao sábado, é preciso das sete peças, na ordem."]),
    diferencial: copia("Diferencial", "diferencial", null, ["Domingo copia os 100 GB. Cada dia copia de novo tudo o que mudou desde domingo.", "Para voltar ao sábado, bastam duas peças. Em troca, a semana ocupa mais espaço."]),
    estragou: copia("Terça estragou", "incremental", 2, ["A mesma semana, na incremental. São 130 GB, em sete peças.", "O disco quebrou, e a cópia de terça não abre.", "As peças seguintes ficam sem apoio. Com duas peças, volta só até segunda. Por isso se testa a volta."]),
    registro: {
      titulo: "O registro que avisa",
      codigo: ["falhou: some 1 para a pessoa", "acertou com 3 falhas ou mais: avise", "acertou: zere a contagem"],
      rodar(foto) {
        const E = [["08:03", "nair", 0, "Nair errou a senha uma vez."], ["08:03", "nair", 1, "Acertou em seguida. É normal: a contagem volta a zero."], ["03:10", "admin", 0, "Na madrugada seguinte, uma falha na conta admin."], ["03:10", "admin", 0, "Segunda falha, no mesmo minuto."], ["03:11", "admin", 0, "Terceira."], ["03:11", "admin", 0, "Quarta. Ainda é só tentativa."], ["03:12", "admin", 1, "Entrou. Quatro falhas e um acerto, às três da manhã: alguém precisa olhar agora."]];
        const f = {}, feitos = [];
        E.forEach(([h, q, ok, t]) => {
          const antes = f[q] ?? 0, avisa = Boolean(ok) && antes >= 3; f[q] = ok ? 0 : antes + 1; feitos.push([h, q, ok, avisa]);
          foto(ok ? (avisa ? 1 : 2) : 0, t, [{ nome: "O registro", itens: feitos.map(([hh, qq, o, a], i) => item(`${hh} ${qq}`, o ? "entrou" : "falhou", a ? "marcado" : i === feitos.length - 1 ? "atual" : "")) }], [conta(`Falhas seguidas de ${q}`, avisa ? antes : f[q]), conta("Aviso", avisa ? "sim" : "não")]);
        });
      },
    },
  });
})();
