// Troca JSX por chamadas de função. Uma versão pequena do que o Vite e o Babel fazem.
globalThis.transformarJsx = (codigo) => {
  let i = 0;
  const falhar = (texto) => {
    throw new SyntaxError(`${texto}, na linha ${codigo.slice(0, i).split("\n").length}`);
  };
  const PALAVRAS = new Set(["return", "default", "case", "typeof", "void", "in", "of", "do", "else", "yield", "await"]);
  // Depois disto começa um valor? Então < abre JSX, e / abre uma expressão regular.
  const comecaValor = (antes) => {
    const limpo = antes.trimEnd();
    if (!limpo) return true;
    const palavra = /[\p{L}\p{N}_$]+$/u.exec(limpo)?.[0];
    return palavra ? PALAVRAS.has(palavra) : !/[)\]"'`]$/.test(limpo);
  };
  function texto(aspas) {
    const inicio = i++;
    while (i < codigo.length && codigo[i] !== aspas) i += codigo[i] === "\\" ? 2 : 1;
    if (i++ >= codigo.length) falhar(`falta fechar ${aspas}`);
    return codigo.slice(inicio, i);
  }
  function molde() {
    let r = codigo[i++];
    while (i < codigo.length && codigo[i] !== "`") {
      if (codigo.startsWith("${", i)) r += ((i += 2), `\${${js("}")}}`);
      else r += codigo[i] === "\\" ? codigo.slice(i, (i += 2)) : codigo[i++];
    }
    if (i++ >= codigo.length) falhar("falta fechar a crase");
    return `${r}\``;
  }
  function regex() {
    const inicio = i++;
    for (let classe = false; i < codigo.length && (classe || codigo[i] !== "/"); i++) {
      if (codigo[i] === "\\") i++;
      else if (codigo[i] === "[") classe = true;
      else if (codigo[i] === "]") classe = false;
      else if (codigo[i] === "\n") falhar("falta fechar a expressão regular");
    }
    i++;
    return codigo.slice(inicio, i);
  }
  // Copia JavaScript até o fecho pedido, trocando o JSX do caminho.
  function js(fecho) {
    let r = "";
    let visto = ""; // o mesmo, sem comentários, para saber o que veio antes
    let fundo = 0;
    const por = (t) => ((r += t), (visto = (visto + t).slice(-40)));
    while (i < codigo.length) {
      const c = codigo[i];
      if (c === fecho && fundo === 0) return i++, r;
      if (codigo.startsWith("//", i) || codigo.startsWith("/*", i)) {
        const fim = codigo.indexOf(codigo[i + 1] === "/" ? "\n" : "*/", i + 2);
        const ate = fim < 0 ? codigo.length : codigo[i + 1] === "/" ? fim : fim + 2;
        r += codigo.slice(i, ate);
        i = ate;
      } else if (c === '"' || c === "'") por(texto(c));
      else if (c === "`") por(molde());
      else if (c === "/" && comecaValor(visto)) por(regex());
      else if (c === "<" && /[\p{L}_$>]/u.test(codigo[i + 1] ?? "") && comecaValor(visto)) por(elemento());
      else {
        if (c === "{" || c === "(" || c === "[") fundo++;
        if (c === "}" || c === ")" || c === "]") fundo--;
        por(c);
        i++;
      }
    }
    if (fecho) falhar(`falta fechar ${fecho}`);
    return r;
  }

  const pular = () => {
    while (/\s/.test(codigo[i] ?? "")) i++;
  };
  const ENTIDADES = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: "\u00a0" };
  const trocarEntidades = (t) => t.replace(/&(\w+);/g, (tudo, n) => ENTIDADES[n] ?? tudo);
  function nome(oque) {
    const m = /^[\p{L}_$][\p{L}\p{N}_$.:-]*/u.exec(codigo.slice(i, i + 80));
    if (!m) falhar(`esperava ${oque}`);
    i += m[0].length;
    return m[0];
  }
  // Quebras de linha e recuos somem; espaços dentro da linha ficam.
  function limpar(t) {
    const linhas = t.split("\n");
    return linhas.map((l, k) => {
      const semInicio = k ? l.trimStart() : l;
      return k < linhas.length - 1 ? semInicio.trimEnd() : semInicio;
    }).filter(Boolean).join(" ");
  }
  function elemento() {
    i++; // <
    pular();
    const tipo = codigo[i] === ">" ? "" : nome("o nome da tag");
    const props = [];
    for (;;) {
      pular();
      if (codigo.startsWith("/>", i)) return (i += 2), montar(tipo, props, []);
      if (codigo[i] === ">") break;
      if (i >= codigo.length) falhar(`falta fechar <${tipo}`);
      if (codigo[i] === "{") {
        i++;
        const dentro = js("}").trim();
        if (!dentro.startsWith("...")) falhar("aqui só cabe {...objeto}");
        props.push(dentro);
        continue;
      }
      const chave = JSON.stringify(nome("um atributo"));
      if (codigo[i] !== "=") {
        props.push(`${chave}: true`);
        continue;
      }
      i++;
      if (codigo[i] === "{") {
        i++;
        props.push(`${chave}: ${js("}").trim()}`);
      } else if (codigo[i] === '"' || codigo[i] === "'") {
        const fim = codigo.indexOf(codigo[i], i + 1);
        if (fim < 0) falhar("falta fechar as aspas");
        props.push(`${chave}: ${JSON.stringify(trocarEntidades(codigo.slice(i + 1, fim)))}`);
        i = fim + 1;
      } else falhar("o valor vai entre aspas ou chaves");
    }
    i++; // >
    const filhos = [];
    for (;;) {
      const inicio = i;
      while (i < codigo.length && codigo[i] !== "<" && codigo[i] !== "{") {
        if (codigo[i] === "}" || codigo[i] === ">") falhar(`para escrever ${codigo[i]} no texto, use {"${codigo[i]}"}`);
        i++;
      }
      const t = limpar(codigo.slice(inicio, i));
      if (t) filhos.push(JSON.stringify(trocarEntidades(t)));
      if (i >= codigo.length) falhar(`falta fechar <${tipo}>`);
      if (codigo.startsWith("</", i)) {
        i += 2;
        pular();
        const fecha = codigo[i] === ">" ? "" : nome("o nome da tag");
        pular();
        if (fecha !== tipo) falhar(`esperava </${tipo}>, e veio </${fecha}>`);
        i++;
        return montar(tipo, props, filhos);
      }
      if (codigo[i] === "<") filhos.push(elemento());
      else {
        i++;
        const dentro = js("}");
        if (dentro.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, "").trim()) filhos.push(dentro.trim());
      }
    }
  }
  const montar = (tipo, props, filhos) => {
    const oque = !tipo ? "React.Fragment" : /^[a-z][^.]*$/.test(tipo) ? JSON.stringify(tipo) : tipo;
    return `React.createElement(${[oque, props.length ? `{ ${props.join(", ")} }` : "null", ...filhos].join(", ")})`;
  };
  return js();
};
