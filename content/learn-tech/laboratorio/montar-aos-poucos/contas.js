// A reserva montada por partes, a cópia rasa e a funda, e o livro único. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PRECISA = ["criança", "brinquedo", "dia"];
  const reserva = (titulo, passos) => ({
    titulo,
    codigo: ["comece a reserva", "diga uma parte, com o nome dela", "pronta: confira tudo junto"],
    rodar(foto) {
      const dados = { sacola: "não" };
      const ver = (linha, texto, nova, estado) => foto(linha, texto, [{ nome: "A reserva", itens: [...PRECISA, "sacola"].map((c) => item(c, dados[c] ?? "?", estado?.(c) ?? (c === nova ? "atual" : ""))) }], [conta("Partes que faltam", PRECISA.filter((c) => !dados[c]).length), conta("Reserva", linha < 2 ? "em montagem" : PRECISA.every((c) => dados[c]) ? "pronta" : "recusada")]);
      ver(0, "A sacola já vem com um valor: não. As outras três são obrigatórias.");
      for (const [c, v, texto] of passos) { dados[c] = v; ver(1, texto, c); }
      const falta = PRECISA.filter((c) => !dados[c]);
      if (falta.length) ver(2, `Falta: ${falta.join(" e ")}. Nenhuma reserva sai pela metade.`, "", (c) => (falta.includes(c) ? "marcado" : ""));
      else ver(2, "Nada falta. A reserva sai pronta e não muda mais.", "", () => "pronto");
    },
  });
  const copia = (titulo, funda) => ({
    titulo,
    codigo: ["tenha um kit exemplar", funda ? "copie o kit e também a lista de dentro" : "copie só a parte de fora", "ponha balões no kit da Bia", "olhe o exemplar"],
    rodar(foto) {
      const exemplar = { itens: ["toalha", "copos"] };
      let bia = null;
      const ver = (linha, texto) => {
        const estragou = exemplar.itens.includes("balões");
        foto(linha, texto, [
          { nome: "Kit exemplar", itens: exemplar.itens.map((i) => item(i, "", i === "balões" ? "marcado" : linha === 3 && !estragou ? "pronto" : "")) },
          { nome: "Kit da Bia", itens: (bia?.itens ?? ["ainda não existe"]).map((i) => item(i, "", linha === 2 && i === "balões" ? "atual" : "")) },
        ], [conta("Listas na memória", bia && bia.itens !== exemplar.itens ? 2 : 1), conta("Exemplar mudou?", estragou ? "sim" : "não")]);
      };
      ver(0, "O exemplar tem a toalha e os copos. A Bia quer o mesmo, com balões.");
      bia = funda ? { itens: [...exemplar.itens] } : { ...exemplar };
      ver(1, funda ? "Agora são duas listas, com os mesmos itens." : "Parecem dois kits. Por dentro, os dois apontam para a mesma lista.");
      bia.itens.push("balões");
      ver(2, funda ? "Os balões entraram só no kit da Bia." : "Os balões entraram na lista que é dos dois.");
      ver(3, funda ? "O exemplar está inteiro para a próxima festa." : "O exemplar mudou. As próximas festas já nascem com balões.");
    },
  });
  return motor({
    completa: reserva("A reserva da Bia", [["criança", "Bia", "Primeira parte: para quem é."], ["brinquedo", "urso", "Segunda: o brinquedo. A ordem poderia ser outra."], ["dia", "sábado", "Terceira: o dia. Nada falta, mas a conferência vem no fim."], ["sacola", "sim", "A sacola é opcional. Dita pelo nome, ninguém troca com a multa."]]),
    metade: reserva("Pela metade", [["criança", "Bia", "Só disseram para quem é, e já vão pedir a reserva pronta."]]),
    rasa: copia("A cópia rasa", false),
    funda: copia("A cópia funda", true),
    unico: {
      titulo: "Único onde?",
      codigo: ["peça o livro", "não existe: crie", "já existe: entregue o mesmo", "outro servidor: outro programa rodando"],
      rodar(foto) {
        const servidores = [null, null];
        const pegar = (k) => (servidores[k] ??= { linhas: [] });
        const ver = (linha, texto, k, estado) => foto(linha, texto, servidores.map((l, i) => ({ nome: `Servidor ${i + 1}`, itens: l ? (l.linhas.length ? l.linhas : ["livro vazio"]).map((x) => item(x, "", i === k ? estado : "")) : [item("sem livro")] })), [conta("Livros", servidores.filter(Boolean).length)]);
        ver(0, "Ninguém pediu o livro de empréstimos ainda. Ele não existe.", -1, "");
        pegar(0); ver(1, "Primeiro pedido: a classe cria o livro.", 0, "atual");
        pegar(0).linhas.push("urso: Bia"); ver(2, "Segundo pedido: vem o mesmo livro, e a linha fica nele.", 0, "atual");
        pegar(1).linhas.push("urso: Rui"); ver(3, "Outro servidor tem o próprio livro. O urso saiu duas vezes.", 1, "marcado");
      },
    },
  });
})();
