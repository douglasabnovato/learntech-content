// Um banco de dados pequeno, na memória, para a aula de SQL. Entende uma parte do SQL
// e segue o SQLite. É mais rigoroso em três pontos: recusa coluna fora do GROUP BY,
// recusa comparar número com texto e não aceita no WHERE um apelido dado no SELECT.
globalThis.Sql = (() => {
  class ErroSql extends Error {}
  const falhar = (texto) => {
    throw new ErroSql(texto);
  };

  // ---- Do texto às peças
  const PECAS = /\s+|--[^\n]*|(?<texto>'(?:[^']|'')*')|(?<numero>\d+(?:\.\d+)?)|(?<nome>[\p{L}_][\p{L}\p{N}_]*)|(?<sinal><>|!=|<=|>=|\|\||[-+*/%(),.;=<>])/uy;
  function separar(texto) {
    const pecas = [];
    PECAS.lastIndex = 0;
    for (let i = 0; i < texto.length; i = PECAS.lastIndex) {
      PECAS.lastIndex = i;
      const achado = PECAS.exec(texto);
      if (!achado) falhar(texto[i] === "'" ? "falta fechar as aspas simples" : `não entendi o sinal ${texto[i]}`);
      const { texto: t, numero, nome, sinal } = achado.groups;
      if (t) pecas.push({ tipo: "texto", valor: t.slice(1, -1).replaceAll("''", "'"), cru: t });
      else if (numero) pecas.push({ tipo: "numero", valor: Number(numero), cru: numero });
      else if (nome) pecas.push({ tipo: "nome", valor: nome, alto: nome.toUpperCase(), cru: nome });
      else if (sinal) pecas.push({ tipo: "sinal", alto: sinal, cru: sinal });
    }
    return pecas;
  }

  const RESERVADAS = new Set("SELECT FROM WHERE GROUP BY HAVING ORDER LIMIT OFFSET UNION ALL DISTINCT AS ON JOIN INNER LEFT RIGHT FULL OUTER CROSS AND OR NOT IN IS NULL LIKE BETWEEN EXISTS CASE WHEN THEN ELSE END ASC DESC INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DROP ALTER ADD PRIMARY KEY FOREIGN REFERENCES UNIQUE CHECK DEFAULT BEGIN COMMIT ROLLBACK".split(" "));
  const AGREGAM = new Set(["COUNT", "SUM", "AVG", "MIN", "MAX"]);
  const FUNCOES = {
    UPPER: [1, 1, (t) => t && String(t).toUpperCase()],
    LOWER: [1, 1, (t) => t && String(t).toLowerCase()],
    LENGTH: [1, 1, (t) => (t === null ? null : [...String(t)].length)],
    ROUND: [1, 2, (n, casas = 0) => (n === null || casas === null ? null : Math.sign(n) * Number(`${Math.round(`${Math.abs(n)}e${casas}`)}e-${casas}`) + 0)],
    SUBSTR: [2, 3, (t, inicio, tamanho = Infinity) => (t === null ? null : [...String(t)].slice(inicio - 1, inicio - 1 + tamanho).join(""))],
    COALESCE: [2, 99, (...v) => v.find((x) => x !== null) ?? null],
  };

  // ---- Das peças à árvore
  function lerComandos(texto) {
    const pecas = separar(texto);
    let i = 0;
    const ver = (...altos) => altos.every((a, k) => pecas[i + k]?.alto === a);
    const pegar = (...altos) => ver(...altos) && ((i += altos.length), true);
    const perto = () => (pecas[i] ? `perto de ${pecas[i].cru}` : "no fim do comando");
    const exigir = (...altos) => pegar(...altos) || falhar(`esperava ${altos.join(" ")} ${perto()}`);
    const nome = (oque) => (pecas[i]?.tipo === "nome" && !RESERVADAS.has(pecas[i].alto) ? pecas[i++].valor : falhar(`esperava ${oque} ${perto()}`));
    const lista = (ler) => {
      const itens = [ler()];
      while (pegar(",")) itens.push(ler());
      return itens;
    };
    const entre = (ler) => {
      exigir("(");
      const r = ler();
      exigir(")");
      return r;
    };
    const nomes = () => entre(() => lista(() => nome("uma coluna")));

    const binaria = (abaixo, sinais) => () => {
      let e = abaixo();
      for (let s; (s = sinais.find((x) => ver(x))); ) {
        i++;
        e = { t: "conta", op: s, a: e, b: abaixo() };
      }
      return e;
    };
    function atomo() {
      const p = pecas[i];
      if (!p) falhar("o comando acabou antes da hora");
      if (p.tipo === "texto" || p.tipo === "numero") return i++, { t: "valor", v: p.valor };
      if (pegar("NULL")) return { t: "valor", v: null };
      if (pegar("-")) return { t: "menos", a: atomo() };
      if (pegar("EXISTS")) return { t: "existe", q: entre(selecionar) };
      if (ver("(", "SELECT")) return { t: "sub", q: entre(selecionar) };
      if (ver("(")) return entre(expressao);
      if (pegar("CASE")) {
        const casos = [];
        while (pegar("WHEN")) {
          const se = expressao();
          exigir("THEN");
          casos.push({ se, entao: expressao() });
        }
        if (!casos.length) falhar(`esperava WHEN ${perto()}`);
        const senao = pegar("ELSE") ? expressao() : { t: "valor", v: null };
        exigir("END");
        return { t: "caso", casos, senao };
      }
      const n = nome("um valor ou uma coluna");
      if (pegar("(")) {
        const fn = n.toUpperCase();
        if (AGREGAM.has(fn)) {
          if (fn === "COUNT" && pegar("*", ")")) return { t: "agrega", fn, a: null };
          const e = { t: "agrega", fn, distinto: pegar("DISTINCT"), a: expressao() };
          exigir(")");
          return e;
        }
        if (!Object.hasOwn(FUNCOES, fn)) falhar(`não conheço a função ${n}`);
        const args = lista(expressao);
        exigir(")");
        if (args.length < FUNCOES[fn][0] || args.length > FUNCOES[fn][1]) falhar(`número errado de valores em ${fn}`);
        return { t: "funcao", fn, args };
      }
      return pegar(".") ? { t: "coluna", tab: n, nome: nome("uma coluna") } : { t: "coluna", nome: n };
    }
    const vezes = binaria(atomo, ["*", "/", "%"]);
    const soma = binaria(vezes, ["+", "-"]);
    function comparar() {
      let e = soma();
      for (;;) {
        const op = ["=", "<>", "!=", "<=", ">=", "<", ">"].find((x) => ver(x));
        if (op) {
          i++;
          e = { t: "compara", op: op === "!=" ? "<>" : op, a: e, b: soma() };
        } else if (pegar("IS")) {
          const nao = pegar("NOT");
          exigir("NULL");
          e = { t: "nulo", nao, a: e };
        } else {
          const nao = ver("NOT") && ["IN", "LIKE", "BETWEEN"].includes(pecas[i + 1]?.alto) && pegar("NOT");
          let r;
          if (pegar("IN")) r = ver("(", "SELECT") ? { t: "em", a: e, q: entre(selecionar) } : { t: "em", a: e, lista: entre(() => lista(expressao)) };
          else if (pegar("LIKE")) r = { t: "parece", a: e, b: soma() };
          else if (pegar("BETWEEN")) {
            const de = soma();
            exigir("AND");
            r = { t: "e", a: { t: "compara", op: ">=", a: e, b: de }, b: { t: "compara", op: "<=", a: structuredClone(e), b: soma() } };
          } else return e;
          e = nao ? { t: "nao", a: r } : r;
        }
      }
    }
    const negar = () => (pegar("NOT") ? { t: "nao", a: negar() } : comparar());
    function conjunto() {
      let e = negar();
      while (pegar("AND")) e = { t: "e", a: e, b: negar() };
      return e;
    }
    function expressao() {
      let e = conjunto();
      while (pegar("OR")) e = { t: "ou", a: e, b: conjunto() };
      return e;
    }

    function fonte(tipo) {
      const f = { tipo };
      if (ver("(")) f.q = entre(selecionar);
      else f.tabela = nome("uma tabela");
      const livre = pecas[i]?.tipo === "nome" && !RESERVADAS.has(pecas[i].alto);
      f.apelido = pegar("AS") || livre ? nome("um apelido") : (f.tabela ?? falhar("a consulta entre parênteses precisa de um apelido"));
      return f;
    }
    function nucleo() {
      exigir("SELECT");
      const c = { distinto: pegar("DISTINCT"), de: [], grupo: [] };
      c.colunas = lista(() => {
        if (pegar("*")) return { estrela: true };
        if (pecas[i]?.tipo === "nome" && pecas[i + 1]?.alto === "." && pecas[i + 2]?.alto === "*") return (i += 3), { estrela: true, tab: pecas[i - 3].valor };
        const inicio = i;
        const e = expressao();
        const cru = pecas.slice(inicio, i).map((p) => p.cru).join(" ").replace(/ ?([(.]) ?/g, "$1").replace(/ ([),])/g, "$1");
        const livre = pecas[i]?.tipo === "nome" && !RESERVADAS.has(pecas[i].alto);
        const apelido = pegar("AS") || livre ? nome("um apelido") : undefined;
        return { e, apelido, titulo: apelido ?? (e.t === "coluna" ? e.nome : cru) };
      });
      if (pegar("FROM")) {
        c.de.push(fonte("CROSS"));
        for (;;) {
          if (pegar(",") || pegar("CROSS", "JOIN")) {
            c.de.push(fonte("CROSS"));
            continue;
          }
          const lado = ["LEFT", "RIGHT", "FULL"].find((x) => pegar(x));
          if (lado) pegar("OUTER");
          else pegar("INNER");
          if (!pegar("JOIN")) {
            if (lado) falhar(`esperava JOIN ${perto()}`);
            break;
          }
          const f = fonte(lado ?? "INNER");
          if (!pegar("ON")) falhar(`falta o ON, que diz como ligar ${f.apelido}`);
          f.on = expressao();
          c.de.push(f);
        }
      }
      if (pegar("WHERE")) c.onde = expressao();
      if (pegar("GROUP", "BY")) c.grupo = lista(expressao);
      if (pegar("HAVING")) c.tendo = expressao();
      return c;
    }
    function selecionar() {
      const q = { partes: [nucleo()], todas: [], ordem: [] };
      while (pegar("UNION")) {
        q.todas.push(pegar("ALL"));
        q.partes.push(nucleo());
      }
      if (pegar("ORDER", "BY")) q.ordem = lista(() => ({ e: expressao(), desce: pegar("DESC") || (pegar("ASC"), false) }));
      const inteiro = () => (Number.isInteger(pecas[i]?.valor) ? pecas[i++].valor : falhar(`esperava um número inteiro ${perto()}`));
      if (pegar("LIMIT")) {
        q.limite = inteiro();
        if (pegar("OFFSET")) q.salto = inteiro();
      }
      return q;
    }

    const TIPOS = { INTEGER: "numero", INT: "numero", REAL: "numero", DECIMAL: "numero", TEXT: "texto", VARCHAR: "texto", CHAR: "texto", DATE: "texto" };
    function coluna(regras) {
      const c = { nome: nome("o nome de uma coluna"), padrao: null };
      const tipo = nome("o tipo da coluna").toUpperCase();
      c.tipo = TIPOS[tipo] ?? falhar(`não conheço o tipo ${tipo}. Use INTEGER, DECIMAL, VARCHAR, TEXT ou DATE`);
      c.inteiro = tipo.startsWith("INT");
      if (pegar("(")) {
        lista(() => (pecas[i]?.tipo === "numero" ? i++ : falhar(`esperava um tamanho ${perto()}`)));
        exigir(")");
      }
      for (;;) {
        if (pegar("NOT", "NULL")) c.obrigatoria = true;
        else if (pegar("UNIQUE")) regras.push({ t: "unica", colunas: [c.nome] });
        else if (pegar("PRIMARY", "KEY")) regras.push({ t: "primaria", colunas: [c.nome] });
        else if (pegar("CHECK")) regras.push({ t: "confere", e: entre(expressao) });
        else if (pegar("DEFAULT")) {
          const e = atomo();
          c.padrao = e.t === "valor" ? e.v : e.t === "menos" && typeof e.a.v === "number" ? -e.a.v : falhar("o DEFAULT precisa ser um valor");
        } else if (ver("REFERENCES")) falhar("escreva a chave estrangeira no fim da tabela: FOREIGN KEY (coluna) REFERENCES tabela (coluna)");
        else if (pecas[i]?.alto === "AUTO_INCREMENT") falhar("AUTO_INCREMENT é do MySQL. Aqui, INTEGER PRIMARY KEY já numera sozinho");
        else return c;
      }
    }
    function criar() {
      const c = { t: "criar", nome: nome("o nome da tabela"), colunas: [], regras: [] };
      entre(() => lista(() => {
        if (pegar("PRIMARY", "KEY")) c.regras.push({ t: "primaria", colunas: nomes() });
        else if (pegar("UNIQUE")) c.regras.push({ t: "unica", colunas: nomes() });
        else if (pegar("CHECK")) c.regras.push({ t: "confere", e: entre(expressao) });
        else if (pegar("FOREIGN", "KEY")) {
          const r = { t: "estrangeira", colunas: nomes(), ao: "RESTRICT" };
          exigir("REFERENCES");
          r.tabela = nome("uma tabela");
          r.alvo = nomes();
          if (pegar("ON", "DELETE")) r.ao = pecas[i]?.alto === "RESTRICT" ? (i++, "RESTRICT") : pecas[i]?.alto === "CASCADE" ? (i++, "CASCADE") : (exigir("SET", "NULL"), "SET NULL");
          c.regras.push(r);
        } else c.colunas.push(coluna(c.regras));
      }));
      return c;
    }
    function comando() {
      if (ver("SELECT")) return { t: "selecionar", q: selecionar() };
      if (pegar("INSERT", "INTO")) {
        const c = { t: "inserir", tabela: nome("uma tabela") };
        if (ver("(")) c.colunas = nomes();
        exigir("VALUES");
        c.linhas = lista(() => entre(() => lista(expressao)));
        return c;
      }
      if (pegar("UPDATE")) {
        const c = { t: "mudar", tabela: nome("uma tabela") };
        exigir("SET");
        c.trocas = lista(() => {
          const coluna = nome("uma coluna");
          exigir("=");
          return { coluna, e: expressao() };
        });
        if (pegar("WHERE")) c.onde = expressao();
        return c;
      }
      if (pegar("DELETE", "FROM")) return { t: "apagar", tabela: nome("uma tabela"), onde: pegar("WHERE") ? expressao() : undefined };
      if (pegar("CREATE", "TABLE")) return criar();
      if (pegar("DROP", "TABLE")) return { t: "derrubar", nome: nome("uma tabela") };
      if (pegar("ALTER", "TABLE")) {
        const c = { t: "alterar", nome: nome("uma tabela"), regras: [] };
        exigir("ADD");
        if (pecas[i]?.alto === "COLUMN") i++;
        c.coluna = coluna(c.regras);
        if (c.regras.some((r) => r.t !== "confere")) falhar("a coluna nova não pode ser UNIQUE nem PRIMARY KEY");
        return c;
      }
      for (const t of ["BEGIN", "COMMIT", "ROLLBACK"]) if (pegar(t)) return { t };
      return falhar(pecas[i] ? `não conheço um comando que comece com ${pecas[i].cru}` : "escreva um comando");
    }
    const comandos = [];
    while (i < pecas.length) {
      if (pegar(";")) continue;
      comandos.push(comando());
      if (i < pecas.length && !ver(";")) falhar(`não esperava ${pecas[i].cru} aqui`);
    }
    return comandos;
  }

  // ---- Percorrer a árvore, sem entrar nas consultas de dentro
  const filhos = (e) => [e.a, e.b, e.senao, ...(e.args ?? []), ...(e.lista ?? []), ...(e.casos ?? []).flatMap((c) => [c.se, c.entao])].filter(Boolean);
  const tem = (e, teste) => teste(e) || filhos(e).some((f) => tem(f, teste));
  const agrega = (e) => tem(e, (x) => x.t === "agrega");
  const igual = (a, b) => a.toLowerCase() === b.toLowerCase();
  const chave = (e) => JSON.stringify(e, (k, v) => (k === "nome" || k === "tab" ? undefined : v));

  // ---- Contas com valores. NULL é "não sei", e quase tudo com ele também é.
  function ordenar(a, b) {
    if (a === null || b === null) return (a !== null) - (b !== null);
    if (typeof a !== typeof b) falhar(`não dá para comparar número com texto: ${a} e ${b}`);
    return a < b ? -1 : a > b ? 1 : 0;
  }
  const comparar = (a, b) => (a === null || b === null ? null : ordenar(a, b));
  const TESTES = { "=": (n) => n === 0, "<>": (n) => n !== 0, "<": (n) => n < 0, ">": (n) => n > 0, "<=": (n) => n <= 0, ">=": (n) => n >= 0 };
  const CONTAS = { "+": (a, b) => a + b, "-": (a, b) => a - b, "*": (a, b) => a * b, "/": (a, b) => (b ? a / b : null), "%": (a, b) => (b ? a % b : null) };
  const sim = (v) => (v === null ? null : typeof v === "number" ? v !== 0 : falhar(`esperava uma condição, e veio o texto ${v}`));
  const num = (v) => (v === null || typeof v === "number" ? v : falhar(`não dá para fazer conta com o texto ${v}`));
  const bit = (v) => (v === null ? null : Number(v));

  function novo() {
    let tabelas = new Map();
    let guardada = null; // a cópia feita pelo BEGIN
    const achar = (n) => tabelas.get(n.toLowerCase()) ?? falhar(`não existe a tabela ${n}`);
    const posicao = (tabela, n) => {
      const p = tabela.colunas.findIndex((c) => igual(c.nome, n));
      return p < 0 ? falhar(`a tabela ${tabela.nome} não tem a coluna ${n}`) : p;
    };

    // Liga cada nome de coluna ao seu lugar. Assim o erro aparece mesmo com a tabela vazia.
    function ligar(e, escopo) {
      if (e.t === "coluna") {
        let n = 0;
        for (let s = escopo; s; s = s.pai, n++) {
          const achados = s.fontes.flatMap((f, k) => (e.tab && !igual(f.apelido, e.tab) ? [] : f.colunas.flatMap((c, p) => (igual(c, e.nome) ? [{ f: k, c: p }] : []))));
          if (achados.length > 1) falhar(`há mais de uma coluna ${e.nome}. Diga de qual tabela: ${s.fontes[achados[0].f].apelido}.${e.nome}`);
          if (achados.length) return Object.assign(e, { n }, achados[0]);
        }
        falhar(`não existe a coluna ${e.tab ? `${e.tab}.` : ""}${e.nome}`);
      }
      for (const f of filhos(e)) ligar(f, escopo);
      if (e.q) {
        preparar(e.q, escopo);
        if (e.t !== "existe" && e.q.titulos.length !== 1) falhar("a consulta de dentro precisa devolver uma coluna só");
      }
    }
    // Aceita também um apelido do SELECT, quando não há coluna com esse nome.
    function ligarComApelido(e, escopo, colunas, apelidoAntes) {
      const c = e.t === "coluna" && !e.tab && colunas.find((x) => x.apelido && igual(x.apelido, e.nome));
      const existe = c && escopo.fontes.some((f) => f.colunas.some((x) => igual(x, e.nome)));
      if (c && (apelidoAntes || !existe)) return c.e;
      if (e.t === "coluna") return ligar(e, escopo), e;
      for (const k of ["a", "b", "senao"]) if (e[k]) e[k] = ligarComApelido(e[k], escopo, colunas, false);
      for (const k of ["args", "lista"]) if (e[k]) e[k] = e[k].map((x) => ligarComApelido(x, escopo, colunas, false));
      for (const caso of e.casos ?? []) for (const k of ["se", "entao"]) caso[k] = ligarComApelido(caso[k], escopo, colunas, false);
      if (e.q) ligar({ ...e, a: undefined }, escopo);
      return e;
    }

    function prepararNucleo(c, pai, ordem) {
      const fontes = [];
      for (const f of c.de) {
        if (f.q) preparar(f.q, null);
        const colunas = f.q ? f.q.titulos : achar(f.tabela).colunas.map((x) => x.nome);
        if (fontes.some((x) => igual(x.apelido, f.apelido))) falhar(`o nome ${f.apelido} aparece duas vezes. Dê apelidos diferentes`);
        fontes.push({ apelido: f.apelido, colunas });
        if (f.on) {
          if (agrega(f.on)) falhar("não use COUNT, SUM e parecidos no ON");
          ligar(f.on, { fontes: [...fontes], pai });
        }
      }
      const escopo = { fontes, pai };
      c.colunas = c.colunas.flatMap((x) => {
        if (!x.estrela) return [x];
        const usadas = fontes.map((f, k) => [f, k]).filter(([f]) => !x.tab || igual(f.apelido, x.tab));
        if (!usadas.length) falhar(x.tab ? `não existe ${x.tab} nesta consulta` : "o * precisa de um FROM");
        return usadas.flatMap(([f, k]) => f.colunas.map((nome, p) => ({ e: { t: "coluna", tab: f.apelido, nome, n: 0, f: k, c: p }, titulo: nome })));
      });
      for (const x of c.colunas) ligar(x.e, escopo);
      if (c.onde) {
        if (agrega(c.onde)) falhar("o WHERE roda antes dos grupos. Para filtrar por COUNT, SUM e parecidos, use HAVING");
        ligar(c.onde, escopo);
      }
      c.grupo = c.grupo.map((e) => (e.t === "valor" && Number.isInteger(e.v) ? (c.colunas[e.v - 1]?.e ?? falhar(`não há a coluna ${e.v}`)) : ligarComApelido(e, escopo, c.colunas, false)));
      if (c.grupo.some(agrega)) falhar("não use COUNT, SUM e parecidos no GROUP BY");
      if (c.tendo) c.tendo = ligarComApelido(c.tendo, escopo, c.colunas, false);
      for (const o of ordem) o.e = o.e.t === "valor" && Number.isInteger(o.e.v) ? (c.colunas[o.e.v - 1]?.e ?? falhar(`não há a coluna ${o.e.v}`)) : ligarComApelido(o.e, escopo, c.colunas, true);
      const finais = [...c.colunas.map((x) => x.e), ...ordem.map((o) => o.e)];
      c.agrupada = c.grupo.length > 0 || finais.some(agrega) || Boolean(c.tendo && agrega(c.tendo));
      if (c.tendo && !c.agrupada) falhar("HAVING precisa de um GROUP BY");
      if (c.agrupada) {
        const chaves = new Set(c.grupo.map(chave));
        const conferir = (e) => {
          if (chaves.has(chave(e))) return;
          if (e.t === "agrega") return void (e.a && agrega(e.a) && falhar(`não ponha uma conta de grupo dentro de ${e.fn}`));
          if (e.t === "coluna" && e.n === 0) falhar(`a coluna ${e.nome} tem vários valores no grupo. Ponha no GROUP BY ou use MIN, MAX ou outra conta`);
          filhos(e).forEach(conferir);
        };
        [...finais, ...(c.tendo ? [c.tendo] : [])].forEach(conferir);
      }
    }
    function preparar(q, pai) {
      const uma = q.partes.length === 1;
      for (const c of q.partes) prepararNucleo(c, pai, uma ? q.ordem : []);
      q.titulos = q.partes[0].colunas.map((c) => c.titulo);
      if (uma) return;
      if (q.partes.some((c) => c.colunas.length !== q.titulos.length)) falhar("as consultas do UNION precisam ter o mesmo número de colunas");
      for (const o of q.ordem) {
        const p = o.e.t === "valor" ? o.e.v - 1 : q.titulos.findIndex((t) => o.e.t === "coluna" && !o.e.tab && igual(t, o.e.nome));
        if (!(p in q.titulos)) falhar("depois de um UNION, ordene pelo nome de uma coluna do resultado");
        o.p = p;
      }
    }

    // ---- Calcular
    function calcular(e, am) {
      switch (e.t) {
        case "valor": return e.v;
        case "coluna": {
          let a = am;
          for (let k = e.n; k > 0; k--) a = a.pai;
          return a.linhas[e.f]?.[e.c] ?? null;
        }
        case "menos": { const v = num(calcular(e.a, am)); return v === null ? null : 0 - v; }
        case "conta": {
          const [a, b] = [num(calcular(e.a, am)), num(calcular(e.b, am))];
          return a === null || b === null ? null : CONTAS[e.op](a, b);
        }
        case "compara": { const n = comparar(calcular(e.a, am), calcular(e.b, am)); return n === null ? null : bit(TESTES[e.op](n)); }
        case "e": case "ou": {
          const [a, b] = [sim(calcular(e.a, am)), sim(calcular(e.b, am))];
          const decide = e.t === "ou";
          return a === decide || b === decide ? bit(decide) : a === null || b === null ? null : bit(!decide);
        }
        case "nao": { const v = sim(calcular(e.a, am)); return v === null ? null : bit(!v); }
        case "nulo": return bit((calcular(e.a, am) === null) !== e.nao);
        case "parece": {
          const [a, b] = [calcular(e.a, am), calcular(e.b, am)];
          if (a === null || b === null) return null;
          const molde = [...String(b)].map((c) => (c === "%" ? "[^]*" : c === "_" ? "[^]" : c.replace(/[\\^$.*+?()[\]{}|/-]/, "\\$&"))).join("");
          return bit(new RegExp(`^${molde}$`, "iu").test(String(a)));
        }
        case "em": {
          const a = calcular(e.a, am);
          const valores = e.q ? selecionar(e.q, am).linhas.map((l) => l[0]) : e.lista.map((x) => calcular(x, am));
          if (!valores.length) return 0;
          const r = valores.map((v) => comparar(a, v));
          return r.includes(0) ? 1 : r.includes(null) ? null : 0;
        }
        case "existe": return bit(selecionar(e.q, am).linhas.length > 0);
        case "sub": return selecionar(e.q, am).linhas[0]?.[0] ?? null;
        case "caso": return calcular(e.casos.find((c) => sim(calcular(c.se, am)))?.entao ?? e.senao, am);
        case "funcao": return FUNCOES[e.fn][2](...e.args.map((x) => calcular(x, am)));
        case "agrega": {
          if (!e.a) return am.grupo.length;
          let v = am.grupo.map((g) => calcular(e.a, g)).filter((x) => x !== null);
          if (e.distinto) v = [...new Set(v)];
          if (e.fn === "COUNT") return v.length;
          if (!v.length) return null;
          if (e.fn === "MIN" || e.fn === "MAX") return v.reduce((a, b) => (ordenar(a, b) < 0 === (e.fn === "MIN") ? a : b));
          const total = v.reduce((a, b) => a + num(b), 0);
          return e.fn === "SUM" ? total : total / v.length;
        }
      }
    }

    const MUITAS = 50_000;
    function juntar(c, pai) {
      let ambientes = [{ linhas: [], pai }];
      c.de.forEach((f, k) => {
        const linhas = f.q ? selecionar(f.q, null).linhas : achar(f.tabela).linhas;
        if (ambientes.length * linhas.length > MUITAS) falhar("linhas demais para juntar. Falta uma condição que ligue as tabelas?");
        const usadas = new Set();
        const saida = [];
        for (const a of ambientes) {
          let achou = false;
          linhas.forEach((l, p) => {
            const par = { linhas: [...a.linhas, l], pai };
            if (f.on && !sim(calcular(f.on, par))) return;
            achou = true;
            usadas.add(p);
            saida.push(par);
          });
          if (!achou && (f.tipo === "LEFT" || f.tipo === "FULL")) saida.push({ linhas: [...a.linhas, null], pai });
        }
        if (f.tipo === "RIGHT" || f.tipo === "FULL") linhas.forEach((l, p) => usadas.has(p) || saida.push({ linhas: [...Array(k).fill(null), l], pai }));
        ambientes = saida;
      });
      return ambientes;
    }
    const semRepetir = (itens) => [...new Map(itens.toReversed().map((x) => [JSON.stringify(x.saida), x])).values()].toReversed();
    function rodarNucleo(c, pai, ordem) {
      let ambientes = juntar(c, pai);
      if (c.onde) ambientes = ambientes.filter((a) => sim(calcular(c.onde, a)));
      if (c.agrupada) {
        const grupos = new Map(c.grupo.length ? [] : [["", []]]);
        for (const a of ambientes) {
          const k = c.grupo.length ? JSON.stringify(c.grupo.map((e) => calcular(e, a))) : "";
          grupos.has(k) ? grupos.get(k).push(a) : grupos.set(k, [a]);
        }
        ambientes = [...grupos.values()].map((g) => ({ linhas: g[0]?.linhas ?? [], pai, grupo: g }));
        if (c.tendo) ambientes = ambientes.filter((a) => sim(calcular(c.tendo, a)));
      }
      const itens = ambientes.map((a) => ({ saida: c.colunas.map((x) => calcular(x.e, a)), ordem: ordem.map((o) => calcular(o.e, a)) }));
      return c.distinto ? semRepetir(itens) : itens;
    }
    function selecionar(q, pai) {
      const uma = q.partes.length === 1;
      let itens = rodarNucleo(q.partes[0], pai, uma ? q.ordem : []);
      q.partes.slice(1).forEach((c, k) => {
        itens = [...itens, ...rodarNucleo(c, pai, [])];
        if (!q.todas[k]) itens = semRepetir(itens);
      });
      if (!uma) for (const x of itens) x.ordem = q.ordem.map((o) => x.saida[o.p]);
      itens.sort((x, y) => {
        for (const [k, o] of q.ordem.entries()) {
          const n = ordenar(x.ordem[k], y.ordem[k]);
          if (n) return o.desce ? -n : n;
        }
        return 0;
      });
      const salto = q.salto ?? 0;
      return { colunas: q.titulos, linhas: itens.slice(salto, salto + (q.limite ?? Infinity)).map((x) => x.saida) };
    }

    // ---- As regras das tabelas, conferidas depois de cada mudança
    const proj = (tabela, nomes) => {
      const p = nomes.map((n) => posicao(tabela, n));
      return (l) => p.map((k) => l[k]);
    };
    function conferirRegras() {
      for (const t of tabelas.values()) {
        for (const l of t.linhas) {
          t.colunas.forEach((c, p) => {
            if (l[p] === null) return void (c.obrigatoria && falhar(`${t.nome}.${c.nome} não pode ficar vazia`));
            if ((typeof l[p] === "number") !== (c.tipo === "numero")) falhar(`${t.nome}.${c.nome} guarda ${c.tipo === "numero" ? "número" : "texto"}, e veio ${typeof l[p] === "number" ? l[p] : `'${l[p]}'`}`);
            if (c.inteiro && !Number.isInteger(l[p])) falhar(`${t.nome}.${c.nome} guarda número inteiro, e veio ${l[p]}`);
          });
        }
        for (const r of t.regras) {
          if (r.t === "confere") {
            for (const l of t.linhas) if (sim(calcular(r.e, { linhas: [l] })) === false) falhar(`uma linha de ${t.nome} não passou no CHECK`);
          } else if (r.t === "estrangeira") {
            const alvo = achar(r.tabela);
            const existentes = new Set(alvo.linhas.map((l) => JSON.stringify(proj(alvo, r.alvo)(l))));
            for (const l of t.linhas) {
              const v = proj(t, r.colunas)(l);
              if (!v.includes(null) && !existentes.has(JSON.stringify(v))) falhar(`${t.nome}.${r.colunas.join(", ")} ficaria apontando para ${v.join(", ")}, que não existe em ${r.tabela}`);
            }
          } else {
            const vistos = new Set();
            for (const l of t.linhas) {
              const v = proj(t, r.colunas)(l);
              if (v.includes(null)) continue;
              const k = JSON.stringify(v);
              if (vistos.has(k)) falhar(`já existe ${v.join(", ")} em ${t.nome}.${r.colunas.join(", ")}`);
              vistos.add(k);
            }
          }
        }
      }
    }
    function remover(tabela, sair) {
      if (!sair.size) return;
      tabela.linhas = tabela.linhas.filter((l) => !sair.has(l));
      for (const t of tabelas.values()) {
        for (const r of t.regras) {
          if (r.t !== "estrangeira" || !igual(r.tabela, tabela.nome) || r.ao === "RESTRICT") continue;
          const idos = new Set([...sair].map((l) => JSON.stringify(proj(tabela, r.alvo)(l))));
          const atingidas = t.linhas.filter((l) => idos.has(JSON.stringify(proj(t, r.colunas)(l))));
          if (r.ao === "CASCADE") remover(t, new Set(atingidas));
          else for (const l of atingidas) for (const n of r.colunas) l[posicao(t, n)] = null;
        }
      }
    }
    function porRegras(t, regras) {
      const escopo = { fontes: [{ apelido: t.nome, colunas: t.colunas.map((c) => c.nome) }] };
      for (const r of regras) {
        if (r.t === "confere") {
          if (tem(r.e, (x) => x.q || x.t === "agrega")) falhar("o CHECK só olha a própria linha");
          ligar(r.e, escopo);
          continue;
        }
        const p = r.colunas.map((n) => posicao(t, n));
        if (r.t === "primaria") {
          if (t.regras.concat(regras).filter((x) => x.t === "primaria").length > 1) falhar("a tabela só pode ter uma chave primária");
          for (const k of p) t.colunas[k].obrigatoria = true;
          if (p.length === 1 && t.colunas[p[0]].inteiro) t.numera = p[0];
        }
        if (r.t === "estrangeira") {
          const alvo = igual(r.tabela, t.nome) ? t : achar(r.tabela);
          const chaves = (alvo === t ? regras : alvo.regras).filter((x) => x.t === "primaria" || x.t === "unica");
          r.alvo.forEach((n) => posicao(alvo, n));
          if (r.alvo.length !== r.colunas.length || !chaves.some((x) => x.colunas.length === r.alvo.length && x.colunas.every((n) => r.alvo.some((m) => igual(m, n))))) falhar(`a chave estrangeira precisa apontar para uma chave de ${r.tabela}`);
        }
      }
      t.regras.push(...regras);
    }

    const ESCREVEM = {
      criar(c) {
        if (tabelas.has(c.nome.toLowerCase())) falhar(`já existe a tabela ${c.nome}`);
        if (!c.colunas.length) falhar("a tabela precisa de uma coluna");
        c.colunas.forEach((x, p) => c.colunas.findIndex((y) => igual(x.nome, y.nome)) < p && falhar(`a coluna ${x.nome} aparece duas vezes`));
        const t = { nome: c.nome, colunas: c.colunas, regras: [], linhas: [] };
        porRegras(t, c.regras);
        tabelas.set(c.nome.toLowerCase(), t);
        return { aviso: `tabela ${c.nome} criada` };
      },
      derrubar(c) {
        const t = achar(c.nome);
        for (const x of tabelas.values()) if (x !== t && x.regras.some((r) => r.t === "estrangeira" && igual(r.tabela, t.nome))) falhar(`${x.nome} tem uma chave estrangeira para ${t.nome}`);
        tabelas.delete(c.nome.toLowerCase());
        return { aviso: `tabela ${t.nome} apagada` };
      },
      alterar(c) {
        const t = achar(c.nome);
        if (t.colunas.some((x) => igual(x.nome, c.coluna.nome))) falhar(`a coluna ${c.coluna.nome} já existe`);
        if (c.coluna.obrigatoria && c.coluna.padrao === null) falhar("uma coluna nova com NOT NULL precisa de um DEFAULT");
        t.colunas.push(c.coluna);
        for (const l of t.linhas) l.push(c.coluna.padrao);
        porRegras(t, c.regras);
        return { aviso: `coluna ${c.coluna.nome} criada em ${t.nome}` };
      },
      inserir(c) {
        const t = achar(c.tabela);
        const p = c.colunas ? c.colunas.map((n) => posicao(t, n)) : t.colunas.map((_, k) => k);
        if (new Set(p).size < p.length) falhar("uma coluna aparece duas vezes");
        for (const valores of c.linhas) {
          if (valores.length !== p.length) falhar(`são ${p.length} colunas e ${valores.length} valores`);
          const linha = t.colunas.map((x) => x.padrao);
          valores.forEach((e, k) => {
            if (agrega(e)) falhar("não use COUNT, SUM e parecidos no VALUES");
            ligar(e, null);
            linha[p[k]] = calcular(e, null);
          });
          if (t.numera !== undefined && linha[t.numera] === null) linha[t.numera] = Math.max(0, ...t.linhas.map((l) => l[t.numera])) + 1;
          t.linhas.push(linha);
        }
        return { mudou: c.linhas.length };
      },
      mudar(c) {
        const t = achar(c.tabela);
        const { escolher, escopo } = filtro(t, c.onde);
        const trocas = c.trocas.map(({ coluna, e }) => {
          if (agrega(e)) falhar("não use COUNT, SUM e parecidos no SET");
          return ligar(e, escopo), [posicao(t, coluna), e];
        });
        // Calcula tudo antes de gravar: cada conta vê os valores antigos.
        const novas = t.linhas.filter(escolher).map((l) => [l, trocas.map(([p, e]) => [p, calcular(e, { linhas: [l] })])]);
        for (const [l, vs] of novas) for (const [p, v] of vs) l[p] = v;
        return { mudou: novas.length };
      },
      apagar(c) {
        const t = achar(c.tabela);
        const sair = new Set(t.linhas.filter(filtro(t, c.onde).escolher));
        remover(t, sair);
        return { mudou: sair.size };
      },
    };
    function filtro(t, onde) {
      const escopo = { fontes: [{ apelido: t.nome, colunas: t.colunas.map((c) => c.nome) }] };
      if (onde && agrega(onde)) falhar("não use COUNT, SUM e parecidos no WHERE");
      if (onde) ligar(onde, escopo);
      return { escopo, escolher: (l) => !onde || sim(calcular(onde, { linhas: [l] })) };
    }

    function executar(c) {
      if (c.t === "selecionar") return preparar(c.q, null), selecionar(c.q, null);
      if (c.t === "BEGIN") {
        if (guardada) falhar("já há uma transação aberta");
        guardada = structuredClone(tabelas);
        return { aviso: "transação aberta" };
      }
      if (c.t === "COMMIT" || c.t === "ROLLBACK") {
        if (!guardada) falhar("não há transação aberta");
        if (c.t === "ROLLBACK") tabelas = guardada;
        guardada = null;
        return { aviso: c.t === "COMMIT" ? "mudanças confirmadas" : "mudanças desfeitas" };
      }
      // Um comando faz tudo ou não faz nada.
      const antes = structuredClone(tabelas);
      try {
        const r = ESCREVEM[c.t](c);
        conferirRegras();
        return r;
      } catch (erro) {
        tabelas = antes;
        throw erro;
      }
    }
    return {
      // Devolve uma resposta por comando. Para no primeiro erro.
      rodar(texto) {
        const respostas = [];
        try {
          for (const c of lerComandos(texto)) respostas.push(executar(c));
        } catch (erro) {
          if (!(erro instanceof ErroSql)) throw erro;
          respostas.push({ erro: erro.message });
        }
        return respostas;
      },
      tabelas: () => [...tabelas.values()].map((t) => ({ nome: t.nome, colunas: t.colunas.map((c) => c.nome), linhas: structuredClone(t.linhas) })),
    };
  }
  return { novo };
})();
