// As mesmas etiquetas em ordem, sem giros e com giros, e o caso do joelho. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, arvore } = Passos;
  const alt = (no) => (no === null ? 0 : 1 + Math.max(alt(no.esq), alt(no.dir)));
  const balanco = (no) => alt(no.dir) - alt(no.esq);
  const sinal = (b) => (b > 0 ? `+${b}` : b < 0 ? `−${-b}` : "0");

  // Árvore que vira fila: os andares ficam mais perto, para tudo caber na tela do computador.
  const juntar = (d) => ({
    ...d,
    alto: d.alto * 0.9,
    nos: d.nos.map((n) => ({ ...n, y: n.y * 0.9 })),
    ligacoes: d.ligacoes.map((l) => ({ ...l, y1: l.y1 * 0.9, y2: l.y2 * 0.9 })),
  });

  function cena(titulo, ordem, niveis, girar, fim) {
    const chaves = [...ordem].sort((a, b) => a - b);
    return {
      titulo,
      codigo: girar ? ["põe a etiqueta, descendo", "volta medindo o balanço", "de −1 a 1? segue", "em joelho? o de baixo sobe", "2 ou −2? o filho sobe"] : ["põe a etiqueta, descendo", "mede o balanço", "não faz mais nada"],
      rodar(foto) {
        const arv = { raiz: null };
        const faltam = [...ordem];
        let giros = 0;
        const ver = (linha, texto, estados = {}) =>
          foto(linha, texto, [{ nome: "Ainda vão chegar", itens: faltam.map((n) => item(n)) }], [conta("Altura", alt(arv.raiz)), ...(girar ? [conta("Giros", giros)] : [])], (niveis > 6 ? juntar : (d) => d)(arvore(arv.raiz, chaves, niveis, estados, (no) => sinal(balanco(no)))));

        ver(0, `As etiquetas chegam nesta ordem: ${ordem.join(", ")}.`);
        while (faltam.length) {
          const n = faltam.shift();
          const novo = { n, esq: null, dir: null };
          // Desce guardando o caminho, para voltar por ele.
          const caminho = [];
          let no = arv.raiz;
          while (no !== null) {
            caminho.push(no);
            no = n < no.n ? no.esq : no.dir;
          }
          const pai = caminho.at(-1);
          if (!pai) arv.raiz = novo;
          else if (n < pai.n) pai.esq = novo;
          else pai.dir = novo;
          const torto = [...caminho].reverse().find((x) => Math.abs(balanco(x)) > 1);
          const pior = caminho.find((x) => Math.abs(balanco(x)) > 1);
          if (!torto) {
            ver(girar ? 2 : 0, pai ? `Entrou o ${n}, à ${n < pai.n ? "esquerda" : "direita"} do ${pai.n}. Nenhum balanço passou de 1.` : `Entrou o ${n}, no topo.`, { [n]: "atual" });
            continue;
          }
          if (!girar) {
            ver(1, `Entrou o ${n}. O balanço do ${pior.n} já é ${sinal(balanco(pior))}: a árvore entorta, e ninguém conserta.`, { [n]: "atual", [pior.n]: "marcado" });
            continue;
          }
          ver(1, `Entrou o ${n}. O balanço do ${torto.n} foi a ${sinal(balanco(torto))}: passou do limite.`, { [n]: "atual", [torto.n]: "marcado" });
          const [longe, perto] = balanco(torto) > 0 ? ["dir", "esq"] : ["esq", "dir"];
          const subir = (de, lado, outro) => {
            const filho = de[lado];
            de[lado] = filho[outro];
            filho[outro] = de;
            giros++;
            return filho;
          };
          const filho = torto[longe];
          if ((longe === "dir") === balanco(filho) < 0) {
            torto[longe] = subir(filho, perto, longe);
            ver(3, `O caminho faz um joelho. Primeiro giro: o ${torto[longe].n} sobe e fica acima do ${filho.n}. Agora estão em linha.`, { [torto[longe].n]: "atual", [filho.n]: "marcado" });
          }
          const acima = caminho[caminho.indexOf(torto) - 1];
          const topo = subir(torto, longe, perto);
          if (!acima) arv.raiz = topo;
          else if (acima.esq === torto) acima.esq = topo;
          else acima.dir = topo;
          ver(4, `Giro: o ${topo.n} sobe, e o ${torto.n} desce. A ordem, da esquerda para a direita, não mudou.`, { [topo.n]: "atual", [torto.n]: "marcado" });
        }
        ver(girar ? 2 : 2, fim(alt(arv.raiz), giros));
      },
    };
  }
  const SETE = [1, 2, 3, 4, 5, 6, 7];
  return motor({
    sem: cena("Sem giros", SETE, 7, false, (a) => `Sete etiquetas, altura ${a}. A árvore virou uma fila.`),
    com: cena("Com giros", SETE, 4, true, (a, g) => `As mesmas sete, na mesma ordem: altura ${a}, com ${g} giros.`),
    joelho: cena("O joelho pede dois giros", [1, 3, 2], 3, true, (a, g) => `Altura ${a}, com ${g} giros. Com um só, o joelho viraria para o outro lado.`),
  });
})();
