// A oficina de bicicletas: o total por cliente com LEFT JOIN e com JOIN, e a condição no WHERE e no ON. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CLIENTES = ["Ana", "Beto", "Caio"];
  const CONSERTOS = [
    { n: 1, cliente: "Ana", dia: "02/03", pecas: [[1, 2500], [2, 1800]] },
    { n: 2, cliente: "Ana", dia: "20/03", pecas: [[1, 6000]] },
    { n: 3, cliente: "Beto", dia: "21/03", pecas: [[2, 2500]] },
  ];
  const reais = (c) => `${Math.floor(c / 100)},${String(c % 100).padStart(2, "0")}`;
  const valor = (s) => s.pecas.reduce((t, [q, p]) => t + q * p, 0);
  const doCliente = (nome) => CONSERTOS.filter((s) => s.cliente === nome);
  const mostraConta = (s) => s.pecas.map(([q, p]) => (q > 1 ? `${q} × ${reais(p)}` : reais(p))).join(" + ");

  const total = (titulo, esquerda, fim) => ({
    titulo,
    codigo: ["para cada cliente:", "  junta com os consertos dele", "  soma quantidade × preço", esquerda ? "  sem conserto: fica, e vale 0" : "  sem conserto: a linha some"],
    rodar(foto) {
      const saiu = [];
      const ver = (linha, texto, quem = "", usados = []) =>
        foto(linha, texto, [
          { nome: "Clientes", itens: CLIENTES.map((c) => item(c, "", c === quem ? "marcado" : "")) },
          { nome: "Consertos", itens: CONSERTOS.map((s) => item(`nº ${s.n}`, s.cliente, usados.includes(s) ? "marcado" : "")) },
          { nome: "Resposta", itens: saiu.map((r) => item(r.nome, reais(r.total), r.nome === quem ? "atual" : "pronto")) },
        ], [conta("Linhas na resposta", saiu.length)]);
      ver(0, "Três clientes e três consertos. Quanto cada cliente já gastou?");
      for (const nome of CLIENTES) {
        const lista = doCliente(nome);
        if (!lista.length) {
          if (esquerda) saiu.push({ nome, total: 0 });
          ver(3, esquerda ? `${nome} não tem conserto. O LEFT JOIN guarda a linha, e o COALESCE troca o vazio por 0.` : `${nome} não tem conserto. O JOIN só guarda quem tem par: a linha some, sem aviso.`, nome);
          continue;
        }
        ver(1, `${nome} tem ${lista.length === 1 ? "um conserto" : `${lista.length} consertos`}.`, nome, lista);
        saiu.push({ nome, total: lista.reduce((t, s) => t + valor(s), 0) });
        ver(2, `${lista.map(mostraConta).join(" + ")} = ${reais(saiu.at(-1).total)} reais.`, nome, lista);
      }
      ver(0, fim);
    },
  });

  const numero = (dia) => Number(dia.slice(3) + dia.slice(0, 2));
  const CORTE = "20/03";
  const filtro = (titulo, noOn, fim) => ({
    titulo,
    codigo: noOn ? ["para cada cliente:", "  ON: é dele, e desde 20/03?", "  nenhum serve: fica com vazio"] : ["junta clientes e consertos", "WHERE: desde 20/03?", "  não, ou não sei: a linha sai"],
    rodar(foto) {
      const saiu = [];
      const juntas = CLIENTES.flatMap((c) => (doCliente(c).length ? doCliente(c).map((s) => ({ nome: c, dia: s.dia })) : [{ nome: c, dia: "" }]));
      const mostra = (r, estado) => item(r.nome, r.dia || "vazio", estado);
      const ver = (linha, texto, agora = -1, entrou = false) =>
        foto(linha, texto, [
          { nome: noOn ? "Clientes e os seus consertos" : "Linhas depois da junção", itens: juntas.map((r, i) => mostra(r, i === agora || (noOn && agora >= 0 && r.nome === juntas[agora].nome) ? "marcado" : "")) },
          { nome: "Resposta", itens: saiu.map((r, i) => mostra(r, entrou && i === saiu.length - 1 ? "atual" : "pronto")) },
        ], [conta("Clientes na resposta", new Set(saiu.map((r) => r.nome)).size)]);
      ver(0, noOn ? "Agora a data faz parte da junção. Ela escolhe o par, e não quem fica." : "Queremos todos os clientes, com os consertos desde 20/03. A junção vem primeiro: Caio entra com vazio.");
      if (noOn) {
        for (const nome of CLIENTES) {
          const servem = doCliente(nome).filter((s) => numero(s.dia) >= numero(CORTE));
          const onde = juntas.findIndex((r) => r.nome === nome);
          if (servem.length) for (const s of servem) saiu.push({ nome, dia: s.dia });
          else saiu.push({ nome, dia: "" });
          ver(servem.length ? 1 : 2, servem.length ? `${nome}: ${servem.map((s) => s.dia).join(" e ")} serve${doCliente(nome).length > servem.length ? ", e o conserto mais antigo não é par" : ""}.` : `${nome}: nenhum conserto serve de par. A linha fica assim mesmo, com a data vazia.`, onde, true);
        }
      } else {
        juntas.forEach((r, i) => {
          const passa = r.dia !== "" && numero(r.dia) >= numero(CORTE);
          if (passa) saiu.push(r);
          ver(passa ? 1 : 2, r.dia === "" ? `${r.nome}: “vazio é desde 20/03?” O banco responde “não sei”, e a linha sai.` : `${r.nome}, ${r.dia}: ${passa ? "passa" : "é antes de 20/03, e a linha sai"}.`, i, passa);
        });
      }
      ver(noOn ? 0 : 1, fim);
    },
  });

  return motor({
    todos: total("Total com LEFT JOIN", true, "Três clientes, três linhas. Quem não gastou nada também é uma resposta."),
    some: total("Total com JOIN", false, "Só duas linhas. A conta está certa, mas falta gente, e o banco não avisa."),
    where: filtro("A data no WHERE", false, "Caio sumiu de novo, mesmo com LEFT JOIN. O WHERE roda depois da junção."),
    on: filtro("A data no ON", true, "Os três aparecem. A mesma condição, em outro lugar, responde a outra pergunta."),
  });
})();
