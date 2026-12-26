// Os três quebra-cabeças da aula, resolvidos por computador.
globalThis.Quebra = (() => {
  // Hanói: para levar n discos, leve n-1 para o apoio, mova o maior e leve os n-1 de volta.
  function hanoi(n, de = "A", para = "C", apoio = "B") {
    return n === 0 ? [] : [...hanoi(n - 1, de, apoio, para), [de, para], ...hanoi(n - 1, apoio, para, de)];
  }

  // Jarras: procura em largura. O primeiro caminho que chega é um dos mais curtos.
  function jarras(tamanhos, inicio, alvo) {
    const chave = (e) => e.join();
    const antes = new Map([[chave(inicio), null]]);
    const fila = [inicio];
    for (const estado of fila) {
      if (chave(estado) === chave(alvo)) {
        const caminho = [];
        for (let e = estado; e; e = antes.get(chave(e))) caminho.unshift(e);
        return caminho;
      }
      for (const de of estado.keys()) {
        for (const para of estado.keys()) {
          const passa = Math.min(estado[de], tamanhos[para] - estado[para]);
          if (de === para || passa === 0) continue;
          const novo = [...estado];
          novo[de] -= passa;
          novo[para] += passa;
          if (antes.has(chave(novo))) continue;
          antes.set(chave(novo), estado);
          fila.push(novo);
        }
      }
    }
    return null;
  }

  // Moedas: cada pesagem tem três respostas, e divide o grupo em três.
  // Devolve {falsa, pesagens} para a moeda leve na posição dada.
  function moedas(quantas, leve) {
    let grupo = Array.from({ length: quantas }, (_, i) => i + 1);
    const pesagens = [];
    while (grupo.length > 1) {
      const terco = Math.ceil(grupo.length / 3);
      const lado = grupo.length - 2 * terco < 0 ? 1 : terco;
      const [a, b, fora] = [grupo.slice(0, lado), grupo.slice(lado, 2 * lado), grupo.slice(2 * lado)];
      grupo = a.includes(leve) ? a : b.includes(leve) ? b : fora;
      pesagens.push({ a, b, sobrou: grupo });
    }
    return { falsa: grupo[0], pesagens };
  }
  return { hanoi, jarras, moedas };
})();
