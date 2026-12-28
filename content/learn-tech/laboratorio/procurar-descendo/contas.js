// A árvore de busca: montar em duas ordens, procurar, listar e tirar uma caixa. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, arvore } = Passos;
  const MISTURADA = [50, 20, 70, 10, 35, 60, 90, 40];
  const CHAVES = [...MISTURADA].sort((a, b) => a - b);
  const altura = (no) => (no === null ? 0 : 1 + Math.max(altura(no.esq), altura(no.dir)));

  // Desce e põe no lugar vazio. Devolve o caminho feito.
  function inserir(arv, n) {
    const novo = { n, esq: null, dir: null };
    const caminho = [];
    if (arv.raiz === null) arv.raiz = novo;
    let no = arv.raiz;
    while (no !== novo) {
      caminho.push(no.n);
      const lado = n < no.n ? "esq" : "dir";
      if (no[lado] === null) no[lado] = novo;
      no = no[lado];
    }
    return caminho;
  }
  const montada = () => {
    const arv = { raiz: null };
    for (const n of MISTURADA) inserir(arv, n);
    return arv;
  };

  // Árvore que vira fila: os andares ficam mais perto, para tudo caber na tela do computador.
  const juntar = (d) => ({
    ...d,
    alto: d.alto * 0.8,
    nos: d.nos.map((n) => ({ ...n, y: n.y * 0.8 })),
    ligacoes: d.ligacoes.map((l) => ({ ...l, y1: l.y1 * 0.8, y2: l.y2 * 0.8 })),
  });

  const montar = (titulo, ordem, niveis, fim) => ({
    titulo,
    codigo: ["para cada caixa que chega:", "  menor que o nó? esquerda", "  maior que o nó? direita", "  lugar vazio? fica ali", "altura = o caminho mais longo"],
    rodar(foto) {
      const arv = { raiz: null };
      const faltam = [...ordem];
      const ver = (linha, texto, estados = {}) => foto(linha, texto, [{ nome: "Ainda vão chegar", itens: faltam.map((n) => item(n)) }], [conta("Altura", altura(arv.raiz)), conta("Caixas na árvore", ordem.length - faltam.length)], (niveis > 6 ? juntar : (d) => d)(arvore(arv.raiz, CHAVES, niveis, estados)));
      ver(0, `As caixas chegam nesta ordem: ${ordem.join(", ")}.`);
      while (faltam.length) {
        const n = faltam.shift();
        const caminho = inserir(arv, n);
        const rumo = caminho.map((c) => `${n < c ? "menor" : "maior"} que ${c}`);
        const curto = rumo.length > 3 ? [`${rumo.length - 1} descidas à direita`, rumo.at(-1)] : rumo;
        ver(3, rumo.length ? `O ${n}: ${curto.join(", ")}. Entra à ${n < caminho.at(-1) ? "esquerda" : "direita"} do ${caminho.at(-1)}.` : `O ${n} é o primeiro e fica no topo.`, { ...Object.fromEntries(caminho.map((c) => [c, "marcado"])), [n]: "atual" });
      }
      ver(4, fim);
    },
  });

  return motor({
    misturada: montar("Chegada misturada", MISTURADA, 4, "Oito caixas, altura 4. Nenhuma busca olha mais de 4 caixas."),
    emOrdem: montar("Chegada em ordem", CHAVES, 8, "As mesmas oito caixas, altura 8. A árvore virou uma fila, e a busca pode olhar todas."),
    procurar: {
      titulo: "Procurar o 40 e o 65",
      codigo: ["enquanto há nó:", "  é este? achou", "  menor? vai à esquerda", "  maior? vai à direita", "acabou: não está na árvore"],
      rodar(foto) {
        const { raiz } = montada();
        for (const alvo of [40, 65]) {
          const vistos = [];
          let no = raiz;
          const ver = (linha, texto, aqui) => foto(linha, texto, [{ nome: `Olhadas na busca do ${alvo}`, itens: vistos.map((n) => item(n, "", n === aqui ? "atual" : "marcado")) }], [conta("Olhadas", vistos.length)], arvore(raiz, CHAVES, 4, { ...Object.fromEntries(vistos.map((n) => [n, "marcado"])), [aqui]: "atual" }));
          ver(0, `Procure o ${alvo}. A busca começa sempre no topo.`);
          while (no !== null) {
            vistos.push(no.n);
            const aqui = no.n;
            if (alvo === aqui) {
              ver(1, `Achou o ${alvo}, com ${vistos.length} olhadas para 8 caixas.`, aqui);
              break;
            }
            no = alvo < aqui ? no.esq : no.dir;
            ver(alvo < aqui ? 2 : 3, `${alvo} é ${alvo < aqui ? "menor" : "maior"} que ${aqui}: vai para a ${alvo < aqui ? "esquerda" : "direita"}${no === null ? ", e ali não há nada" : ""}.`, aqui);
            if (no === null) ver(4, `O ${alvo} não está na árvore. O lugar vazio à ${alvo < aqui ? "esquerda" : "direita"} do ${aqui} é onde ele entraria.`, aqui);
          }
        }
      },
    },
    listar: {
      titulo: "Listar em ordem",
      codigo: ["listar(nó):", "  lista o lado esquerdo", "  mostra o nó", "  lista o lado direito"],
      rodar(foto) {
        const { raiz } = montada();
        const saida = [];
        const ver = (linha, texto, aqui) => foto(linha, texto, [{ nome: "Saída", itens: saida.map((n) => item(n, "", n === aqui ? "atual" : "pronto")) }], [conta("Mostradas", `${saida.length} de 8`)], arvore(raiz, CHAVES, 4, { ...Object.fromEntries(saida.map((n) => [n, "pronto"])), [aqui]: "atual" }));
        ver(0, "Mostre primeiro tudo o que está à esquerda, depois o nó, depois tudo o que está à direita.");
        (function listar(no) {
          if (no === null) return;
          listar(no.esq);
          saida.push(no.n);
          const por = no.esq ? `O lado esquerdo do ${no.n} acabou: agora é a vez dele.` : `À esquerda do ${no.n} não há nada: ele sai logo.`;
          ver(2, por + (saida.length === 8 ? " Saíram todas, em ordem, sem ordenar nada." : ""), no.n);
          listar(no.dir);
        })(raiz);
      },
    },
    tirar: {
      titulo: "Tirar o 20 do meio",
      codigo: ["sem filhos? tira", "um filho? ele sobe", "dois filhos?", "  acha a menor da direita", "  ela toma o lugar"],
      rodar(foto) {
        const { raiz } = montada();
        const alvo = raiz.esq;
        const ver = (linha, texto, estados) => foto(linha, texto, [], [conta("Altura", altura(raiz))], arvore(raiz, CHAVES, 4, estados));
        ver(2, "O 20 tem dois filhos, o 10 e o 35. Se ele sair, quem fica no lugar?", { 20: "atual", 10: "marcado", 35: "marcado" });
        ver(3, "A menor da direita dele é o 35: não há nada à esquerda do 35. É a próxima depois do 20.", { 20: "atual", 35: "marcado" });
        alvo.n = alvo.dir.n;
        alvo.dir = alvo.dir.dir;
        ver(4, "O 35 toma o lugar do 20, e o 40 sobe. À esquerda do 35 só há menores; à direita, só maiores.", { 35: "atual", 40: "marcado" });
      },
    },
  });
})();
