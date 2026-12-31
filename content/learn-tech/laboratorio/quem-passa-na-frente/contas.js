// A mesma fila em duas regras, a fome e o importante preso atrás do humilde. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PEDIDOS = [["relatório", 0, 8], ["ficha", 1, 2], ["boleto", 3, 1]];
  const fila = (titulo, codigo, escolhe, falas) => ({
    titulo,
    codigo,
    rodar(foto) {
      const p = PEDIDOS.map(([nome, chega, dura]) => ({ nome, chega, falta: dura, fim: 0 }));
      const media = () => p.every((x) => x.fim) ? (p.reduce((s, x) => s + x.fim - x.chega, 0) / p.length).toFixed(2).replace(".", ",") : "…";
      let k = 0;
      const ver = (linha, t, agora) => foto(linha, falas[k++], [{ nome: "Minutos que faltam", itens: p.filter((x) => x.chega <= t).map((x) => item(x.nome, x.fim ? "acabou" : String(x.falta), x.fim ? "pronto" : x === agora ? "atual" : "")) }], [conta("Minuto", t), conta("Tempo médio", media())]);
      let atual = null;
      for (let t = 0; p.some((x) => x.falta); t++) {
        const prontos = p.filter((x) => x.chega <= t && x.falta), antes = atual;
        atual = escolhe(prontos);
        if (atual !== antes || p.some((x) => x.chega === t)) ver(atual === antes ? 0 : antes && antes.falta ? 2 : 1, t, atual);
        if (!--atual.falta) atual.fim = t + 1;
      }
      ver(3, Math.max(...p.map((x) => x.fim)), null);
    },
  });
  const tres = (heranca) => (foto) => {
    const T = { alta: { p: 3 }, média: { p: 2 }, baixa: { p: 1, falta: 2 } };
    let dono = "", ativos = ["baixa"], espera = "";
    const forca = (n) => (heranca && n === dono && espera ? Math.max(T[n].p, T[espera].p) : T[n].p);
    const quem = () => ativos.filter((n) => n !== espera).sort((a, b) => forca(b) - forca(a))[0];
    const ver = (linha, texto) => foto(linha, texto, [{ nome: "Quem quer o processador", itens: Object.keys(T).filter((n) => ativos.includes(n)).map((n) => item(n, n === espera ? "espera a tranca" : `prioridade ${forca(n)}`, n === espera ? "marcado" : n === quem() ? "atual" : "")) }], [conta("Tranca", dono ? `com a ${dono}` : "livre"), conta("Roda agora", quem())]);
    dono = "baixa"; ver(0, "A tarefa baixa está sozinha e fecha a tranca.");
    ativos.push("alta"); espera = "alta"; ver(1, heranca ? "A alta quer a tranca e espera. A baixa recebe emprestada a prioridade 3." : "A alta quer a mesma tranca e espera. Até aqui, é justo.");
    ativos.push("média"); ver(2, heranca ? "Chega a média. Com 2, ela não passa na frente de quem está com 3." : "Chega a média, que não quer tranca nenhuma. Ela passa na frente da baixa.");
    if (heranca) { dono = ""; espera = ""; ver(3, "A baixa terminou o trecho e abriu a tranca. Volta a 1, e a alta roda."); }
    else ver(3, "A baixa não anda e não solta a tranca. A alta está parada por causa da média.");
  };
  return motor({
    chegada: fila("Ordem de chegada", ["chegou alguém: vá para o fim", "atenda o primeiro da fila", "interrompa? nunca", "acabou: tire a média"], (l) => l[0], ["O relatório chegou sozinho. São 8 minutos.", "Chegou a ficha, de 2 minutos. Ela espera.", "Chegou o boleto, de 1. Também espera.", "Só no minuto 8 a ficha é atendida.", "No 10, o boleto, que pedia 1 minuto.", "Do pedido ao fim: 8, 9 e 8 minutos."]),
    menos: fila("O que falta menos", ["olhe quanto falta a cada um", "atenda quem falta menos", "interrompa quem estava", "acabou: tire a média"], (l) => l.reduce((a, b) => (b.falta < a.falta ? b : a)), ["O relatório começa, porque está sozinho.", "Chegou a ficha: faltam 2 contra 7. O relatório para, e ela passa.", "A ficha acabou. O boleto acaba de chegar e só pede 1.", "O relatório volta, com 7 minutos.", "A média caiu quase à metade. Quem pagou foi o relatório: de 8 para 11."]),
    inversao: { titulo: "O importante preso", codigo: ["a baixa fecha a tranca", "a alta precisa dela", "chega a média, sem tranca", "quem anda agora?"], rodar: tres(false) },
    heranca: { titulo: "A prioridade emprestada", codigo: ["a baixa fecha a tranca", "a alta espera: empreste", "chega a média, sem tranca", "tranca aberta: devolva"], rodar: tres(true) },
  });
})();
