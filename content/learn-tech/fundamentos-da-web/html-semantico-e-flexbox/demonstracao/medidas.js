// As contas do flexbox e do grid, para uma linha só, em pixels.
globalThis.Medidas = (() => {
  const soma = (lista) => lista.reduce((t, n) => t + n, 0);

  // Reparte a largura entre os itens: { base, cresce, encolhe, minimo }.
  function repartir(largura, itens, vao = 0) {
    const util = largura - vao * Math.max(0, itens.length - 1);
    const minimo = (i) => Math.max(i.base, i.minimo ?? 0);
    const cresce = soma(itens.map(minimo)) < util;
    const fator = (i) => (cresce ? i.cresce : i.encolhe * i.base);
    const tamanhos = itens.map(minimo);
    // Fica de fora quem não muda e, ao encolher, quem já está no mínimo.
    const livres = new Set([...itens.keys()].filter((k) => fator(itens[k]) > 0 && (cresce || itens[k].base === tamanhos[k])));
    const sobraDe = () => util - soma(itens.map((i, k) => (livres.has(k) ? i.base : tamanhos[k])));
    const inicial = sobraDe();
    while (livres.size) {
      const lista = [...livres];
      const pesos = soma(lista.map((k) => (cresce ? itens[k].cresce : itens[k].encolhe)));
      let sobra = sobraDe();
      // Fatores que somam menos de 1 usam só aquela parte do espaço.
      if (pesos < 1 && Math.abs(inicial * pesos) < Math.abs(sobra)) sobra = inicial * pesos;
      const fatores = soma(lista.map((k) => fator(itens[k])));
      const presos = [];
      for (const k of lista) {
        const quer = itens[k].base + (sobra * fator(itens[k])) / fatores;
        tamanhos[k] = Math.max(quer, itens[k].minimo ?? 0);
        if (tamanhos[k] > quer) presos.push(k);
      }
      if (!presos.length) break;
      presos.forEach((k) => livres.delete(k));
    }
    return tamanhos;
  }

  // Em que linha cada item cai, com flex-wrap: wrap.
  function quebrar(largura, bases, vao = 0) {
    const linhas = [[]];
    let usado = 0;
    bases.forEach((base, k) => {
      const linha = linhas.at(-1);
      const precisa = base + (linha.length ? vao : 0);
      if (linha.length && usado + precisa > largura) {
        linhas.push([k]);
        usado = base;
      } else {
        linha.push(k);
        usado += precisa;
      }
    });
    return linhas;
  }

  // Onde cada item começa, conforme o justify-content.
  function justificar(largura, tamanhos, modo, vao = 0) {
    const n = tamanhos.length;
    const sobra = largura - soma(tamanhos) - vao * (n - 1);
    const distribui = modo.startsWith("space-") && sobra >= 0;
    const [inicio, entre] = {
      "flex-start": [0, 0],
      center: [sobra / 2, 0],
      "flex-end": [sobra, 0],
      "space-between": [0, distribui && n > 1 ? sobra / (n - 1) : 0],
      "space-around": distribui ? [sobra / n / 2, sobra / n] : [0, 0],
      "space-evenly": distribui ? [sobra / (n + 1), sobra / (n + 1)] : [0, 0],
    }[modo];
    let x = inicio;
    return tamanhos.map((t) => {
      const aqui = x;
      x += t + vao + entre;
      return aqui;
    });
  }

  // Faixas do grid: "200px 1fr 2fr". Vale para conteúdo que cabe na faixa.
  function faixas(largura, texto, vao = 0) {
    const lista = texto.trim().split(/\s+/).map((f) => /^(\d+(?:\.\d+)?)(px|fr)$/.exec(f)?.slice(1));
    if (lista.includes(undefined)) throw new Error("use só px e fr");
    const fixo = soma(lista.map(([n, u]) => (u === "px" ? Number(n) : 0)));
    const partes = soma(lista.map(([n, u]) => (u === "fr" ? Number(n) : 0)));
    const sobra = Math.max(0, largura - fixo - vao * (lista.length - 1));
    return lista.map(([n, u]) => (u === "px" ? Number(n) : (sobra * n) / Math.max(1, partes)));
  }

  return { repartir, quebrar, justificar, faixas };
})();
