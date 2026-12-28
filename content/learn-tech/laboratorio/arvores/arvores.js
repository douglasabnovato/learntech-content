// Roda as operações de árvore e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Arvores = (() => {
  const no = (valor, esq = null, dir = null) => ({ valor, esq, dir });

  function inserir(raiz, valor) {
    if (!raiz) return no(valor);
    if (valor < raiz.valor) raiz.esq = inserir(raiz.esq, valor);
    else raiz.dir = inserir(raiz.dir, valor);
    return raiz;
  }
  const comValores = (...valores) => valores.reduce(inserir, null);
  const altura = (p) => (p ? 1 + Math.max(altura(p.esq), altura(p.dir)) : -1);

  // Cada nó ganha uma coluna, na ordem da esquerda para a direita, e uma linha, que é o nível.
  function desenho(raiz, { atual = null, marcados = [], errado = null }) {
    const nos = [];
    const linhas = [];
    const frases = [];
    const andar = (p, nivel) => {
      if (!p) return null;
      const e = andar(p.esq, nivel + 1);
      const eu = { valor: String(p.valor), coluna: nos.length, nivel, estado: p === errado ? "errado" : p === atual ? "atual" : marcados.includes(p) ? "marcado" : "" };
      nos.push(eu);
      const d = andar(p.dir, nivel + 1);
      for (const filho of [e, d]) if (filho) linhas.push([eu, filho]);
      if (e || d) frases.push([nivel, `${eu.valor} tem ${[e && `${e.valor} à esquerda`, d && `${d.valor} à direita`].filter(Boolean).join(" e ")}`]);
      return eu;
    };
    andar(raiz, 0);
    // Nível por nível. Dentro do nível, a ordem já é da esquerda para a direita.
    const pais = frases.sort((a, b) => a[0] - b[0]).map(([, frase]) => `${frase}. `).join("");
    const folhas = nos.filter((n) => !linhas.some(([pai]) => pai === n));
    const fim = folhas.length === 1 ? `O ${folhas[0].valor} é folha.` : "Os outros são folhas.";
    return { nos, linhas, descricao: nos.length === 0 ? "Árvore vazia." : pais ? pais + fim : `Só a raiz, ${nos[0].valor}.` };
  }

  const PADRAO = () => comValores(50, 30, 70, 20, 40, 60, 80);
  const percurso = (nome, ordem) => ({
    pre: [`void ${nome}(const No* p) {`, "    if (!p) return;", "    visitar(p);", `    ${nome}(p->esq);`, `    ${nome}(p->dir);`, "}"],
    em: [`void ${nome}(const No* p) {`, "    if (!p) return;", `    ${nome}(p->esq);`, "    visitar(p);", `    ${nome}(p->dir);`, "}"],
    pos: [`void ${nome}(const No* p) {`, "    if (!p) return;", `    ${nome}(p->esq);`, `    ${nome}(p->dir);`, "    visitar(p);", "}"],
  }[ordem]);

  function percorrer(ordem, linha, abertura, motivo, fecho) {
    return (foto) => {
      const raiz = PADRAO();
      const visitados = [];
      const mostrar = (l, texto, atual = null) => foto(l, texto, raiz, { atual, marcados: visitados.slice() }, { visitados: visitados.map((p) => p.valor).join(", ") || "nenhum" });
      mostrar(0, abertura);
      const visitar = (p) => {
        visitados.push(p);
        const folha = !p.esq && !p.dir;
        mostrar(linha, `${motivo(p, folha)}${visitados.length === 7 ? ` ${fecho}` : ""}`, p);
      };
      const andar = (p) => {
        if (!p) return;
        if (ordem === "pre") visitar(p);
        andar(p.esq);
        if (ordem === "em") visitar(p);
        andar(p.dir);
        if (ordem === "pos") visitar(p);
      };
      andar(raiz);
    };
  }

  function buscar(valor) {
    return (foto) => {
      const raiz = PADRAO();
      const caminho = [];
      const mostrar = (linha, texto, atual) => foto(linha, texto, raiz, { atual, marcados: caminho.slice() }, { "nós visitados": String(caminho.length) });
      mostrar(0, `Procuramos o ${valor}. A busca começa sempre pela raiz.`, null);
      let p = raiz;
      while (p) {
        caminho.push(p);
        if (p.valor === valor) {
          mostrar(4, `Achou o ${valor} depois de olhar ${caminho.length} dos 7 nós.`, p);
          return;
        }
        const menor = valor < p.valor;
        mostrar(menor ? 2 : 3, `${valor} é ${menor ? "menor" : "maior"} que ${p.valor}. Tudo o que está à ${menor ? "direita" : "esquerda"} dele pode ser ignorado.`, p);
        p = menor ? p.esq : p.dir;
      }
      mostrar(4, `Não há mais para onde ir: o ${valor} não está na árvore. Se fosse inserido, entraria exatamente aqui.`, null);
    };
  }
  const CODIGO_BUSCA = ["const No* p = raiz;", "while (p && p->valor != x)", "    if (x < p->valor) p = p->esq;", "    else p = p->dir;", "return p;"];

  // Cada cena recebe foto(linha, texto, raiz, marcas, saida, falha).
  const CENAS = {
    pre: {
      titulo: "Pré-ordem: o nó antes dos filhos",
      codigo: percurso("pre", "pre"),
      rodar: percorrer("pre", 2, "Primeiro o nó, depois a esquerda, depois a direita.", (p, folha) => (folha ? `Visita o ${p.valor}, que é uma folha.` : `Visita o ${p.valor} antes de descer para os filhos.`), "O pai sempre apareceu antes dos filhos."),
    },
    em: {
      titulo: "Em ordem: esquerda, nó, direita",
      codigo: percurso("em", "em"),
      rodar: percorrer("em", 3, "O nó só é visitado depois de tudo o que está à esquerda dele.", (p, folha) => (folha ? `Visita o ${p.valor}, que é uma folha.` : `A esquerda do ${p.valor} acabou. Agora é a vez dele.`), "Os valores saíram em ordem crescente, porque esta árvore é de busca."),
    },
    pos: {
      titulo: "Pós-ordem: os filhos antes do nó",
      codigo: percurso("pos", "pos"),
      rodar: percorrer("pos", 4, "O nó espera os dois lados terminarem.", (p, folha) => (folha ? `Visita o ${p.valor}, que é uma folha.` : `Os dois filhos do ${p.valor} já foram. Agora é a vez dele.`), "É a ordem certa para devolver a memória: ninguém some antes dos filhos."),
    },
    largura: {
      titulo: "Em largura: nível por nível, com uma fila",
      codigo: ["fila.entrar(raiz);", "while (!fila.vazia()) {", "  const No* p = fila.sair();", "  visitar(p);", "  if (p->esq) fila.entrar(p->esq);", "  if (p->dir) fila.entrar(p->dir);", "}"],
      rodar(foto) {
        const raiz = PADRAO();
        const fila = [raiz];
        const visitados = [];
        const mostrar = (linha, texto, atual) => foto(linha, texto, raiz, { atual, marcados: visitados.slice() }, { fila: fila.map((p) => p.valor).join(", ") || "vazia", visitados: visitados.map((p) => p.valor).join(", ") || "nenhum" });
        mostrar(0, "A raiz é a primeira da fila.", null);
        while (fila.length) {
          const p = fila.shift();
          visitados.push(p);
          const filhos = [p.esq, p.dir].filter(Boolean);
          fila.push(...filhos);
          mostrar(filhos.length ? 5 : 3, filhos.length ? `Sai o ${p.valor}. Os filhos dele entram no fim da fila.` : `Sai o ${p.valor}, que não tem filhos.${fila.length ? "" : " A fila acabou, e a árvore também."}`, p);
        }
      },
    },
    achar: { titulo: "Buscar o 60", codigo: CODIGO_BUSCA, rodar: buscar(60) },
    naoAchar: { titulo: "Buscar o 45, que não está lá", codigo: CODIGO_BUSCA, rodar: buscar(45) },
    folha: {
      titulo: "Remover um nó com um filho só",
      codigo: ["// remover o 40", "if (!alvo->esq)", "    alvo = alvo->dir;", "else if (!alvo->dir)", "    alvo = alvo->esq;"],
      rodar(foto) {
        const raiz = comValores(50, 30, 70, 20, 40, 45);
        const alvo = raiz.esq.dir;
        foto(0, "O 40 tem um filho só, o 45.", raiz, { atual: alvo }, {});
        foto(1, "Não há ninguém à esquerda do 40. O filho da direita pode subir.", raiz, { atual: alvo, marcados: [alvo.dir] }, {});
        raiz.esq.dir = alvo.dir;
        foto(2, "O 30 passa a apontar para o 45. A ordem continua certa, porque o 45 já era maior que 30 e menor que 50. Uma folha sai do mesmo jeito: o que sobe é nada.", raiz, { atual: raiz.esq.dir }, {});
      },
    },
    doisFilhos: {
      titulo: "Remover um nó com dois filhos",
      codigo: ["// remover o 50", "No* m = alvo->dir;", "while (m->esq) m = m->esq;", "alvo->valor = m->valor;", "// tirar o nó antigo de m"],
      rodar(foto) {
        const raiz = PADRAO();
        foto(0, "O 50 tem dois filhos, e só um pode subir. A saída é trocar o valor, e não o nó.", raiz, { atual: raiz }, {});
        foto(1, "Quem toma o lugar é o menor da direita. Ele é maior que toda a esquerda e menor que o resto da direita.", raiz, { atual: raiz, marcados: [raiz.dir] }, {});
        const m = raiz.dir.esq;
        foto(2, "O menor fica descendo sempre para a esquerda: é o 60.", raiz, { atual: raiz, marcados: [raiz.dir, m] }, {});
        raiz.valor = m.valor;
        foto(3, "O valor 60 é copiado para cima. Por um momento, há dois.", raiz, { atual: raiz, marcados: [m] }, {});
        raiz.dir.esq = m.dir;
        foto(4, "O 60 antigo não tem filho à esquerda, e sai como na cena anterior.", raiz, { atual: raiz }, {});
      },
    },
    lista: {
      titulo: "Inserir em ordem: a árvore vira uma lista",
      codigo: ["for (int x : {10, 20, 30, 40, 50})", "    arvore.inserir(x);"],
      rodar(foto) {
        let raiz = null;
        const mostrar = (texto, atual) => foto(1, texto, raiz, { atual }, { altura: String(altura(raiz)) });
        for (const x of [10, 20, 30, 40, 50]) {
          raiz = inserir(raiz, x);
          let ultimo = raiz;
          while (ultimo.dir) ultimo = ultimo.dir;
          mostrar({ 10: "O 10 é a raiz.", 20: "O 20 é maior e vai para a direita.", 50: "Cada nó tem um filho só. Buscar o 50 olha os 5 nós, como numa lista. Com a ordem 30, 10, 40, 20, 50, a altura seria 2." }[x] ?? `O ${x} é maior que todos e vai para a direita de novo.`, ultimo);
        }
      },
    },
    soFilhos: {
      titulo: "Erro: conferir só os filhos",
      codigo: ["bool ok(const No* p) {", "  if (!p) return true;", "  No *e = p->esq, *d = p->dir;", "  int v = p->valor;", "  if (e && e->valor >= v) return false;", "  if (d && d->valor <= v) return false;", "  return ok(e) && ok(d);", "}"],
      rodar(foto) {
        const raiz = no(50, no(30, no(20), no(60)), no(70));
        const vistos = [];
        foto(0, "Esta função quer saber se a árvore é de busca. Ela compara cada nó só com os filhos.", raiz, {}, { resposta: "?" });
        for (const [p, texto] of [[raiz, "30 é menor que 50, e 70 é maior. Tudo certo aqui."], [raiz.esq, "20 é menor que 30, e 60 é maior. Tudo certo aqui também."], [raiz.dir, "O 70 e o 20 não têm filhos. Nada a conferir."]]) {
          vistos.push(p);
          foto(6, texto, raiz, { atual: p, marcados: vistos.slice() }, { resposta: "?" });
        }
        foto(6, "A resposta é sim. Mas o 60 está do lado esquerdo do 50. Uma busca pelo 60 iria para a direita e não o acharia.", raiz, { errado: raiz.esq.dir }, { resposta: "sim" }, "a função aprovou uma árvore que não é de busca");
      },
    },
  };

  function rodar(nome) {
    const { titulo, codigo, rodar: acao } = CENAS[nome];
    const fotos = [];
    acao((linha, texto, raiz, marcas, saida, falha = null) =>
      fotos.push({ linha, texto, falha, arvore: desenho(raiz, marcas), saida: Object.entries(saida).map(([n, valor]) => ({ nome: n, valor })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
