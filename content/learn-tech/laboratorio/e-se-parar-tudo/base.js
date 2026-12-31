// Guarda as fotos de um método enquanto ele roda, para a pessoa ir e voltar. Sem tela.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Passos = (() => {
  // Cada cena roda de verdade e chama foto() a cada passo. O que ela entrega é copiado, para o passo seguinte não mudar o anterior.
  function motor(cenas) {
    return {
      cenas: Object.keys(cenas),
      rodar(nome) {
        const c = cenas[nome];
        const fotos = [];
        c.rodar((linha, texto, fileiras, saida = [], desenho = null) => fotos.push(JSON.parse(JSON.stringify({ linha, texto, fileiras, saida, desenho }))));
        return { titulo: c.titulo, codigo: c.codigo, fotos };
      },
    };
  }
  // { lang: "en" } diz que o nome do item, ou o valor da conta, está em inglês. Sem isso, nada muda.
  const item = (nome, detalhe = "", estado = "", { lang } = {}) => ({ nome: String(nome), detalhe: String(detalhe), estado, ...(lang && { lang }) });
  const conta = (nome, valor, { lang } = {}) => ({ nome, valor: String(valor), ...(lang && { lang }) });

  /* Desenha uma árvore de busca. Cada chave tem a sua coluna, a mesma na cena toda: o que muda é a altura.
     "niveis" reserva o espaço da árvore mais alta, para a página não pular. */
  function arvore(raiz, chaves, niveis, estados = {}, detalhe = () => "") {
    const coluna = (n) => 22 + (276 * chaves.indexOf(n)) / Math.max(chaves.length - 1, 1);
    const nos = [];
    const ligacoes = [];
    const frases = [];
    (function descer(no, nivel) {
      if (no === null) return;
      nos.push({ nome: String(no.n), detalhe: String(detalhe(no)), x: coluna(no.n), y: 20 + 40 * nivel, estado: estados[no.n] ?? "" });
      const filhos = [no.esq && `${no.esq.n} à esquerda`, no.dir && `${no.dir.n} à direita`].filter(Boolean);
      if (filhos.length) frases.push(`${no.n} tem ${filhos.join(" e ")}`);
      for (const f of [no.esq, no.dir]) if (f) ligacoes.push({ x1: coluna(no.n), y1: 20 + 40 * nivel, x2: coluna(f.n), y2: 60 + 40 * nivel, estado: "", peso: "" });
      descer(no.esq, nivel + 1);
      descer(no.dir, nivel + 1);
    })(raiz, 0);
    const descricao = raiz === null ? "Árvore vazia." : `Árvore com ${raiz.n} no topo. ${frases.join("; ")}${frases.length ? "." : ""}`;
    return { alto: 40 * niveis, nos, ligacoes, descricao };
  }

  /* Desenha um mapa. "lugares" dá a posição de cada nome, e "ruas" são pares, com minutos ou sem. */
  function mapa(lugares, ruas, alto, estados = {}, destaque = () => "", detalhe = () => "", comSentido = false) {
    const nos = Object.entries(lugares).map(([nome, [x, y]]) => ({ nome, detalhe: String(detalhe(nome)), x, y, estado: estados[nome] ?? "" }));
    const ligacoes = ruas.map(([a, b, peso = ""]) => ({ x1: lugares[a][0], y1: lugares[a][1], x2: lugares[b][0], y2: lugares[b][1], estado: destaque(a, b), peso: String(peso), seta: comSentido }));
    const soltos = Object.keys(lugares).filter((l) => !ruas.some(([a, b]) => a === l || b === l));
    const descricao = `${ruas.length ? "Mapa. " : "Mapa sem ruas desenhadas"}${ruas.map(([a, b, peso]) => `${comSentido ? `de ${a} para ${b}` : `${a} e ${b}`}${peso === undefined ? "" : `, ${peso}`}`).join("; ")}.${soltos.length ? ` Sem rua no desenho: ${soltos.join(", ")}.` : ""}`;
    return { alto, nos, ligacoes, descricao };
  }
  return { motor, item, conta, arvore, mapa };
})();
