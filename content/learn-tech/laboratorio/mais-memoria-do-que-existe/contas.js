// O mesmo dia de pedidos em duas regras de troca, e a mesa que cresce. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const DIA = [1, 2, 3, 1, 4, 1, 5, 1, 2, 1, 3, 1];
  // A mesa fica na ordem de saída: a primeira é a próxima a sair.
  const passa = (regra, quadros, ver = () => {}) => {
    const mesa = [];
    let faltas = 0;
    DIA.forEach((p, k) => {
      const tem = mesa.includes(p);
      let saiu = 0;
      if (tem) { if (regra === "recente") mesa.push(...mesa.splice(mesa.indexOf(p), 1)); }
      else { faltas++; if (mesa.length === quadros) saiu = mesa.shift(); mesa.push(p); }
      ver({ p, k, mesa, tem, saiu, faltas });
    });
    return faltas;
  };
  // Os 12 pedidos à vista: o de agora e o próximo. O número da caixa é a ordem.
  const fila = (agora) => ({ nome: "Os pedidos", itens: DIA.map((p, i) => item(`${i + 1}º`, `pág. ${p}`, i === agora ? "atual" : i === agora + 1 ? "marcado" : "")) });
  const dia = (titulo, regra, sai, verbo, abertura, fim) => ({
    titulo,
    codigo: ["já está na mesa: use", "falta: há lugar livre, traga", `falta: sai ${sai}`, "acabou: conte as faltas"],
    rodar(foto) {
      const lugares = [0, 0, 0], quando = {};
      const mesa = (p) => ({ nome: "Na mesa", itens: lugares.map((x, i) => (x ? item(`página ${x}`, `${verbo} no ${quando[x]}º`, x === p ? "atual" : "") : item(`lugar ${i + 1}`, "vazio"))) });
      foto(1, abertura, [fila(-1), mesa(0)], [conta("Pedidos", 0), conta("Faltas", 0)]);
      let ultima = 0;
      passa(regra, 3, ({ p, k, tem, saiu, faltas }) => {
        if (!tem) lugares[saiu ? lugares.indexOf(saiu) : lugares.indexOf(0)] = p;
        if (!tem || regra === "recente") quando[p] = k + 1;
        ultima = faltas;
        const texto = tem ? `Pedido da página ${p}. Já está na mesa.` : saiu ? `Pedido da página ${p}. Falta: sai a ${saiu}, ${sai}.` : `Pedido da página ${p}. Falta, mas há lugar.`;
        foto(tem ? 0 : saiu ? 2 : 1, texto, [fila(k), mesa(p)], [conta("Pedidos", k + 1), conta("Faltas", faltas)]);
      });
      foto(3, fim, [fila(DIA.length), mesa(0)], [conta("Pedidos", DIA.length), conta("Faltas", ultima)]);
    },
  });
  return motor({
    antiga: dia("Sai a mais antiga", "antiga", "a que entrou primeiro", "entrou", "Cabem três páginas na mesa. São 12 pedidos, e a página 1 volta sempre.", "Nove faltas. A página 1 é a mais usada, e foi jogada fora duas vezes."),
    recente: dia("A parada há mais tempo", "recente", "a parada há mais tempo", "usada", "Os mesmos 12 pedidos. Agora a regra olha para o último uso.", "Sete faltas. A página 1 nunca saiu, porque estava sempre em uso."),
    tamanho: {
      titulo: "Mais lugares ajudam?",
      codigo: ["repita o dia com esta mesa", "compare com a anterior", "pare quando couberem todas"],
      rodar(foto) {
        const feitos = [];
        const TEXTOS = ["Com um lugar só, todo pedido é uma falta: 12.", "Com dois, a página 1 começa a ficar.", "Com três, uma falta a menos.", "Com quatro, nada mudou. Comprar este lugar não ajudou.", "Com cinco, cabem as cinco páginas do dia.", "Com seis, sobra lugar. As cinco faltas são a primeira vez de cada página."];
        for (let q = 1; q <= 6; q++) { feitos.push(passa("recente", q)); foto(q === 1 ? 0 : q === 6 ? 2 : 1, TEXTOS[q - 1], [{ nome: "Faltas em cada mesa", itens: feitos.map((f, i) => item(`${i + 1} lugar${i ? "es" : ""}`, String(f), i === q - 1 ? "atual" : "")) }], [conta("Lugares", q), conta("Faltas", feitos.at(-1))]); }
      },
    },
  });
})();
