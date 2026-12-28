// O sebo: a média de todos e a da estante, e o vazio dentro do NOT IN. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LIVROS = [["Mapas", "viagem", 30], ["Trilhas", "viagem", 50], ["Sopas", "cozinha", 10], ["Pães", "cozinha", 20], ["Doces", "cozinha", 15]];
  const media = (lista) => lista.reduce((s, l) => s + l[2], 0) / lista.length;

  const caros = (titulo, porEstante, fim) => ({
    titulo,
    codigo: porEstante ? ["para cada livro:", "  de dentro: média da estante dele", "  o preço passa dessa média?"] : ["de dentro: média de todos", "para cada livro:", "  o preço passa da média?"],
    rodar(foto) {
      const saiu = [];
      let contas = 0;
      let corte = "-";
      const ver = (linha, texto, i = -1, passou = false) => {
        const usados = (l) => i >= 0 && porEstante && l[1] === LIVROS[i][1];
        foto(linha, texto, [
          { nome: "Livros", itens: LIVROS.map((l, k) => item(l[0], `${l[1]}, ${l[2]}`, k === i ? "atual" : usados(l) ? "marcado" : "")) },
          { nome: "Resposta", itens: saiu.map((l, k) => item(l[0], l[2], passou && k === saiu.length - 1 ? "atual" : "pronto")) },
        ], [conta("Média em uso", corte), conta("Vezes que a média foi pedida", contas)]);
      };
      if (porEstante) ver(0, "“Mais caros que a média da própria estante.” Agora a pergunta de dentro muda a cada livro.");
      else { corte = media(LIVROS); contas = 1; ver(0, `“Mais caros que a média.” A pergunta de dentro roda uma vez: ${LIVROS.map((l) => l[2]).join(" + ")}, dividido por ${LIVROS.length}, dá ${corte}.`); }
      LIVROS.forEach((l, i) => {
        if (porEstante) { corte = media(LIVROS.filter((x) => x[1] === l[1])); contas++; }
        const passa = l[2] > corte;
        if (passa) saiu.push(l);
        ver(2, `${l[0]} custa ${l[2]}. A média ${porEstante ? `de ${l[1]}` : "de todos"} é ${corte}: ${passa ? "entra" : l[2] === corte ? "é igual, e não maior. Não entra" : "não entra"}.`, i, passa);
      });
      ver(porEstante ? 0 : 1, fim);
    },
  });

  const CLIENTES = [["Ana", 1, null], ["Beto", 2, 1], ["Caio", 3, 1]];
  const indicou = (titulo, notIn, fim) => ({
    titulo,
    codigo: notIn ? ["de dentro: lista de quem indicou", "para cada cliente:", "  o número é igual a algum?", "  um “não sei” estraga o “não”"] : ["para cada cliente:", "  existe linha indicada por ele?", "  não existe: entra"],
    rodar(foto) {
      const saiu = [];
      const lista = CLIENTES.map((c) => c[2]);
      const ver = (linha, texto, i = -1, usados = [], passou = false) => foto(linha, texto, [
        { nome: "Clientes", itens: CLIENTES.map((c, k) => item(c[0], `nº ${c[1]}`, k === i ? "marcado" : "")) },
        { nome: "Indicado por", itens: lista.map((x, k) => item(x === null ? "vazio" : `nº ${x}`, `linha de ${CLIENTES[k][0]}`, usados.includes(k) ? "atual" : "")) },
        { nome: "Resposta", itens: saiu.map((n, k) => item(n, "", passou && k === saiu.length - 1 ? "atual" : "pronto")) },
      ], [conta("Linhas na resposta", saiu.length)]);
      ver(0, notIn ? "Quem nunca indicou ninguém? A lista de dentro traz um vazio: a Ana não foi indicada." : "A mesma pergunta, de outro jeito: existe alguma linha com o número deste cliente?");
      CLIENTES.forEach(([nome, n], i) => {
        const iguais = lista.flatMap((x, k) => (x === n ? [k] : []));
        if (iguais.length) { ver(notIn ? 2 : 1, `${nome}, nº ${n}: ${notIn ? "o número está na lista" : `existem ${iguais.length} linhas`}. ${nome} já indicou, e fica de fora.`, i, iguais); return; }
        if (notIn) { ver(3, `${nome}, nº ${n}: não é igual a 1. E ao vazio? “Não sei.” O banco não garante, e ${nome} fica de fora.`, i, lista.flatMap((x, k) => (x === null ? [k] : []))); return; }
        saiu.push(nome);
        ver(2, `${nome}, nº ${n}: não existe linha com esse número. O vazio não atrapalha, e ${nome} entra.`, i, [], true);
      });
      ver(notIn ? 3 : 0, fim);
    },
  });

  return motor({
    todos: caros("A média de todos", false, "Dois livros, os dois de viagem. A média foi pedida uma vez só."),
    estante: caros("A média da estante", true, "Pães entrou, e Mapas saiu. Em português as duas perguntas parecem iguais, e não são."),
    notIn: indicou("NOT IN com um vazio", true, "Nenhuma linha, e nenhum erro. A resposta certa era Beto e Caio."),
    naoExiste: indicou("NOT EXISTS", false, "Beto e Caio, a resposta certa. Se a lista pode ter vazio, prefira NOT EXISTS."),
  });
})();
