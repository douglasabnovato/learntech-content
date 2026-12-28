// Seleção, inserção e bolha com as mesmas três caixas, e o que cada uma faz com o empate. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const chegada = () => [{ de: "Ana", dia: 20 }, { de: "Beto", dia: 20 }, { de: "Cida", dia: 7 }];
  const VAGA = { de: "vaga", dia: "" };
  const nome = (c) => `${c.de}, dia ${c.dia}`;

  // Cada cena recebe a lista, o jeito de ver e as contas, e ordena de verdade.
  const cena = (titulo, codigo, ordenar) => ({
    titulo,
    codigo,
    rodar(foto) {
      const l = chegada();
      const c = { comparou: 0, gravou: 0, mao: codigo[0].startsWith("pega") ? null : undefined };
      const ver = (linha, texto, estados = {}) =>
        foto(linha, texto, [{ nome: "Da frente para o fim", itens: l.map((x, i) => item(x.de, x === VAGA ? "—" : `dia ${x.dia}`, estados[i] ?? "")) }, ...(c.mao === undefined ? [] : [{ nome: "Na mão", itens: c.mao ? [item(c.mao.de, `dia ${c.mao.dia}`, "atual")] : [] }])], [conta("Comparações", c.comparou), conta("Gravações na lista", c.gravou)]);
      ver(0, "A ordem de chegada: Ana, Beto e Cida. Ana e Beto empatam no dia 20.");
      ordenar(l, c, ver);
      const estavel = l.findIndex((x) => x.de === "Ana") < l.findIndex((x) => x.de === "Beto");
      const tudo = { 0: "pronto", 1: "pronto", 2: "pronto" };
      ver(codigo.length - 1, estavel ? "Em ordem. A Ana chegou antes do Beto e continua antes: o empate foi respeitado." : "Em ordem. Mas o Beto passou à frente da Ana, que chegou antes: o empate se perdeu.", tudo);
    },
  });

  // Como no capítulo: a caixa sai da lista, as outras andam uma casa, e ela entra no espaço que sobrou.
  function insercao(noEmpate) {
    return (l, c, ver) => {
      for (let i = 1; i < l.length; i++) {
        const mao = l[i];
        c.mao = mao;
        l[i] = VAGA;
        let j = i;
        while (j > 0) {
          c.comparou++;
          const igual = mao.dia === l[j - 1].dia;
          const passa = mao.dia < l[j - 1].dia || (noEmpate && igual);
          ver(2, `${nome(mao)}, passa à frente de ${nome(l[j - 1])}? ${passa ? "Sim" : "Não"}${igual ? ": é empate." : "."}`, { [j]: "nada", [j - 1]: "marcado" });
          if (!passa) break;
          l[j] = l[j - 1];
          l[j - 1] = VAGA;
          c.gravou++;
          ver(3, `A caixa de ${l[j].de} anda uma casa. A de ${mao.de} espera na mão.`, { [j]: "marcado", [j - 1]: "nada" });
          j--;
        }
        l[j] = mao;
        c.mao = null;
        if (j !== i) c.gravou++;
        ver(4, j === i ? `A caixa de ${mao.de} volta para o mesmo lugar.` : `A caixa de ${mao.de} entra no espaço que sobrou.`, { [j]: "marcado" });
      }
    };
  }

  return motor({
    selecao: cena("Seleção", ["para cada lugar, da frente:", "  procura a menor do que falta", "  troca com a deste lugar", "pronto"], (l, c, ver) => {
      for (let i = 0; i < l.length - 1; i++) {
        const feitas = Object.fromEntries(Array.from({ length: i }, (_, k) => [k, "pronto"]));
        let menor = i;
        for (let j = i + 1; j < l.length; j++) {
          c.comparou++;
          const ganha = l[j].dia < l[menor].dia;
          ver(1, `${nome(l[j])}, vence antes de ${nome(l[menor])}? ${ganha ? "Sim: é a menor até aqui." : l[j].dia === l[menor].dia ? "Não: é empate." : "Não."}`, { ...feitas, [j]: "atual", [menor]: "marcado" });
          if (ganha) menor = j;
        }
        if (menor !== i) {
          [l[i], l[menor]] = [l[menor], l[i]];
          c.gravou += 2;
          ver(2, `A caixa de ${l[i].de} troca com a de ${l[menor].de}${menor - i > 1 ? `, que pula por cima da de ${l[i + 1].de}` : ""}.`, { ...feitas, [i]: "atual", [menor]: "marcado" });
        }
      }
    }),
    insercao: cena("Inserção", ["pega cada caixa, da segunda:", "  enquanto há uma antes dela:", "    vence antes da anterior?", "    se sim, a anterior anda", "  entra no espaço que sobrou", "pronto"], insercao(false)),
    bolha: cena("Bolha", ["enquanto houver troca:", "  para cada par de vizinhas:", "    a de trás vence antes?", "    se sim, troca as duas", "pronto"], (l, c, ver) => {
      for (let fim = l.length - 1, trocou = true; trocou && fim > 0; fim--) {
        trocou = false;
        for (let i = 0; i < fim; i++) {
          const feitas = Object.fromEntries(Array.from({ length: l.length - 1 - fim }, (_, k) => [l.length - 1 - k, "pronto"]));
          c.comparou++;
          const vem = l[i + 1].dia < l[i].dia;
          ver(2, `${nome(l[i + 1])}, vence antes de ${nome(l[i])}? ${vem ? "Sim." : l[i + 1].dia === l[i].dia ? "Não: é empate, e ninguém se mexe." : "Não."}`, { ...feitas, [i + 1]: "atual", [i]: "marcado" });
          if (vem) {
            [l[i], l[i + 1]] = [l[i + 1], l[i]];
            c.gravou += 2;
            trocou = true;
            ver(3, `As caixas de ${l[i].de} e ${l[i + 1].de} são vizinhas, e trocam de lugar.`, { ...feitas, [i]: "atual", [i + 1]: "marcado" });
          }
        }
      }
    }),
    descuido: cena("Inserção com descuido", ["pega cada caixa, da segunda:", "  enquanto há uma antes dela:", "    vence antes, ou empata?", "    se sim, a anterior anda", "  entra no espaço que sobrou", "pronto"], insercao(true)),
  });
})();
