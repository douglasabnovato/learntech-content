// Lê um trecho de HTML, monta a árvore e aponta os problemas mais comuns. É um conferidor de estudo, e não um navegador.
globalThis.Analise = (() => {
  const VAZIOS = new Set("area base br col embed hr img input link meta source track wbr".split(" "));
  const SO_TEXTO = new Set("script style title textarea".split(" "));
  const FECHO_OPCIONAL = new Set("html head body p li dt dd tr td th thead tbody tfoot option caption colgroup".split(" "));
  const NAO_CABE_NO_P = new Set("address article aside blockquote details div dl fieldset figure footer form h1 h2 h3 h4 h5 h6 header hr main nav ol p pre section table ul".split(" "));
  const PAIS = { li: ["ul", "ol", "menu"], tr: ["table", "thead", "tbody", "tfoot"], td: ["tr"], th: ["tr"], caption: ["table"], dt: ["dl", "div"], dd: ["dl", "div"], figcaption: ["figure"], summary: ["details"] };

  // Ao abrir um destes, o navegador fecha sozinho os irmãos que ficaram abertos, até a lista ou a tabela.
  const PARTES = "thead tbody tfoot".split(" ");
  const CELULAS = ["td", "th"];
  const FECHA = { li: ["li"], dt: ["dt", "dd"], dd: ["dt", "dd"], td: CELULAS, th: CELULAS, tr: ["tr", ...CELULAS, "caption"] };
  for (const parte of PARTES) FECHA[parte] = [...PARTES, ...FECHA.tr];
  const PAREDES = new Set("ul ol menu dl table".split(" "));

  function lerAtributos(texto) {
    const atributos = {};
    for (const [, nome, aspas, simples, solto] of texto.matchAll(/([^\s=\/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>]+)))?/g)) {
      atributos[nome.toLowerCase()] ??= aspas ?? simples ?? solto ?? "";
    }
    return atributos;
  }

  function pedacos(html) {
    const lista = [];
    const padrao = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/([a-z][\w-]*)\s*>|<([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/gi;
    let fim = 0;
    const texto = (t) => t.trim() && lista.push({ tipo: "texto", texto: t.trim().replace(/\s+/g, " ") });
    for (let achado; (achado = padrao.exec(html)); ) {
      texto(html.slice(fim, achado.index));
      fim = padrao.lastIndex;
      const [inteiro, fecha, abre, resto] = achado;
      if (fecha) lista.push({ tipo: "fecha", nome: fecha.toLowerCase() });
      else if (abre) {
        const nome = abre.toLowerCase();
        lista.push({ tipo: "abre", nome, atributos: lerAtributos(resto) });
        if (SO_TEXTO.has(nome)) {
          const resta = html.slice(fim);
          const onde = resta.search(new RegExp(`</${nome}\\s*>`, "i"));
          const ate = onde < 0 ? resta.length : onde;
          texto(resta.slice(0, ate));
          fim = padrao.lastIndex = fim + ate;
        }
      } else if (/^<!doctype/i.test(inteiro)) lista.push({ tipo: "doctype" });
    }
    texto(html.slice(fim));
    return lista;
  }

  function analisar(html, aoPassar = () => {}) {
    const raiz = { nome: "documento", filhos: [] };
    const abertos = [raiz];
    const problemas = [];
    const ids = new Set();
    const cruzados = [];
    let titulo = 0;
    const atual = () => abertos.at(-1);
    const faltou = (nome) => problemas.push(FECHO_OPCIONAL.has(nome) ? `Faltou </${nome}>. O navegador aceita, mas feche sempre.` : `Faltou </${nome}>.`);
    for (const p of pedacos(html)) {
      if (p.tipo === "texto") atual().filhos.push({ texto: p.texto });
      else if (p.tipo === "abre") {
        const { nome, atributos } = p;
        const parede = abertos.findLastIndex((e) => PAREDES.has(e.nome));
        const irmao = abertos.findIndex((e, i) => i > parede && FECHA[nome]?.includes(e.nome));
        while (irmao > 0 && abertos.length > irmao) faltou(abertos.pop().nome);
        const paragrafo = abertos.findLastIndex((e) => e.nome === "p");
        if (paragrafo > 0 && NAO_CABE_NO_P.has(nome)) {
          problemas.push(`<${nome}> não cabe dentro de <p>: o navegador fecha o parágrafo antes.`);
          while (abertos.length > paragrafo) cruzados.push(abertos.pop().nome);
        }
        const pai = atual();
        if (PAIS[nome] && !PAIS[nome].includes(pai.nome)) problemas.push(`<${nome}> precisa estar direto em ${PAIS[nome].map((x) => `<${x}>`).join(" ou ")}.`);
        if (nome === "img" && !("alt" in atributos)) problemas.push("<img> sem o atributo alt.");
        if (nome === "a" && !("href" in atributos)) problemas.push("<a> sem href não é um link.");
        if (atributos.id !== undefined) {
          if (ids.has(atributos.id)) problemas.push(`O id "${atributos.id}" aparece mais de uma vez.`);
          ids.add(atributos.id);
        }
        const nivel = /^h([1-6])$/.exec(nome)?.[1];
        if (nivel) {
          if (Number(nivel) > titulo + 1) problemas.push(titulo ? `Boa prática: o título pulou de <h${titulo}> para <h${nivel}>.` : `Boa prática: o primeiro título é <h${nivel}>, e não <h1>.`);
          titulo = Number(nivel);
        }
        const elemento = { nome, atributos, filhos: [] };
        pai.filhos.push(elemento);
        if (!VAZIOS.has(nome)) abertos.push(elemento);
      } else if (p.tipo === "fecha") {
        if (VAZIOS.has(p.nome)) problemas.push(`<${p.nome}> não tem fechamento.`);
        else if (atual().nome === p.nome) abertos.pop();
        else if (abertos.slice(1).some((e) => e.nome === p.nome)) {
          while (atual().nome !== p.nome) {
            const { nome } = abertos.pop();
            cruzados.push(nome);
            problemas.push(FECHO_OPCIONAL.has(nome) ? `Faltou </${nome}>. O navegador aceita, mas feche sempre.` : `</${p.nome}> veio antes de </${nome}>: feche primeiro o que abriu por último.`);
          }
          abertos.pop();
        } else if (cruzados.includes(p.nome)) {
          cruzados.splice(cruzados.indexOf(p.nome), 1);
          if (p.nome === "p") {
            problemas.push("Este </p> não fecha nada: o parágrafo já tinha sido fechado. O navegador cria aqui um <p> vazio.");
            atual().filhos.push({ nome: "p", atributos: {}, filhos: [] });
          }
        }
        else problemas.push(`</${p.nome}> não tem abertura correspondente.`);
      }
      aoPassar({ pedaco: p, raiz, abertos: abertos.slice(1).map((e) => e.nome) });
    }
    for (const { nome } of abertos.slice(1).reverse()) faltou(nome);
    return { raiz, problemas };
  }

  // Uma linha por nó, com o nível de cada um.
  function linhas(raiz) {
    const saida = [];
    const andar = (no, nivel) => {
      saida.push({ nivel, texto: no.nome ? `<${no.nome}>` : `"${no.texto}"` });
      no.filhos?.forEach((f) => andar(f, nivel + 1));
    };
    raiz.filhos.forEach((f) => andar(f, 0));
    return saida;
  }

  const todos = (no) => [no, ...(no.filhos ?? []).flatMap(todos)].filter((n) => n.nome && n.nome !== "documento");

  // Uma tabela simples: a primeira linha tem os títulos das colunas.
  function lerCelula(raiz, linha, coluna) {
    const texto = (no) => no.texto ?? no.filhos.map(texto).join(" ");
    const trs = todos(raiz).filter((n) => n.nome === "tr").map((tr) => tr.filhos.filter((c) => c.nome));
    const celula = trs[linha][coluna];
    const titulos = [];
    if (trs[linha][0].nome === "th" && coluna > 0) titulos.push(texto(trs[linha][0]));
    if (trs[0][coluna].nome === "th" && linha > 0) titulos.push(texto(trs[0][coluna]));
    return [...titulos, texto(celula)].join(", ");
  }

  return { analisar, linhas, lerCelula, todos };
})();
