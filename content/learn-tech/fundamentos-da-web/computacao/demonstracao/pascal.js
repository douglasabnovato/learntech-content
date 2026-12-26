// Um interpretador de Pascal, só com o que os programas da aula usam. Troca o programa por JavaScript.
// Como no PascalZim, maiúsculas não importam, e uma variável sem valor começa em 0.
globalThis.Pascal = (() => {
  const PALAVRAS = new Set("program type var begin end if then else while do for to downto repeat until break array of integer real string char boolean div mod and or not true false write writeln read readln".split(" "));

  function separar(codigo) {
    const regra = /\/\/[^\n]*|\{[^}]*\}|\(\*[\s\S]*?\*\)|(\s+)|('(?:[^'\n]|'')*')|(\d+(?:\.\d+)?)|([A-Za-z_]\w*)|(:=|<>|<=|>=|\.\.|[-+*/=<>()[\],;:.])/y;
    const pecas = [];
    let linha = 1;
    while (regra.lastIndex < codigo.length) {
      const inicio = regra.lastIndex;
      const m = regra.exec(codigo);
      if (!m) throw new Error(`linha ${linha}: não entendi ${JSON.stringify(codigo[inicio])}`);
      const [tudo, , texto, numero, nome, sinal] = m;
      if (texto) pecas.push({ tipo: "texto", v: texto.slice(1, -1).replaceAll("''", "'"), linha });
      else if (numero) pecas.push({ tipo: "numero", v: numero, linha });
      else if (nome) pecas.push({ tipo: PALAVRAS.has(nome.toLowerCase()) ? "palavra" : "nome", v: nome.toLowerCase(), linha });
      else if (sinal) pecas.push({ tipo: "sinal", v: sinal, linha });
      linha += tudo.split("\n").length - 1;
    }
    pecas.push({ tipo: "fim", v: "o fim do programa", linha });
    return pecas;
  }

  function traduzir(codigo) {
    const pecas = separar(codigo);
    let k = 0;
    const ver = () => pecas[k];
    const falhar = (texto, p = ver()) => {
      throw new Error(`linha ${p.linha}: ${texto}`);
    };
    const eh = (...v) => ver().tipo !== "texto" && v.includes(ver().v);
    const talvez = (...v) => (eh(...v) ? pecas[k++].v : null);
    const pedir = (...v) => talvez(...v) ?? falhar(`esperava ${v[0]}, e veio ${ver().v}`);
    const nome = () => (ver().tipo === "nome" ? pecas[k++].v : falhar(`esperava um nome, e veio ${ver().v}`));
    const tipos = new Map();
    const variaveis = new Map();

    const inteiro = () => {
      const menos = talvez("-") ? -1 : 1;
      return ver().tipo === "numero" ? menos * Number(pecas[k++].v) : falhar("esperava um número");
    };
    function tipo() {
      if (talvez("array")) {
        pedir("[");
        const lados = [];
        do {
          const de = inteiro();
          pedir("..");
          lados.push([de, inteiro()]);
        } while (talvez(","));
        pedir("]");
        pedir("of");
        return { lados, de: tipo() };
      }
      const simples = talvez("integer", "real", "string", "char", "boolean");
      if (simples) return simples;
      const p = ver();
      return tipos.get(nome()) ?? falhar(`o tipo ${p.v} não foi declarado`, p);
    }
    const zero = (t) => {
      if (typeof t === "object") return t.lados.reduceRight((dentro, [de, ate]) => `P.vetor(${de}, ${ate}, () => ${dentro})`, zero(t.de));
      return { boolean: "false", string: '""', char: '""' }[t] ?? "0";
    };

    // Uma variável, com os índices que tiver.
    function lugar() {
      const p = ver();
      const v = nome();
      let t = variaveis.get(v) ?? falhar(`a variável ${v} não foi declarada`, p);
      if (!eh("[")) return { js: `v_${v}`, t };
      const indices = [];
      while (talvez("[")) {
        do indices.push(expressao().js);
        while (talvez(","));
        pedir("]");
      }
      if (typeof t !== "object" || indices.length !== t.lados.length) falhar(`${v} foi usada com ${indices.length} índice(s), e não foi declarada assim`, p);
      t = t.de;
      const ultimo = indices.pop();
      const dentro = indices.reduce((js, i) => `P.em(${js}, ${i}, ${p.linha})`, `v_${v}`);
      return { js: `P.em(${dentro}, ${ultimo}, ${p.linha})`, por: (valor) => `P.por(${dentro}, ${ultimo}, ${valor}, ${p.linha});`, t };
    }
    function fator() {
      const p = ver();
      if (p.tipo === "numero") return k++, { js: p.v, t: p.v.includes(".") ? "real" : "integer" };
      if (p.tipo === "texto") return k++, { js: JSON.stringify(p.v), t: "string" };
      if (eh("true", "false")) return k++, { js: p.v, t: "boolean" };
      if (talvez("not")) return { js: `!${fator().js}`, t: "boolean" };
      if (talvez("(")) {
        const e = expressao();
        pedir(")");
        return { js: `(${e.js})`, t: e.t };
      }
      if (p.tipo === "nome") return lugar();
      return falhar(`esperava um valor, e veio ${p.v}`);
    }
    // Monta "a op b op c", da esquerda para a direita.
    const cadeia = (parte, sinais, juntar) => () => {
      let a = parte();
      for (let op; (op = talvez(...sinais)); ) a = juntar(a, op, parte(), pecas[k - 1].linha);
      return a;
    };
    const mistura = (a, b) => (a.t === "real" || b.t === "real" ? "real" : a.t);
    const termo = cadeia(fator, ["*", "/", "div", "mod", "and"], (a, op, b, linha) => {
      if (op === "and") return { js: `(${a.js} && ${b.js})`, t: "boolean" };
      if (op === "*") return { js: `(${a.js} * ${b.js})`, t: mistura(a, b) };
      return { js: `P.dividir(${a.js}, ${b.js}, "${op}", ${linha})`, t: op === "/" ? "real" : "integer" };
    });
    const soma = cadeia(() => (talvez("-") ? ((t) => ({ js: `(-${t.js})`, t: t.t }))(termo()) : termo()), ["+", "-", "or"], (a, op, b) => (op === "or" ? { js: `(${a.js} || ${b.js})`, t: "boolean" } : { js: `(${a.js} ${op} ${b.js})`, t: mistura(a, b) }));
    const expressao = cadeia(soma, ["=", "<>", "<", "<=", ">", ">="], (a, op, b) => ({ js: `(${a.js} ${{ "=": "===", "<>": "!==" }[op] ?? op} ${b.js})`, t: "boolean" }));

    function comando() {
      const { linha } = ver();
      if (eh("begin")) return bloco();
      if (talvez("if")) {
        const c = expressao().js;
        pedir("then");
        const sim = comando();
        return `if (${c}) { ${sim} }${talvez("else") ? ` else { ${comando()} }` : ""}`;
      }
      if (talvez("while")) {
        const c = expressao().js;
        pedir("do");
        return `while (${c}) { P.passo(${linha}); ${comando()} }`;
      }
      if (talvez("repeat")) {
        const dentro = lista("until");
        pedir("until");
        return `do { P.passo(${linha}); ${dentro} } while (!${expressao().js});`;
      }
      if (talvez("for")) {
        const v = lugar();
        if (v.por) falhar("o contador do for precisa ser uma variável simples");
        pedir(":=");
        const de = expressao().js;
        const desce = pedir("to", "downto") === "downto";
        const ate = expressao().js;
        pedir("do");
        return `for (let fim = (${v.js} = ${de}, ${ate}); ${v.js} ${desce ? ">=" : "<="} fim; ${v.js}${desce ? "--" : "++"}) { P.passo(${linha}); ${comando()} }`;
      }
      if (talvez("break")) return "break;";
      if (eh("write", "writeln")) {
        const nova = pecas[k++].v === "writeln";
        const partes = [];
        if (talvez("(")) {
          if (!eh(")")) do {
            const e = expressao();
            const casas = talvez(":") ? [expressao().js, talvez(":") ? expressao().js : "undefined"] : [];
            partes.push(`P.texto(${[e.js, ...casas].join(", ")})`);
          } while (talvez(","));
          pedir(")");
        }
        return `P.escrever(${partes.join(" + ") || '""'}, ${nova});`;
      }
      if (talvez("read", "readln")) {
        const js = [];
        if (talvez("(")) {
          do {
            const v = lugar();
            const valor = `P.ler("${v.t}", ${linha})`;
            js.push(v.por ? v.por(valor) : `${v.js} = ${valor};`);
          } while (talvez(","));
          pedir(")");
        }
        return js.join(" ");
      }
      if (ver().tipo === "nome") {
        const v = lugar();
        pedir(":=");
        const e = expressao();
        if (v.t === "integer" && e.t === "real") falhar("um número com vírgula não cabe numa variável integer", { linha });
        return v.por ? v.por(e.js) : `${v.js} = ${e.js};`;
      }
      return "";
    }
    function lista(fim) {
      const js = [];
      do js.push(comando());
      while (talvez(";"));
      if (!eh(fim)) falhar(`esperava ; ou ${fim}, e veio ${ver().v}`);
      return js.join("\n");
    }
    function bloco() {
      pedir("begin");
      const js = lista("end");
      pedir("end");
      return js;
    }

    if (talvez("program")) {
      nome();
      pedir(";");
    }
    while (eh("type", "var")) {
      const secao = pecas[k++].v;
      while (ver().tipo === "nome") {
        const nomes = [nome()];
        if (secao === "var") while (talvez(",")) nomes.push(nome());
        pedir(secao === "var" ? ":" : "=");
        const t = tipo();
        pedir(";");
        for (const n of nomes) (secao === "var" ? variaveis : tipos).set(n, t);
      }
    }
    const corpo = bloco();
    pedir(".");
    return `${[...variaveis].map(([n, t]) => `let v_${n} = ${zero(t)};`).join("\n")}\n${corpo}`;
  }

  // Roda o programa com as entradas dadas, separadas por espaço ou linha.
  function rodar(codigo, entradas = "", limite = 200000) {
    const js = traduzir(codigo);
    const fila = String(entradas).trim().split(/\s+/).filter(Boolean);
    let saida = "";
    let passos = 0;
    const dentro = (v, i, linha) => {
      if (i < v.de || i > v.ate) throw new Error(`linha ${linha}: a posição ${i} não existe. O vetor vai de ${v.de} a ${v.ate}`);
      return i - v.de;
    };
    const P = {
      vetor: (de, ate, criar) => ({ de, ate, itens: Array.from({ length: ate - de + 1 }, criar) }),
      em: (v, i, linha) => v.itens[dentro(v, i, linha)],
      por: (v, i, valor, linha) => (v.itens[dentro(v, i, linha)] = valor),
      dividir(a, b, op, linha) {
        if (b === 0) throw new Error(`linha ${linha}: divisão por zero`);
        return op === "/" ? a / b : op === "div" ? Math.trunc(a / b) : a % b;
      },
      passo(linha) {
        if (++passos > limite) throw new Error(`linha ${linha}: o programa não termina. Parei depois de ${limite} voltas`);
      },
      texto(v, largura = 0, casas) {
        const t = typeof v === "number" ? (casas === undefined ? String(Number(v.toFixed(4))) : v.toFixed(casas)) : typeof v === "boolean" ? String(v).toUpperCase() : v;
        return t.padStart(largura);
      },
      escrever: (t, nova) => (saida += t + (nova ? "\n" : "")),
      ler(tipo, linha) {
        if (!fila.length) throw new Error(`linha ${linha}: o programa pediu mais uma entrada`);
        const t = fila.shift();
        if (tipo === "string" || tipo === "char") return t;
        const n = Number(t.replace(",", "."));
        if (Number.isNaN(n) || (tipo === "integer" && !Number.isInteger(n))) throw new Error(`linha ${linha}: ${t} não serve aqui. O programa espera um número ${tipo === "integer" ? "inteiro" : ""}`.trim());
        return n;
      },
    };
    try {
      new Function("P", `"use strict";\n${js}`)(P);
      return { saida, erro: null };
    } catch (erro) {
      return { saida, erro: erro.message };
    }
  }
  return { traduzir, rodar };
})();
