// A caixa d'água com e sem porta, e a lista que duas turmas dividem. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CAP = 500, br = (n) => String(n).replace("-", "−");
  const turmas = (juntas) => ({
    titulo: juntas ? "A lista é da classe" : "Uma lista por turma",
    codigo: [juntas ? "a classe tem uma lista" : "cada turma nasce com a sua", "crie a turma A e a turma B", "Ana entra na turma A", "mostre a turma B"],
    rodar(foto) {
      const listas = juntas ? { "da classe": [] } : {}, onde = (t) => (juntas ? "da classe" : `da ${t}`);
      let ha = [];
      const ver = (l, t, a = "", mostra = "…") => foto(l, t, [{ nome: "As turmas", itens: ha.map((x) => item(`turma ${x}`, `usa a ${onde(x)}`)) }, { nome: "As listas", itens: Object.keys(listas).map((x) => item(x, listas[x].join(", ") || "vazia", x === a ? "atual" : "")) }], [conta("Alunos da B", mostra)]);
      ver(0, juntas ? "A lista foi escrita na classe, fora do __init__, que roda quando cada objeto nasce." : "Agora a lista é criada quando a turma nasce. Ainda não há nenhuma.");
      ha = ["A", "B"]; if (!juntas) for (const x of ha) listas[onde(x)] = [];
      ver(1, juntas ? "Duas turmas, e continua existindo uma lista só." : "Duas turmas, duas listas.");
      listas[onde("A")].push("Ana");
      ver(2, juntas ? "Ana entra pela turma A, na lista da classe." : "Ana entra na lista da turma A.", onde("A"));
      ver(3, juntas ? "A turma B também mostra Ana, que nunca entrou nela." : "A turma B continua vazia.", onde("B"), listas[onde("B")].join(", ") || "nenhum");
    },
  });
  const agua = (titulo, pedidos, porta) => ({
    titulo,
    codigo: porta ? ["leia o pedido", "encher: só o que couber", "usar: só o que houver", "contra a regra: recuse"] : ["leia o pedido", "mude o nível, sem perguntar", "calcule o espaço livre"],
    rodar(foto) {
      let nivel = porta ? 0 : 300, fora = 0;
      const notas = [];
      const ver = (l, t, k) => foto(l, t, [{ nome: "Os pedidos", itens: pedidos.map(([n], i) => item(n, notas[i] || "", notas[i] === "recusado" || notas[i] === "estragou" ? "marcado" : i === k ? "atual" : notas[i] ? "pronto" : "")) }, { nome: "A caixa de 500 litros", itens: [item("nível", br(nivel)), item("livre", br(CAP - nivel))] }], porta ? [conta("Transbordou", fora)] : [conta("Regra", nivel < 0 || nivel > CAP ? "quebrada" : "vale")]);
      ver(0, porta ? "A regra: o nível nunca passa de 500 nem fica abaixo de 0." : "A mesma caixa, com 300 litros, mas o nível está aberto para qualquer um.", -1);
      pedidos.forEach(([, tipo, v, texto], k) => {
        if (!porta) { nivel = v; notas[k] = v < 0 || v > CAP ? "estragou" : "aceito"; ver(k === 0 ? 1 : 2, texto, k); return; }
        if (tipo === "encher") { const e = Math.min(v, CAP - nivel); nivel += e; fora += v - e; notas[k] = e < v ? "coube parte" : "coube"; ver(1, texto, k); }
        else if (tipo === "usar" && v <= nivel) { nivel -= v; notas[k] = "usado"; ver(2, texto, k); }
        else { notas[k] = "recusado"; ver(3, texto, k); }
      });
    },
  });
  return motor({
    porta: agua("Com a porta", [["encher 300", "encher", 300, "Entram 300. Sobram 200 livres."], ["mais 300", "encher", 300, "Só cabem 200. Os outros 100 transbordam, e quem pediu fica sabendo."], ["usar 120", "usar", 120, "Há 500. Saem 120, e ficam 380."], ["usar 900", "usar", 900, "Só há 380. O pedido é recusado, e nada sai."], ["nível = 9999", "mudar", 9999, "Mudar o nível direto não é um pedido aceito. Só se enche ou se usa."]], true),
    aberta: agua("Sem a porta", [["nível = 180", "", 180, "Alguém usou 120 litros e fez a conta à mão. Desta vez, certo."], ["nível = 9999", "", 9999, "Ninguém recusou. A caixa de 500 diz ter 9999, e o espaço livre ficou negativo."]], false),
    juntas: turmas(true),
    separadas: turmas(false),
  });
})();
