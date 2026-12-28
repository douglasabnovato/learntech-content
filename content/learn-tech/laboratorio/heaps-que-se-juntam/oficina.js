// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  // Nó do heap esquerdista. dist conta os nós até o lugar livre mais perto.
  const dist = (p) => (p ? p.dist : 0);
  const no = (chave, esq = null, dir = null) => ({ chave, esq, dir, dist: 1 + Math.min(dist(esq), dist(dir)) });
  // Nó da árvore binomial. filhos[i] é a raiz de uma árvore de ordem i.
  const bin = (chave, ...filhos) => ({ chave, filhos });

  const juntar = (nomes) => (nomes.length === 1 ? nomes[0] : `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`);

  // Um desenho: cada nó ganha uma coluna e um nível. marcas traz chaves: { atual: [2], marcados: [3], errado: 5 }.
  function desenho(nome, raiz, { atual = [], marcados = [], errado = null } = {}) {
    const nos = [];
    const linhas = [];
    const frases = [];
    let coluna = 0;
    const novo = (p, nivel, dados) => {
      const eu = { valor: String(p.chave), nivel, estado: p.chave === errado ? "errado" : atual.includes(p.chave) ? "atual" : marcados.includes(p.chave) ? "marcado" : "", ...dados };
      nos.push(eu);
      return eu;
    };
    // Heap esquerdista: da esquerda para a direita.
    const binaria = (p, nivel) => {
      const e = p.esq && binaria(p.esq, nivel + 1);
      const eu = novo(p, nivel, { coluna: coluna++, nota: String(p.dist) });
      const d = p.dir && binaria(p.dir, nivel + 1);
      const lados = [e && `${e.valor} à esquerda`, d && `${d.valor} à direita`].filter(Boolean);
      for (const filho of [e, d]) if (filho) linhas.push([eu, filho]);
      frases.push([nivel, `${eu.valor}, dist ${eu.nota}${lados.length ? `, tem ${juntar(lados)}` : ""}.`]);
      return eu;
    };
    // Árvore binomial: o filho maior à esquerda, e a raiz em cima do último filho.
    const geral = (p, nivel) => {
      const filhos = p.filhos.toReversed().map((f) => geral(f, nivel + 1));
      const eu = novo(p, nivel, { coluna: filhos.length ? filhos.at(-1).coluna : coluna++, nota: "" });
      for (const filho of filhos) linhas.push([eu, filho]);
      frases.push([nivel, `${eu.valor}${filhos.length ? ` tem ${filhos.length === 1 ? "o filho" : "os filhos"} ${juntar(filhos.map((f) => f.valor))}` : ", sem filhos"}.`]);
      return eu;
    };
    (raiz.filhos ? geral : binaria)(raiz, 0);
    const destaque = nos.filter((n) => n.estado).map((n) => n.valor);
    return { nome, nos, linhas, descricao: `${nome}. ${frases.sort((a, b) => a[0] - b[0]).map(([, f]) => f).join(" ")}${destaque.length ? ` Em destaque: ${juntar(destaque)}.` : ""}` };
  }
  const arvoresDe = (heap, marcas, prefixo = "") => heap.map((a, i) => a && desenho(`${prefixo}B${i}`, a, marcas)).filter(Boolean);

  const UNIR = ["if (!a) return b;", "if (!b) return a;", "if (b->chave < a->chave)", "  swap(a, b);", "a->dir = unir(a->dir, b);", "if (dist(a->esq) < dist(a->dir))", "  swap(a->esq, a->dir);", "a->dist = 1 + dist(a->dir);"];

  // Fotografa a união. Na descida, os dois heaps do momento; na volta, o que já ficou pronto.
  function unir(foto, a, b, fim) {
    if (!a || !b) {
      const sobra = a ?? b;
      foto(a ? 1 : 0, `Um dos lados está vazio. A resposta é o outro: a árvore do ${sobra.chave}.`, [desenho("Pronto", sobra, { atual: [sobra.chave] })]);
      return sobra;
    }
    if (b.chave < a.chave) [a, b] = [b, a];
    foto(4, `O ${a.chave} é menor que o ${b.chave} e fica na raiz. Falta unir ${a.dir ? `a direita dele, a árvore do ${a.dir.chave},` : "a direita dele, que está vazia,"} com a árvore do ${b.chave}.`, [desenho("Um heap", a, { atual: [a.chave] }), desenho("Outro heap", b, { marcados: [b.chave] })]);
    a.dir = unir(foto, a.dir, b);
    const [e, d] = [dist(a.esq), dist(a.dir)];
    const troca = e < d;
    if (troca) [a.esq, a.dir] = [a.dir, a.esq];
    a.dist = 1 + dist(a.dir);
    foto(troca ? 6 : 7, `De volta ao ${a.chave}: dist ${e} na esquerda e ${d} na direita. ${troca ? "A direita é maior: os lados trocam." : "Não é preciso trocar."}${fim && a.chave === fim.chave ? ` ${fim.texto}` : ""}`, [desenho(fim && a.chave === fim.chave ? "Resultado" : "Pronto", a, { atual: [a.chave] })]);
    return a;
  }

  // Cada cena recebe foto(linha, texto, desenhos, variaveis, falha).
  const CENAS = {
    dist: {
      titulo: "Dist: a distância até um lugar livre",
      codigo: ["dist(vazio) = 0", "dist(p) = 1 + min(dist(esq), dist(dir))", "// em todo nó:", "dist(esq) >= dist(dir)"],
      rodar(foto) {
        const h = no(2, no(3, no(4, no(9), no(5)), no(6)), no(7));
        foto(0, "Um heap com o menor na raiz. O número pequeno ao lado de cada nó é o dist: quantos nós há dali até o lugar livre mais perto.", [desenho("Heap", h)]);
        foto(1, "O 9, o 5, o 6 e o 7 não têm filhos. O lugar livre está logo abaixo: dist 1.", [desenho("Heap", h, { atual: [9, 5, 6, 7] })]);
        foto(1, "O 3 tem o 4, com dist 2, e o 6, com dist 1. Vale o menor mais 1: dist 2.", [desenho("Heap", h, { atual: [3], marcados: [4, 6] })]);
        foto(3, "A regra: em cada nó, o dist da esquerda é maior ou igual ao da direita. A árvore pende para a esquerda.", [desenho("Heap", h, { marcados: [3, 4, 9] })]);
        foto(3, "Por isso, o caminho pela direita é curto: 2 e 7. É só por ele que a união desce.", [desenho("Heap", h, { atual: [2, 7] })]);
      },
    },
    unir: {
      titulo: "Unir dois heaps",
      codigo: UNIR,
      rodar(foto) {
        const a = no(2, no(7), no(4, no(9)));
        const b = no(3, no(6), no(5));
        foto(0, "Dois heaps esquerdistas vão virar um. A união compara as raízes e desce só pela direita.", [desenho("Um heap", a), desenho("Outro heap", b)]);
        unir(foto, a, b, { chave: 2, texto: "Os 7 nós estão num heap só." });
      },
    },
    inserir: {
      titulo: "Inserir é unir com um nó só",
      codigo: UNIR,
      rodar(foto) {
        const h = no(2, no(7), no(4));
        foto(0, "Vai entrar o 3. Um nó sozinho já é um heap: basta unir os dois.", [desenho("Um heap", h), desenho("O nó novo", no(3), { atual: [3] })]);
        unir(foto, h, no(3), { chave: 2, texto: "O 3 entrou." });
      },
    },
    remover: {
      titulo: "Remover o menor: unir os dois lados",
      codigo: UNIR,
      rodar(foto) {
        const h = no(2, no(3, no(4, no(9), no(5)), no(6)), no(7));
        foto(0, "O menor está na raiz: o 2. Ele vai sair.", [desenho("Heap", h, { atual: [2] })]);
        foto(0, "Sem a raiz, sobram dois heaps: o da esquerda e o da direita. Basta unir os dois.", [desenho("A esquerda", h.esq), desenho("A direita", h.dir)]);
        unir(foto, h.esq, h.dir, { chave: 3, texto: "O novo menor é o 3." });
      },
    },
    semtroca: {
      titulo: "Erro: esquecer de trocar os lados",
      codigo: ["if (b->chave < a->chave)", "  swap(a, b);", "a->dir = unir(a->dir, b);", "return a;"],
      rodar(foto) {
        let h = no(1);
        foto(0, "Este programa une os heaps, mas nunca troca os lados. O 1 já está lá. Vão entrar 2, 3 e 4.", [desenho("Heap", h)]);
        for (const chave of [2, 3, 4]) {
          let p = h;
          while (p.dir) p = p.dir;
          p.dir = no(chave);
          const fim = chave === 4;
          foto(2, `O ${chave} desce pela direita e fica no fim.${fim ? " A árvore virou uma fila. A próxima chave maior vai passar por todos os nós. Com a troca, o caminho da direita teria 2 nós." : ""}`, [desenho("Heap", h, fim ? { marcados: [1, 2, 3], errado: 4 } : { atual: [chave] })], {}, fim ? "o caminho da direita tem 4 nós, e deveria ter 2" : null);
        }
      },
    },
    ligar: {
      titulo: "Ligar duas árvores iguais",
      codigo: ["if (b->chave < a->chave)", "  swap(a, b);", "a->filhos.push_back(b);"],
      rodar(foto) {
        foto(0, "Outra ideia: usar só árvores de tamanho certo. A B0 tem 1 nó. Aqui, são quatro.", [7, 3, 5, 9].map((c) => desenho("B0", bin(c))));
        foto(2, "Duas B0 fazem uma B1. A raiz menor fica em cima: o 3 recebe o 7, e o 5 recebe o 9.", [desenho("B1", bin(3, bin(7)), { atual: [3], marcados: [7] }), desenho("B1", bin(5, bin(9)), { atual: [5], marcados: [9] })]);
        foto(2, "Duas B1 fazem uma B2, com 4 nós. O 3 é menor que o 5: a árvore do 5 vira filha do 3. Foi uma comparação só.", [desenho("B2", bin(3, bin(7), bin(5, bin(9))), { atual: [3], marcados: [5] })]);
        foto(2, "Cada ordem tem o dobro de nós da anterior: 1, 2, 4, 8. Os filhos da B2 são uma B1 e uma B0.", [desenho("B2", bin(3, bin(7), bin(5, bin(9))), { marcados: [5, 9, 7] })]);
      },
    },
    aoContrario: {
      titulo: "Erro: ligar pela raiz maior",
      codigo: ["// falta comparar as raízes", "a->filhos.push_back(b);"],
      rodar(foto) {
        foto(0, "Este programa liga as árvores sem comparar as raízes.", [desenho("B1", bin(5, bin(9))), desenho("B1", bin(3, bin(7)))]);
        foto(1, "O 3 virou filho do 5. Quem olhar a raiz vai achar que o menor é o 5.", [desenho("B2", bin(5, bin(9), bin(3, bin(7))), { marcados: [5], errado: 3 })], {}, "o 3 está embaixo do 5");
      },
    },
    somar: {
      titulo: "Unir é somar em binário",
      codigo: ["for (int i = 0; i < maior; i++) {", "  // a e b: as árvores Bi dos dois", "  // vai: a Bi da conta anterior", "  se há duas: vai = ligar as duas", "  se há três: vai fica, liga a e b", "  se há uma: ela fica", "}"],
      rodar(foto) {
        const h1 = [bin(6), bin(2, bin(8))];
        const h2 = [bin(4), bin(3, bin(5))];
        foto(0, "O heap binomial é um conjunto de árvores de ordens diferentes. Estes dois têm 3 nós cada: uma B0 e uma B1. Em binário, 3 é 11.", [...arvoresDe(h1, {}, "Heap 1: "), ...arvoresDe(h2, {}, "Heap 2: ").map((d, i) => ({ ...d, novaLinha: i === 0 }))], { "heap 1": "11", "heap 2": "11" });
        const vai = bin(4, bin(6));
        foto(3, "Ordem 0: há duas árvores, a do 6 e a do 4. Ligadas, elas viram uma B1. É o “vai um” da soma, e nenhuma B0 fica.", [desenho("Vai um: B1", vai, { atual: [4, 6] }), desenho("Heap 1: B1", h1[1]), desenho("Heap 2: B1", h2[1])], { i: 0 });
        const b2 = bin(2, bin(8), bin(3, bin(5)));
        foto(4, "Ordem 1: agora há três. A que veio da conta anterior fica. As outras duas são ligadas e viram uma B2.", [desenho("Fica: B1", vai, { marcados: [4, 6] }), desenho("Vai um: B2", b2, { atual: [2, 3, 5, 8] })], { i: 1 });
        foto(6, "O resultado tem uma B1 e uma B2: 2 + 4 = 6 nós. Em binário, 11 + 11 = 110. Foram só 2 ligações.", arvoresDe([null, vai, b2]), { resultado: "110" });
      },
    },
    primeira: {
      titulo: "Erro: olhar só a primeira árvore",
      codigo: ["return arvores[0]->chave;"],
      rodar(foto) {
        const h = [bin(7), null, bin(2, bin(8), bin(3, bin(5)))];
        foto(0, "Qual é o menor? Em cada árvore, ele está na raiz. Mas há uma raiz para cada árvore, e elas não estão em ordem.", arvoresDe(h, { marcados: [7, 2] }));
        foto(0, "Este programa olha só a primeira raiz e responde 7. É preciso olhar todas. São poucas: com mil nós, no máximo 10.", arvoresDe(h, { marcados: [2], errado: 7 }), {}, "o menor é o 2, e não o 7");
      },
    },
    soltar: {
      titulo: "Remover o menor: soltar os filhos",
      codigo: ["acha a menor raiz", "tira a árvore dela do heap", "os filhos viram outro heap", "une os dois heaps"],
      rodar(foto) {
        const h = [bin(7), null, bin(2, bin(8), bin(3, bin(5)))];
        foto(0, "O heap tem 5 nós: uma B0 e uma B2. As raízes são 7 e 2, e a menor é o 2.", arvoresDe(h, { atual: [2], marcados: [7] }));
        foto(2, "O 2 sai. Os filhos dele já são árvores binomiais, uma B0 e uma B1: juntos, são outro heap.", [desenho("Heap: B0", h[0]), desenho("Filho: B0", bin(8), { atual: [8] }), desenho("Filho: B1", bin(3, bin(5)), { atual: [3, 5] })]);
        foto(3, "Agora é a união. Ordem 0: o 7 e o 8 se ligam numa B1.", [desenho("Vai um: B1", bin(7, bin(8)), { atual: [7, 8] }), desenho("Filho: B1", bin(3, bin(5)))]);
        foto(3, "Ordem 1: as duas B1 se ligam. O 3 é menor que o 7 e fica na raiz. Sobrou uma B2, com 4 nós.", arvoresDe([null, null, bin(3, bin(5), bin(7, bin(8)))], { atual: [3], marcados: [7] }));
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, desenhos, variaveis = {}, falha = null) => fotos.push({ linha, texto, falha, desenhos, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
