// Religar por dependência, com uma ou duas pessoas e com reserva. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const h = (n) => `${String(n).replace(".", ",")} h`;
  const religa = (titulo, ordem, servidor, abertura, textos) => ({
    titulo,
    codigo: ["o que ele precisa já voltou?", "ligue e some as horas", "passou do limite?"],
    rodar(foto) {
      const H = { internet: 1, servidor, banco: 1, fichas: 0.5, agenda: 0.5, cobrança: 1 }, G = { fichas: 1, agenda: 4, cobrança: 24 }, P = { banco: ["servidor"], fichas: ["banco"], agenda: ["banco", "internet"], cobrança: ["banco", "internet"] };
      const fim = {}, livre = ordem.map(() => 0);
      const agendaDe = []; const filas = ordem.map((f) => [...f]);
      while (filas.some((f) => f.length)) {
        let andou = false;
        filas.forEach((f, k) => { const s = f[0]; if (!s || !(P[s] || []).every((x) => x in fim)) return; const ini = Math.max(livre[k], ...(P[s] || []).map((x) => fim[x])); fim[s] = ini + H[s]; livre[k] = fim[s]; agendaDe.push(s); f.shift(); andou = true; });
        if (!andou) throw new Error("ordem impossível");
      }
      const todos = [...agendaDe].sort((a, b) => fim[a] - fim[b] || (G[a] || 0) - (G[b] || 0));
      const tarde = (s) => G[s] && fim[s] > G[s];
      const ver = (l, t, k) => foto(l, t, [{ nome: "Já voltou", itens: todos.slice(0, k + 1).map((s, i) => item(s, tarde(s) ? `${h(fim[s])}, tarde` : `em ${h(fim[s])}`, tarde(s) ? "marcado" : i === k ? "atual" : "pronto")) }, { nome: "Ainda parado", itens: todos.slice(k + 1).map((s) => item(s, `leva ${h(H[s])}${G[s] ? `, grave em ${h(G[s])}` : ""}`)) }], [conta("Relógio", k < 0 ? "0 h" : h(fim[todos[k]])), conta("Fora do prazo", k < 0 ? 0 : todos.slice(0, k + 1).filter(tarde).length)]);
      ver(0, abertura, -1);
      todos.forEach((s, k) => ver(G[s] ? 2 : 1, textos[s], k));
    },
  });
  return motor({
    uma: religa("Uma pessoa", [["servidor", "banco", "fichas", "internet", "agenda", "cobrança"]], 2, "Tudo parou. As fichas são as mais urgentes, mas precisam do banco, que precisa do servidor.", { servidor: "O servidor vem primeiro, porque o resto depende dele. Leva 2 horas.", banco: "O banco leva mais 1 hora.", fichas: "As fichas voltam em 3,5 horas. O grave começava em 1: não deu tempo.", internet: "A agenda também precisa da internet: mais 1 hora.", agenda: "A agenda volta em 5 horas. O limite era 4.", cobrança: "A cobrança volta em 6 horas, bem antes de 24." }),
    duas: religa("Duas pessoas", [["servidor", "banco", "fichas"], ["internet", "agenda", "cobrança"]], 2, "Agora são duas pessoas. Uma cuida do servidor, e a outra, da internet.", { internet: "A internet volta em 1 hora, enquanto o servidor ainda liga.", servidor: "O servidor volta em 2 horas, como antes.", banco: "O banco volta em 3 horas.", fichas: "As fichas voltam em 3,5 horas, iguais. Mais gente não encurta uma corrente.", agenda: "A agenda volta junto, em 3,5 horas. Agora deu tempo.", cobrança: "A cobrança volta em 4,5 horas." }),
    reserva: religa("Com uma reserva", [["servidor", "banco", "fichas", "internet", "agenda", "cobrança"]], 0.25, "Uma pessoa só, e uma máquina de reserva já pronta no lugar do servidor.", { servidor: "A reserva entra em 15 minutos: 0,25 hora.", banco: "O banco ainda leva 1 hora. No caminho das fichas, agora é ele que mais demora.", fichas: "As fichas voltam em 1,75 hora. Melhor, e ainda passa de 1.", internet: "A internet leva mais 1 hora.", agenda: "A agenda volta em 3,25 horas, dentro do limite.", cobrança: "A cobrança volta em 4,25 horas." }),
    folha: {
      titulo: "A folha na parede",
      codigo: ["quem trava o atendimento?", "dá para trabalhar sem ele?", "trabalhe assim até voltar"],
      rodar(foto) {
        const ver = (l, t, a, r) => foto(l, t, [{ nome: "O atendimento", itens: a }], [conta("Atende sem sistema?", r)]);
        ver(0, "Um cachorro chega mal. A dose está nas fichas, e elas só voltam em 3,5 horas.", [item("dose no sistema", "parado", "marcado")], "…");
        ver(1, "Na parede há uma tabela de doses impressa. Ela é trocada sempre que uma dose muda.", [item("dose no sistema", "parado", "marcado"), item("tabela de papel", "em dia", "atual")], "sim");
        ver(2, "A clínica atende e anota em papel. O sistema volta quando voltar. Custou uma folha.", [item("dose no sistema", "parado", "marcado"), item("tabela de papel", "em uso", "pronto"), item("ficha de papel", "em uso", "pronto")], "sim");
      },
    },
  });
})();
