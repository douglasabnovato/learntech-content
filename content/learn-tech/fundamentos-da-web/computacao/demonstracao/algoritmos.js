// Os algoritmos da aula. Cada um conta o próprio trabalho.
globalThis.Algoritmos = (() => {
  // ---- Procurar
  function sequencial(lista, alvo) {
    for (let i = 0; i < lista.length; i++) if (lista[i] === alvo) return { posicao: i, comparacoes: i + 1 };
    return { posicao: -1, comparacoes: lista.length };
  }
  function binaria(lista, alvo) {
    let [de, ate, comparacoes] = [0, lista.length - 1, 0];
    const passos = [];
    while (de <= ate) {
      const meio = Math.floor((de + ate) / 2);
      comparacoes++;
      passos.push([de, meio, ate]);
      if (lista[meio] === alvo) return { posicao: meio, comparacoes, passos };
      if (lista[meio] < alvo) de = meio + 1;
      else ate = meio - 1;
    }
    return { posicao: -1, comparacoes, passos };
  }

  // ---- Ordenar
  function bolha(entrada) {
    const lista = [...entrada];
    let comparacoes = 0;
    for (let fim = lista.length - 1; fim > 0; ) {
      let ultima = 0;
      for (let j = 0; j < fim; j++) {
        comparacoes++;
        if (lista[j] > lista[j + 1]) {
          [lista[j], lista[j + 1]] = [lista[j + 1], lista[j]];
          ultima = j;
        }
      }
      fim = ultima;
    }
    return { lista, comparacoes };
  }
  function selecao(entrada) {
    const lista = [...entrada];
    let comparacoes = 0;
    for (let i = 0; i < lista.length - 1; i++) {
      let menor = i;
      for (let j = i + 1; j < lista.length; j++) {
        comparacoes++;
        if (lista[j] < lista[menor]) menor = j;
      }
      [lista[i], lista[menor]] = [lista[menor], lista[i]];
    }
    return { lista, comparacoes };
  }
  function intercalacao(entrada) {
    let comparacoes = 0;
    const ordenar = (l) => {
      if (l.length < 2) return l;
      const meio = Math.floor(l.length / 2);
      const [a, b] = [ordenar(l.slice(0, meio)), ordenar(l.slice(meio))];
      const junta = [];
      let [i, j] = [0, 0];
      while (i < a.length && j < b.length) {
        comparacoes++;
        junta.push(b[j] < a[i] ? b[j++] : a[i++]);
      }
      return [...junta, ...a.slice(i), ...b.slice(j)];
    };
    return { lista: ordenar([...entrada]), comparacoes };
  }

  // ---- Corrigir erros: Hamming (7, 4). As posições 1, 2 e 4 são de conferência.
  const paridade = (bits, p) => bits.reduce((soma, bit, i) => ((i + 1) & p ? soma ^ bit : soma), 0);
  function proteger([a, b, c, d]) {
    const bits = [0, 0, a, 0, b, c, d];
    for (const p of [1, 2, 4]) bits[p - 1] = paridade(bits, p);
    return bits;
  }
  function corrigir(recebidos) {
    const bits = [...recebidos];
    const posicao = [1, 2, 4].reduce((soma, p) => soma + (paridade(bits, p) ? p : 0), 0);
    if (posicao) bits[posicao - 1] ^= 1;
    return { posicao, bits, dados: [bits[2], bits[4], bits[5], bits[6]] };
  }

  // ---- Evoluir: um algoritmo genético para encher a mochila
  const sorteador = (semente) => {
    let s = semente >>> 0 || 1;
    return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32;
  };
  const peso = (itens, genes) => itens.reduce((soma, item, i) => soma + (genes[i] ? item.peso : 0), 0);
  const valor = (itens, genes) => itens.reduce((soma, item, i) => soma + (genes[i] ? item.valor : 0), 0);
  const nota = (itens, limite, genes) => (peso(itens, genes) > limite ? 0 : valor(itens, genes));
  function evoluir({ itens, limite, semente = 1, geracoes = 30, tamanho = 12, mutacao = 0.05 }) {
    const r = sorteador(semente);
    const novo = () => itens.map(() => (r() < 0.5 ? 1 : 0));
    const avaliar = (genes) => ({ genes, nota: nota(itens, limite, genes) });
    let povo = Array.from({ length: tamanho }, () => avaliar(novo()));
    const historia = [];
    for (let g = 0; ; g++) {
      povo.sort((a, b) => b.nota - a.nota);
      historia.push(povo[0]);
      if (g === geracoes) return historia;
      // Um torneio: entre três sorteados, o melhor vira pai.
      const pai = () => [0, 0, 0].map(() => povo[Math.floor(r() * tamanho)]).reduce((a, b) => (b.nota > a.nota ? b : a)).genes;
      const filhos = [povo[0]];
      while (filhos.length < tamanho) {
        const [a, b, corte] = [pai(), pai(), 1 + Math.floor(r() * (itens.length - 1))];
        filhos.push(avaliar(a.map((gene, i) => (i < corte ? gene : b[i])).map((gene) => (r() < mutacao ? 1 - gene : gene))));
      }
      povo = filhos;
    }
  }
  // Tenta todas as combinações. Só dá para poucos itens.
  function todas(itens, limite) {
    let melhor = { nota: -1 };
    for (let n = 0; n < 2 ** itens.length; n++) {
      const genes = itens.map((_, i) => (n >> i) & 1);
      const valeu = nota(itens, limite, genes);
      if (valeu > melhor.nota) melhor = { genes, nota: valeu };
    }
    return { ...melhor, tentativas: 2 ** itens.length };
  }

  // ---- Desenhar em 3D
  const CUBO = { pontos: [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [n & 1 ? 1 : -1, n & 2 ? 1 : -1, n & 4 ? 1 : -1]), arestas: [] };
  for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) if (!(a & bit)) CUBO.arestas.push([a, a | bit]);
  function girar([x, y, z], graus) {
    const g = (graus * Math.PI) / 180;
    return [x * Math.cos(g) + z * Math.sin(g), y, z * Math.cos(g) - x * Math.sin(g)];
  }
  // A câmera está em z = distância e olha para o centro. O que está longe fica menor.
  function projetar([x, y, z], { distancia, abertura = 45, perspectiva = true }) {
    const escala = 1 / Math.tan((abertura * Math.PI) / 360) / (perspectiva ? distancia - z : distancia);
    return [x * escala, y * escala];
  }

  return { sequencial, binaria, bolha, selecao, intercalacao, proteger, corrigir, sorteador, peso, valor, evoluir, todas, CUBO, girar, projetar };
})();
